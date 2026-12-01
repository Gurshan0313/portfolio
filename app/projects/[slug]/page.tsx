import {notFound} from "next/navigation";import Link from "next/link";import Image from "next/image";import type {Metadata} from "next";import {ArrowLeft,ExternalLink,Code} from "lucide-react";
import ProjectVisual from "@/components/ProjectVisual";import {PROJECTS} from "@/lib/data";import {DEMO_INFO} from "@/lib/extras";
type P={params:Promise<{slug:string}>};
export const dynamicParams=false;
export function generateStaticParams(){return PROJECTS.map(p=>({slug:p.slug}))}
export async function generateMetadata({params}:P):Promise<Metadata>{const {slug}=await params;const p=PROJECTS.find(x=>x.slug===slug);if(!p)return {};
const title=`${p.name} (Fictional Concept Project)`,img=p.screenshots[0];
return {title,description:p.desc,alternates:{canonical:`/projects/${p.slug}`},openGraph:{title,description:p.desc,url:`/projects/${p.slug}`,type:"article",...(img&&{images:[{url:img.src,alt:img.alt}]})}}}
export default async function Page({params}:P){const {slug}=await params;const p=PROJECTS.find(x=>x.slug===slug);if(!p)notFound();const info=DEMO_INFO[p.slug];
const S=({t,children}:{t:string;children:React.ReactNode})=><section className="mt-10"><h2 className="text-sm font-medium tracking-widest text-accent">{t}</h2>{children}</section>;
return <article className="container-x max-w-3xl py-16"><Link href="/#projects" className="inline-flex items-center gap-1 text-sm text-muted hover:text-white"><ArrowLeft size={16}/>Back to projects</Link>
<p className="mt-6 w-fit rounded-full border border-accent/40 px-3 py-1 text-xs tracking-wide text-accent">Fictional concept project</p>
<h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">{p.name}</h1><p className="mt-4 text-lg text-muted">{p.desc}</p>
<ul className="mt-5 flex flex-wrap gap-2">{p.tags.map(t=><li key={t} className="rounded-full border border-line px-3 py-1 font-mono text-xs text-muted">{t}</li>)}</ul>
<div className="mt-6 flex flex-wrap gap-3"><a href={p.liveUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-medium text-black transition hover:bg-accent">View Live Demo<ExternalLink size={16}/></a>
<a href={p.repoUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-line px-6 py-3 text-sm font-medium transition hover:border-accent"><Code size={16}/>Source Code</a></div>
{p.demo&&<p className="mt-3 font-mono text-xs text-muted">{p.demo}</p>}
<p className="mt-4 text-sm text-muted">This is a fictional concept project built for my portfolio. It is not a real client engagement, and all data shown is demo data.</p>
{p.screenshots.length?<div className="mt-8 space-y-8">{p.screenshots.map(s=><figure key={s.src}><Image src={s.src} alt={s.alt} width={1600} height={1000} sizes="(min-width:768px) 768px, 100vw" className="w-full rounded-xl border border-line"/>{s.caption&&<figcaption className="mt-2 text-sm text-muted">{s.caption}</figcaption>}</figure>)}</div>:<div className="mt-8"><ProjectVisual kind={p.kind}/></div>}
<S t="OVERVIEW"><p className="mt-3 text-muted">{p.overview}</p></S>
{info&&<S t="HOW TO TRY THE DEMO"><ol className="mt-3 list-decimal space-y-2 pl-5 text-muted">{info.steps.map(x=><li key={x}>{x}</li>)}</ol></S>}
{info&&<S t="SHORT WALKTHROUGH"><ul className="mt-3 list-disc space-y-2 pl-5 text-muted">{info.walkthrough.map(x=><li key={x}>{x}</li>)}</ul></S>}
<S t="KEY FEATURES"><ul className="mt-3 list-disc space-y-2 pl-5 text-muted">{p.features.map(f=><li key={f}>{f}</li>)}</ul></S>
<S t="CHALLENGE"><p className="mt-3 text-muted">{p.challenge}</p></S><S t="OUTCOME"><p className="mt-3 text-muted">{p.outcome}</p></S>
<div className="card mt-12 p-7"><h2 className="text-xl font-medium">Want something like this for your business?</h2><p className="mt-2 text-sm text-muted">Tell me about your project and I&apos;ll reply with next steps.</p>
<div className="mt-5 flex flex-wrap gap-3"><Link href="/#contact" className="rounded-full bg-white px-6 py-3 text-sm font-medium text-black transition hover:bg-accent">Start a Project</Link><Link href="/#pricing" className="rounded-full border border-line px-6 py-3 text-sm font-medium transition hover:border-accent">See Pricing</Link></div></div></article>}
