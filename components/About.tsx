import Image from "next/image";import {existsSync} from "node:fs";import path from "node:path";import {GraduationCap,Code,MapPin,Layers,Smartphone,Database,Plug,Puzzle} from "lucide-react";import Reveal from "./Reveal";
// Portrait: add a photo at  public/portrait.jpg  (or .webp / .png). Until then a monogram is shown.
const portrait=["jpg","jpeg","webp","png"].map(e=>`/portrait.${e}`).find(p=>existsSync(path.join(process.cwd(),"public",p)));
// EDIT these three facts to add details (program name, ACE Project role, etc.). Only list what is true.
const FACTS=[[GraduationCap,"Education","RRC Polytech"],[Code,"Experience","ACE Project development experience"],[MapPin,"Location","Winnipeg, Manitoba, Canada"]] as const;
const H=[[Layers,"Full-stack development"],[Smartphone,"Responsive design"],[Database,"Database-driven applications"],[Plug,"API integrations"],[Puzzle,"Problem-solving mindset"]] as const;
export default function About(){return <section id="about" className="container-x py-24"><Reveal><div className="grid gap-12 lg:grid-cols-[18rem_1fr]">
<div className="mx-auto w-full max-w-[18rem] lg:mx-0">{portrait?<Image src={portrait} alt="Portrait of Gurshan Sekhon" width={576} height={720} sizes="(min-width:1024px) 288px, 70vw" className="aspect-[4/5] w-full rounded-2xl border border-line object-cover"/>:
<div aria-hidden className="grid aspect-[4/5] w-full place-items-center rounded-2xl border border-line bg-card"><span className="text-6xl font-semibold tracking-tight">GS<span className="text-accent">.</span></span></div>}</div>
<div><h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">More than just code.</h2>
<p className="mt-5 text-muted">Hi, I&apos;m Gurshan, a Full Stack Web Developer based in Winnipeg, Manitoba. I enjoy building useful digital products that solve real problems. My approach combines clean, considered design with dependable full-stack development, from the interface people see to the database and APIs behind it.</p>
<p className="mt-4 text-muted">Through academic software development and hands-on web projects, I&apos;ve built practical applications end to end. I care about clear communication, maintainable code and delivering work that fits your business.</p>
<dl className="mt-7 grid gap-3 sm:grid-cols-3">{FACTS.map(([I,k,v])=><div key={k} className="card p-4"><dt className="flex items-center gap-2 text-xs tracking-wider text-muted"><I size={15} className="text-accent"/>{k.toUpperCase()}</dt><dd className="mt-1.5 text-sm">{v}</dd></div>)}</dl>
<ul className="mt-5 grid gap-3 sm:grid-cols-2">{H.map(([I,l])=><li key={l} className="flex items-center gap-3 text-sm"><I size={18} className="text-accent"/>{l}</li>)}</ul>
<div className="mt-6 flex flex-wrap gap-2">{["Next.js","React","TypeScript","Node.js","PostgreSQL","MongoDB","Tailwind CSS"].map(t=><span key={t} className="rounded-full border border-line px-3 py-1 font-mono text-xs text-muted">{t}</span>)}</div></div></div></Reveal></section>}
