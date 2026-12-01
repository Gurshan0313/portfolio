import {NextResponse} from "next/server";import {validateContact} from "@/lib/validate";
// Best-effort rate limit (per server instance). For stronger protection add Cloudflare Turnstile or Upstash.
const hits=new Map<string,number[]>();
function limited(ip:string){const now=Date.now(),w=(hits.get(ip)??[]).filter(t=>now-t<600000);w.push(now);hits.set(ip,w);return w.length>5}
export async function POST(req:Request){
 const ip=req.headers.get("x-forwarded-for")?.split(",")[0].trim()??"unknown";
 if(limited(ip))return NextResponse.json({error:"Too many requests"},{status:429});
 const body=await req.json().catch(()=>null);
 if(!body||typeof body!=="object")return NextResponse.json({error:"Invalid request"},{status:400});
 if(typeof (body as {website?:unknown}).website==="string"&&(body as {website:string}).website.trim())return NextResponse.json({ok:true}); // honeypot: bots only
 const v=validateContact(body);
 if(!v.ok)return NextResponse.json({errors:v.errors},{status:400});
 const key=process.env.RESEND_API_KEY,to=process.env.CONTACT_TO_EMAIL;
 if(!key||!to){console.error("Contact form: RESEND_API_KEY / CONTACT_TO_EMAIL are not set.");return NextResponse.json({error:"Email service is not configured"},{status:503})}
 const d=v.data,clean=(x:string)=>x.replace(/[\r\n]+/g," ");
 try{
  const r=await fetch("https://api.resend.com/emails",{method:"POST",signal:AbortSignal.timeout(8000),headers:{Authorization:`Bearer ${key}`,"Content-Type":"application/json"},body:JSON.stringify({
   from:process.env.CONTACT_FROM_EMAIL||"Portfolio <onboarding@resend.dev>",to,reply_to:d.email,subject:`New project enquiry from ${clean(d.name)}`,
   text:`Name: ${d.name}\nEmail: ${d.email}\nPhone: ${d.phone||"-"}\nProject type: ${d.type}\nBudget: ${d.budget}\nTimeline: ${d.timeline}\n\n${d.message}`})});
  if(!r.ok){console.error("Resend error",r.status,await r.text());return NextResponse.json({error:"Send failed"},{status:502})}
  return NextResponse.json({ok:true});
 }catch(e){console.error("Resend request failed",e);return NextResponse.json({error:"Send failed"},{status:502})}
}
