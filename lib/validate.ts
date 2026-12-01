import {PROJECT_TYPES,BUDGETS,TIMELINES} from "./extras";
export type ContactData={name:string;email:string;phone:string;type:string;budget:string;timeline:string;message:string};
// Shared by the browser form and the API route, so both enforce the same rules.
export function validateContact(v:unknown):{ok:true;data:ContactData}|{ok:false;errors:Record<string,string>}{
 const o=(v&&typeof v==="object"?v:{}) as Record<string,unknown>;
 const s=(k:string)=>typeof o[k]==="string"?(o[k] as string).trim():"";
 const d={name:s("name"),email:s("email"),phone:s("phone"),type:s("type"),budget:s("budget"),timeline:s("timeline"),message:s("message")};
 const e:Record<string,string>={};
 if(d.name.length<2||d.name.length>100)e.name="Please enter your name.";
 if(d.email.length>200||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email))e.email="Please enter a valid email address.";
 if(d.phone&&!/^[0-9+()\-.\s]{7,20}$/.test(d.phone))e.phone="Enter a valid phone number, or leave it blank.";
 if(!(PROJECT_TYPES as readonly string[]).includes(d.type))e.type="Please choose a project type.";
 if(!(BUDGETS as readonly string[]).includes(d.budget))e.budget="Please choose an estimated budget.";
 if(!(TIMELINES as readonly string[]).includes(d.timeline))e.timeline="Please choose a preferred timeline.";
 if(d.message.length<20)e.message="Please describe your project (at least 20 characters).";
 else if(d.message.length>3000)e.message="Please keep your description under 3,000 characters.";
 return Object.keys(e).length?{ok:false,errors:e}:{ok:true,data:d};
}
