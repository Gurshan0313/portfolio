import {notFound} from "next/navigation";import Link from "next/link";import type {Metadata} from "next";import {ArrowLeft} from "lucide-react";import Image from "next/image";import {ArrowUpRight} from "lucide-react";import ProjectVisual from "@/components/ProjectVisual";import {PROJECTS} from "@/lib/data";
type P={params:Promise<{slug:string}>};
export const dynamicParams=false;
export function generateStaticParams(){return PROJECTS.map(p=>({slug:p.slug}))}
export async function generateMetadata({params}:P):Promise<Metadata>{const {slug}=await params;const p=PROJECTS.find(x=>x.slug===slug);return p?{title:p.name,description:p.desc}:{}}
export default async function Page({params}:P){const {slug}=await params;const p=PROJECTS.find(x=>x.slug===slug);if(!p)notFound();
const S=({t,children}:{t:string;children:React.ReactNode})=><section className="mt-10"><h2 className="text-sm font-medium tracking-widest text-accent">{t}</h2>{children}</section>;
return <article className="container-x max-w-3xl py-16"><Link href="/#projects" className="inline-flex items-center gap-1 text-sm text-muted hover:text-white"><ArrowLeft size={16}/>Back to projects</Link>
<h1 className="mt-6 text-4xl font-semibold tracking-tight sm:text-5xl">{p.name}</h1><p className="mt-4 text-lg text-muted">{p.desc}</p>
<ul className="mt-5 flex flex-wrap gap-2">{p.tags.map(t=><li key={t} className="rounded-full border border-line px-3 py-1 font-mono text-xs text-muted">{t}</li>)}</ul>
<div className="mt-6 flex flex-wrap gap-3"><a href={p.liveUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 rounded-full bg-white px-5 py-2.5 text-sm font-medium text-black hover:bg-accent">Live Demo<ArrowUpRight size={16}/></a><a href={p.repoUrl} target="_blank" rel="noopener noreferrer" className="rounded-full border border-line px-5 py-2.5 text-sm font-medium hover:border-accent">Source Code</a></div>
{p.demo&&<p className="mt-3 font-mono text-xs text-muted">{p.demo}</p>}
{p.screenshots.length?<div className="mt-8 space-y-8">{p.screenshots.map(s=><figure key={s.src}><Image src={s.src} alt={s.alt} width={1600} height={1000} className="w-full rounded-xl border border-line"/>{s.caption&&<figcaption className="mt-2 text-sm text-muted">{s.caption}</figcaption>}</figure>)}</div>:<div className="mt-8"><ProjectVisual kind={p.kind}/></div>}
<S t="OVERVIEW"><p className="mt-3 text-muted">{p.overview}</p></S>
<S t="KEY FEATURES"><ul className="mt-3 list-disc space-y-2 pl-5 text-muted">{p.features.map(f=><li key={f}>{f}</li>)}</ul></S>
<S t="CHALLENGE"><p className="mt-3 text-muted">{p.challenge}</p></S>
<S t="OUTCOME"><p className="mt-3 text-muted">{p.outcome}</p></S>
<Link href="/#contact" className="mt-12 inline-block rounded-full bg-white px-6 py-3 font-medium text-black hover:bg-accent">Start a similar project</Link></article>}
