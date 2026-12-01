import {ImageResponse} from "next/og";
export const alt="Gurshan Sekhon | Freelance Full Stack Web Developer in Winnipeg";export const size={width:1200,height:630};export const contentType="image/png";
export default function Image(){return new ImageResponse(<div style={{width:"100%",height:"100%",display:"flex",flexDirection:"column",justifyContent:"space-between",padding:72,background:"#09090b",color:"#ededf0"}}>
<div style={{display:"flex",fontSize:36,fontWeight:700}}>GS<span style={{color:"#8b93ff"}}>.</span></div>
<div style={{display:"flex",flexDirection:"column"}}><div style={{display:"flex",fontSize:22,letterSpacing:6,color:"#8b93ff"}}>AVAILABLE FOR FREELANCE PROJECTS</div><div style={{display:"flex",fontSize:84,fontWeight:700,marginTop:24}}>Gurshan Sekhon</div><div style={{display:"flex",fontSize:40,color:"#9a9aa5",marginTop:12}}>Full Stack Web Developer in Winnipeg, Canada</div></div>
<div style={{display:"flex",fontSize:28,color:"#9a9aa5"}}>Business websites from $499 CAD · Custom web apps</div></div>,size)}
