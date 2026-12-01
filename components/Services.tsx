import {Check} from "lucide-react";import Reveal from "./Reveal";import {SERVICES} from "@/lib/data";
export default function Services(){return <section id="services" className="container-x py-24"><h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">Services</h2><p className="mt-3 text-muted">What I can build for you.</p>
<div className="mt-10 grid gap-5 md:grid-cols-2">{SERVICES.map((s,k)=><Reveal key={s.t} delay={k*.07}><article className="card h-full p-7 transition hover:border-accent/50"><h3 className="text-xl font-medium">{s.t}</h3><p className="mt-2 text-muted">{s.d}</p>
<ul className="mt-5 space-y-2 text-sm">{s.i.map(i=><li key={i} className="flex gap-2"><Check size={16} className="mt-0.5 shrink-0 text-accent"/>{i}</li>)}</ul></article></Reveal>)}</div></section>}
