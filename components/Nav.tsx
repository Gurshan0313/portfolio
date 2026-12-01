"use client";
import {useState} from "react";import Link from "next/link";import {Menu,X} from "lucide-react";import {NAV_LINKS as NAV} from "@/lib/extras";
export default function Nav(){const [o,setO]=useState(false);
return <header className="sticky top-0 z-50 border-b border-line/70 bg-bg/80 backdrop-blur">
<nav aria-label="Main" className="container-x flex h-16 items-center justify-between">
<Link href="/#home" className="text-lg font-semibold tracking-tight">GS<span className="text-accent">.</span></Link>
<ul className="hidden items-center gap-6 text-sm text-muted md:flex">{NAV.map(([l,h])=><li key={l}><Link href={h} className="transition hover:text-white">{l}</Link></li>)}</ul>
<Link href="/#contact" className="hidden rounded-full bg-white px-4 py-2 text-sm font-medium text-black transition hover:bg-accent md:block">Let&apos;s Talk</Link>
<button aria-label="Toggle menu" aria-expanded={o} onClick={()=>setO(!o)} className="md:hidden">{o?<X/>:<Menu/>}</button></nav>
{o&&<ul className="container-x flex flex-col gap-4 pb-6 text-muted md:hidden">{NAV.map(([l,h])=><li key={l}><Link href={h} onClick={()=>setO(false)}>{l}</Link></li>)}
<li><Link href="/#contact" onClick={()=>setO(false)} className="inline-block rounded-full bg-white px-4 py-2 font-medium text-black">Let&apos;s Talk</Link></li></ul>}</header>}
