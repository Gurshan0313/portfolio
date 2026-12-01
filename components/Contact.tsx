"use client";
import {useState} from "react";import {Mail,Loader2} from "lucide-react";import {SITE} from "@/lib/data";
type F={name:string;email:string;type:string;message:string};
const input="w-full rounded-lg border border-line bg-bg px-4 py-3 outline-none transition focus:border-accent";
export default function Contact(){
const [f,setF]=useState<F>({name:"",email:"",type:"Business website",message:""});
const [err,setErr]=useState<Partial<F>>({});const [st,setSt]=useState<"idle"|"loading"|"ok"|"fail">("idle");
const set=(k:keyof F)=>(e:React.ChangeEvent<HTMLInputElement|HTMLSelectElement|HTMLTextAreaElement>)=>setF({...f,[k]:e.target.value});
async function submit(e:React.FormEvent){e.preventDefault();const v:Partial<F>={};
if(f.name.trim().length<2)v.name="Please enter your name.";
if(!/^\S+@\S+\.\S+$/.test(f.email))v.email="Please enter a valid email.";
if(f.message.trim().length<10)v.message="Please write at least 10 characters.";
setErr(v);if(Object.keys(v).length)return;setSt("loading");
try{const r=await fetch("/api/contact",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(f)});if(!r.ok)throw 0;setSt("ok");setF({name:"",email:"",type:"Business website",message:""})}catch{setSt("fail")}}
const E=({m}:{m?:string})=>m?<p role="alert" className="mt-1 text-sm text-red-400">{m}</p>:null;
return <section id="contact" className="container-x py-24"><div className="card grid gap-12 p-8 sm:p-12 lg:grid-cols-2">
<div><h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">Have a project in mind?</h2><p className="mt-4 text-muted">Let&apos;s discuss how I can help bring your idea to life.</p>
<ul className="mt-8 space-y-3 text-sm"><li><a className="inline-flex items-center gap-2 hover:text-accent" href={`mailto:${SITE.email}`}><Mail size={16}/>{SITE.email}</a></li>
<li><a className="hover:text-accent" href={SITE.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></li><li><a className="hover:text-accent" href={SITE.github} target="_blank" rel="noreferrer">GitHub</a></li></ul></div>
<form onSubmit={submit} noValidate className="space-y-4">
<div><label htmlFor="name" className="mb-1 block text-sm">Name</label><input id="name" className={input} value={f.name} onChange={set("name")} autoComplete="name"/><E m={err.name}/></div>
<div><label htmlFor="email" className="mb-1 block text-sm">Email</label><input id="email" type="email" className={input} value={f.email} onChange={set("email")} autoComplete="email"/><E m={err.email}/></div>
<div><label htmlFor="type" className="mb-1 block text-sm">Project type</label><select id="type" className={input} value={f.type} onChange={set("type")}>{["Business website","Custom web application","Website redesign","API & backend","Other"].map(o=><option key={o}>{o}</option>)}</select></div>
<div><label htmlFor="message" className="mb-1 block text-sm">Message</label><textarea id="message" rows={5} className={input} value={f.message} onChange={set("message")}/><E m={err.message}/></div>
<button disabled={st==="loading"} className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-medium text-black transition hover:bg-accent disabled:opacity-60">{st==="loading"&&<Loader2 size={16} className="animate-spin"/>}Send message</button>
<p role="status" aria-live="polite" className={`text-sm ${st==="ok"?"text-emerald-400":"text-red-400"}`}>{st==="ok"&&"Thanks! Your message was sent. I'll be in touch soon."}{st==="fail"&&"Something went wrong. Please try again or email me directly."}</p></form></div></section>}
