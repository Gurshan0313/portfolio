import type {MetadataRoute} from "next";import {PROJECTS,SITE} from "@/lib/data";
export default function sitemap():MetadataRoute.Sitemap{const now=new Date(),base=SITE.url.replace(/\/$/,"");return [{url:base,lastModified:now,priority:1},...PROJECTS.map(p=>({url:`${base}/projects/${p.slug}`,lastModified:now,priority:.7}))]}
