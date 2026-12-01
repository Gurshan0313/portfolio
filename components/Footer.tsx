import Link from "next/link";import {SITE} from "@/lib/data";import {NAV_LINKS as NAV} from "@/lib/extras";
export default function Footer(){return <footer className="border-t border-line"><div className="container-x flex flex-col gap-6 py-10 text-sm text-muted md:flex-row md:items-center md:justify-between">
<div><p className="text-lg font-semibold text-white">GS<span className="text-accent">.</span></p><p className="mt-1">Designed &amp; developed by Gurshan Sekhon</p></div>
<ul className="flex flex-wrap gap-5">{NAV.map(([l,h])=><li key={l}><Link href={h} className="hover:text-white">{l}</Link></li>)}</ul>
<div className="flex gap-5"><a href={SITE.linkedin} className="hover:text-white">LinkedIn</a><a href={SITE.github} className="hover:text-white">GitHub</a><a href={`mailto:${SITE.email}`} className="hover:text-white">Email</a></div>
<p>© {new Date().getFullYear()} Gurshan Sekhon. All rights reserved.</p></div></footer>}
