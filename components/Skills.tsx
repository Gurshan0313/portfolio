import Reveal from "./Reveal";import {SKILLS} from "@/lib/data";
export default function Skills(){return <section id="skills" className="container-x py-24"><h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">Skills</h2>
<div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{Object.entries(SKILLS).map(([g,l],k)=><Reveal key={g} delay={k*.06}><div className="card h-full p-6"><h3 className="text-sm font-medium tracking-widest text-accent">{g.toUpperCase()}</h3>
<ul className="mt-4 flex flex-wrap gap-2">{l.map(s=><li key={s} className="rounded-lg border border-line px-3 py-1.5 text-sm">{s}</li>)}</ul></div></Reveal>)}</div></section>}
