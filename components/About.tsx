import {Layers,Smartphone,Database,Plug,Puzzle} from "lucide-react";import Reveal from "./Reveal";import {SKILLS} from "@/lib/data";
const H=[[Layers,"Full-stack development"],[Smartphone,"Responsive design"],[Database,"Database-driven applications"],[Plug,"API integrations"],[Puzzle,"Problem-solving mindset"]] as const;
export default function About(){return <section id="about" className="container-x py-24"><Reveal><div className="grid gap-12 lg:grid-cols-2">
<div><h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">More than just code.</h2>
<p className="mt-5 text-muted">I enjoy building useful digital products that solve real problems. My approach combines clean, considered design with dependable full-stack development, from the interface people see to the database and APIs behind it.</p>
<p className="mt-4 text-muted">Through academic software development and hands-on web projects, I&apos;ve built practical applications end to end. I care about clear communication, maintainable code and delivering work that fits your business.</p>
<div className="mt-7 flex flex-wrap gap-2">{["Next.js","React","TypeScript","Node.js","PostgreSQL","MongoDB","Tailwind CSS"].map(t=><span key={t} className="rounded-full border border-line px-3 py-1 font-mono text-xs text-muted">{t}</span>)}</div></div>
<ul className="grid gap-3 sm:grid-cols-2">{H.map(([I,l])=><li key={l} className="card flex items-center gap-3 p-4"><I size={20} className="text-accent"/>{l}</li>)}</ul></div></Reveal></section>}
