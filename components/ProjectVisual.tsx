export default function ProjectVisual({kind}:{kind:string}){
const b="bg-line/80 rounded";
return <div aria-hidden className="relative aspect-[16/10] overflow-hidden rounded-xl border border-line bg-gradient-to-br from-[#16161c] to-[#0c0c0f] p-4">
<div className="mb-3 flex gap-1">{[0,1,2].map(i=><span key={i} className="h-1.5 w-1.5 rounded-full bg-line"/>)}</div>
{kind==="site"&&<div className="space-y-2"><div className={`${b} h-3 w-1/3`}/><div className="h-5 w-3/4 rounded bg-accent/40"/><div className={`${b} h-2 w-2/3`}/><div className="grid grid-cols-3 gap-2 pt-2">{[0,1,2].map(i=><div key={i} className={`${b} h-14`}/>)}</div></div>}
{kind==="dash"&&<div className="grid grid-cols-[1fr_3fr] gap-2"><div className={`${b} h-32`}/><div className="space-y-2"><div className="grid grid-cols-3 gap-2">{[0,1,2].map(i=><div key={i} className="h-8 rounded bg-accent/25"/>)}</div><div className="flex h-20 items-end gap-1.5">{[40,65,30,80,55,90,60].map((h,i)=><div key={i} style={{height:`${h}%`}} className="flex-1 rounded-sm bg-accent/50"/>)}</div></div></div>}
{kind==="book"&&<div className="grid grid-cols-7 gap-1.5">{Array.from({length:28},(_,i)=><div key={i} className={`h-6 rounded ${[4,11,12,19].includes(i)?"bg-accent/60":"bg-line/70"}`}/>)}</div>}
</div>}
