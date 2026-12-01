import Link from "next/link";import {Check} from "lucide-react";import Reveal from "./Reveal";
const PLANS=[
 {t:"Business Websites",price:"From $499 CAD",sub:"Starting price for a professional business website.",items:["Responsive, mobile-friendly design","Contact form","SEO fundamentals","Clean, professional layout"],cta:"Request a Quote"},
 {t:"Custom Web Applications",price:"Quoted per project",sub:"Dashboards, booking systems, customer portals and API-driven apps are priced from your requirements.",items:["Database-driven features","User authentication","API integrations","Admin tools"],cta:"Let's Discuss Your Idea"},
];
export default function Pricing(){return <section id="pricing" className="container-x py-24"><h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">Pricing</h2><p className="mt-3 max-w-xl text-muted">Clear starting points, so you know what to expect before we talk.</p>
<div className="mt-10 grid gap-5 md:grid-cols-2">{PLANS.map((p,k)=><Reveal key={p.t} delay={k*.08} className="h-full"><article className="card flex h-full flex-col p-7"><h3 className="text-lg font-medium">{p.t}</h3><p className="mt-4 text-3xl font-semibold tracking-tight">{p.price}</p><p className="mt-2 text-sm text-muted">{p.sub}</p>
<ul className="mt-6 space-y-2 text-sm">{p.items.map(i=><li key={i} className="flex gap-2"><Check size={16} className="mt-0.5 shrink-0 text-accent"/>{i}</li>)}</ul>
<Link href="/#contact" className={`mt-8 inline-flex w-fit rounded-full px-6 py-3 text-sm font-medium transition ${k===0?"bg-white text-black hover:bg-accent":"border border-line hover:border-accent"}`}>{p.cta}</Link></article></Reveal>)}</div>
<p className="mt-6 max-w-2xl text-sm text-muted">All prices are in Canadian dollars. The final quotation depends on project scope and complexity, so $499 CAD is a starting point, not a fixed price. Send your details and I&apos;ll give you an accurate quote.</p></section>}
