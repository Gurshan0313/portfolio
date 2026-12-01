"use client";
import {useState} from "react";import {Mail,Loader2,CheckCircle2,AlertCircle} from "lucide-react";import {SITE} from "@/lib/data";import {PROJECT_TYPES,BUDGETS,TIMELINES} from "@/lib/extras";import {validateContact} from "@/lib/validate";
const empty={name:"",email:"",phone:"",type:"",budget:"",timeline:"",message:"",website:""};
type K=keyof typeof empty;
const input="w-full rounded-lg border border-line bg-bg px-4 py-3 outline-none transition focus:border-accent";
export default function Contact(){
const [f,setF]=useState(empty);const [err,setErr]=useState<Record<string,string>>({});const [st,setSt]=useState<"idle"|"loading"|"ok"|"fail">("idle");const [msg,setMsg]=useState("");
const set=(k:K)=>(e:React.ChangeEvent<HTMLInputElement|HTMLSelectElement|HTMLTextAreaElement>)=>setF({...f,[k]:e.target.value});
async function submit(e:React.FormEvent){e.preventDefault();setSt("idle");setMsg("");
const v=validateContact(f);if(!v.ok){setErr(v.errors);return}setErr({});setSt("loading");
try{const r=await fetch("/api/contact",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(f)});const j=await r.json().catch(()=>({}));
if(r.ok&&j.ok){setSt("ok");setF(empty);return}
if(r.status===400&&j.errors){setErr(j.errors);setSt("idle");return}
setSt("fail");setMsg(r.status===429?"Too many messages in a short time. Please try again in a few minutes.":"Your message could not be sent.")}
catch{setSt("fail");setMsg("Network error. Your message could not be sent.")}}
const E=({k}:{k:K})=>err[k]?<p id={`${k}-e`} role="alert" className="mt-1 text-sm text-red-400">{err[k]}</p>:null;
const a=(k:K)=>({id:k,name:k,value:f[k],onChange:set(k),className:input,"aria-invalid":!!err[k],"aria-describedby":err[k]?`${k}-e`:undefined});
const L=({k,children,opt}:{k:K;children:React.ReactNode;opt?:boolean})=><label htmlFor={k} className="mb-1 block text-sm">{children}{opt&&<span className="text-muted"> (optional)</span>}</label>;
return <section id="contact" className="container-x py-24"><div className="card grid gap-12 p-8 sm:p-12 lg:grid-cols-5">
<div className="lg:col-span-2"><h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">Have a project in mind?</h2><p className="mt-4 text-muted">Let&apos;s discuss how I can help bring your idea to life. Tell me a little about your project and I&apos;ll reply by email with next steps.</p>
<ul className="mt-8 space-y-3 text-sm"><li><a className="inline-flex items-center gap-2 hover:text-accent" href={`mailto:${SITE.email}`}><Mail size={16}/>{SITE.email}</a></li>
<li><a className="hover:text-accent" href={SITE.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a></li><li><a className="hover:text-accent" href={SITE.github} target="_blank" rel="noopener noreferrer">GitHub</a></li></ul></div>
<form onSubmit={submit} noValidate className="grid gap-4 sm:grid-cols-2 lg:col-span-3">
<div><L k="name">Name</L><input {...a("name")} autoComplete="name"/><E k="name"/></div>
<div><L k="email">Email</L><input {...a("email")} type="email" autoComplete="email"/><E k="email"/></div>
<div><L k="phone" opt>Phone</L><input {...a("phone")} type="tel" autoComplete="tel"/><E k="phone"/></div>
<div><L k="type">Project type</L><select {...a("type")}><option value="">Select…</option>{PROJECT_TYPES.map(o=><option key={o}>{o}</option>)}</select><E k="type"/></div>
<div><L k="budget">Estimated budget (CAD)</L><select {...a("budget")}><option value="">Select…</option>{BUDGETS.map(o=><option key={o}>{o}</option>)}</select><E k="budget"/></div>
<div><L k="timeline">Preferred timeline</L><select {...a("timeline")}><option value="">Select…</option>{TIMELINES.map(o=><option key={o}>{o}</option>)}</select><E k="timeline"/></div>
<div className="sm:col-span-2"><L k="message">Project description</L><textarea {...a("message")} rows={5}/><E k="message"/></div>
<div aria-hidden="true" className="absolute -left-[9999px]"><label>Leave this empty<input type="text" name="website" tabIndex={-1} autoComplete="off" value={f.website} onChange={set("website")}/></label></div>
<div className="sm:col-span-2"><button disabled={st==="loading"} className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-medium text-black transition hover:bg-accent disabled:opacity-60">{st==="loading"&&<Loader2 size={16} className="animate-spin"/>}{st==="loading"?"Sending…":"Request a Quote"}</button>
<div role="status" aria-live="polite" className="mt-4 text-sm">
{st==="ok"&&<p className="flex items-start gap-2 text-emerald-400"><CheckCircle2 size={18} className="mt-0.5 shrink-0"/>Thanks! Your message was sent. I&apos;ll reply by email.</p>}
{st==="fail"&&<p className="flex items-start gap-2 text-red-400"><AlertCircle size={18} className="mt-0.5 shrink-0"/><span>{msg} Please try again or email me at <a className="underline" href={`mailto:${SITE.email}`}>{SITE.email}</a>.</span></p>}</div></div></form></div></section>}
