"use client";
import {useState} from "react";import Link from "next/link";import Bottle from "./Bottle";import SectionHead from "./SectionHead";import {products} from "@/data/products";
const TABS=[["all","All"],["fine","Fine"],["attar","Attar"],["branded","Branded"]];
const C=[...products.map(p=>({n:p.name,t:"fine",h:`/products/${p.slug}`,tint:p.tint,img:p.img})),
{n:"Attars · Soon",t:"attar",h:"/collections?c=attar",tint:["#b07a4f","#2a1810"],img:""},{n:"Branded · Soon",t:"branded",h:"/collections?c=branded",tint:["#c9a267","#5a3822"],img:""}];
function Scallop({a}:{a:boolean}){const cx=62,cy=62,r=52,b=20,p:string[]=[];
for(let i=0;i<=b*8;i++){const t=(i/(b*8))*Math.PI*2-Math.PI/2,ph=(i/8)%1,br=r+Math.sin(ph*Math.PI)*4.8;p.push(`${(cx+br*Math.cos(t)).toFixed(2)},${(cy+br*Math.sin(t)).toFixed(2)}`)}
return <svg viewBox="0 0 124 124" className="sc-ring"><polyline points={p.join(" ")} fill="none" stroke={a?"#6b4126":"#c9a267"} strokeWidth={a?2.5:1.8} opacity={a?1:.75}/></svg>}
export default function Categories(){const[t,setT]=useState("all");const[h,setH]=useState<string|null>(null);
const l=t==="all"?C:C.filter(x=>x.t===t);
return(<section className="cat"><div className="wrap"><SectionHead center eye="Shop by category" title={<>Find your <i>world</i></>} sub="Soriscent — fine fragrances today, with attars and branded inspirations on the way."/></div>
<div className="ctabs">{TABS.map(([k,v])=><button key={k} className={t===k?"on":""} onClick={()=>setT(k)}>{v}</button>)}</div>
<div className="crow">{l.map(x=><Link key={x.n} href={x.h} className="cc" onMouseEnter={()=>setH(x.n)} onMouseLeave={()=>setH(null)}>
<div className="cw"><Scallop a={h===x.n}/><div className="ci" style={{background:`radial-gradient(circle at 50% 30%,#fff,${x.tint[0]}55)`}}>{x.img?<Bottle p={{img:x.img,name:x.n}}/>:<em className="soonm">Soon</em>}</div></div><span className={h===x.n?"hv":""}>{x.n}</span></Link>)}</div></section>)}
