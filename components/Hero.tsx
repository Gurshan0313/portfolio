import Link from "next/link";import {ArrowRight} from "lucide-react";
export default function Hero(){return <section id="home" className="relative overflow-hidden">
<div aria-hidden className="pointer-events-none absolute -top-40 right-0 h-[28rem] w-[28rem] rounded-full bg-accent/15 blur-[120px]"/>
<div className="container-x grid items-center gap-14 py-20 md:py-32 lg:grid-cols-2">
<div><p className="mb-5 inline-flex items-center gap-2 text-xs font-medium tracking-[.2em] text-accent"><span className="h-1.5 w-1.5 rounded-full bg-accent"/>AVAILABLE FOR FREELANCE PROJECTS</p>
<h1 className="text-4xl font-semibold leading-[1.08] tracking-tight sm:text-6xl">I build digital experiences that help businesses grow.</h1>
<p className="mt-6 max-w-xl text-lg text-muted">I&apos;m Gurshan, a Full Stack Web Developer based in Winnipeg, Canada. I design and develop modern websites and powerful web applications that turn ideas into functional digital products.</p>
<div className="mt-9 flex flex-wrap gap-3"><Link href="/#contact" className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-medium text-black transition hover:bg-accent">Start a Project<ArrowRight size={18}/></Link>
<Link href="/#projects" className="rounded-full border border-line px-6 py-3 font-medium transition hover:border-accent">Explore My Work</Link></div>
<p className="mt-5 text-sm text-muted">Business websites from $499 CAD. <Link href="/#pricing" className="text-accent underline-offset-4 hover:underline">See pricing</Link></p></div>
<div className="card overflow-hidden shadow-[0_0_80px_-20px_rgba(139,147,255,.35)]" aria-hidden>
<div className="flex gap-1.5 border-b border-line px-4 py-3">{[0,1,2].map(i=><span key={i} className="h-2.5 w-2.5 rounded-full bg-line"/>)}<span className="ml-3 font-mono text-xs text-muted">developer.ts</span></div>
<pre className="overflow-x-auto p-5 font-mono text-[13px] leading-7 text-muted"><code>{`const developer = {
  name: "Gurshan Sekhon",
  role: "Full Stack Developer",
  stack: ["Next.js", "Node.js", "PostgreSQL"],
  location: "Winnipeg, CA",
  focus: ["Websites", "Web apps", "APIs"],
  available: true,
};`}</code></pre></div></div></section>}
