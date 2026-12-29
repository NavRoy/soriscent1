"use client";
import Link from "next/link";import {useCallback,useEffect,useState} from "react";import Bottle from "./Bottle";import {products} from "@/data/products";import {I} from "./Icons";
type Sl={id:number;eye:string;title:string;href:string;bg:string;dark?:boolean;p:string;img?:string;mobileImg?:string};
/* Drop real banners in /public/banners and set img / mobileImg to use photos instead of the art. */
const S:Sl[]=[
{id:1,eye:"Oud and Rose",title:"Black\nBook",href:"/products/black-book",bg:"linear-gradient(115deg,#2a1810,#6b4126 55%,#b07a4f)",p:"black-book"},
{id:2,eye:"Floral and Fresh",title:"First\nCrush",href:"/products/first-crush",bg:"linear-gradient(115deg,#f1e3d3,#e6cdb2 55%,#d9b99b)",dark:true,p:"first-crush"},
{id:3,eye:"Amber and Spicy",title:"Scarlet\nViv",href:"/products/scarlet-viv",bg:"linear-gradient(115deg,#4a2a18,#8a5a37 50%,#c9a267)",p:"scarlet-viv"}];
const Ridge=({d}:{d:boolean})=><svg className="rg" viewBox="0 0 1440 400" preserveAspectRatio="none"><path d="M0 250L300 120 620 240 980 90 1440 230V400H0Z" fill={d?"#b07a4f":"#e6cdb2"} opacity=".35"/><path d="M0 320L360 200 760 310 1120 180 1440 300V400H0Z" fill={d?"#2a1810":"#6b4126"} opacity=".55"/></svg>;
export default function Hero(){const[c,setC]=useState(0);
const go=useCallback((i:number)=>setC((i+S.length)%S.length),[]);
useEffect(()=>{const t=setInterval(()=>setC(v=>(v+1)%S.length),5500);return()=>clearInterval(t)},[c]);
return(<section className="hf"><div className="hero3">
{S.map((s,i)=><div key={s.id} className={"sl "+(i===c?"on ":"")+(s.dark?"dk":"")} style={{background:s.bg}} aria-hidden={i!==c}>
{s.img?<picture><source media="(max-width:768px)" srcSet={s.mobileImg||s.img}/><img src={s.img} alt="" className="bn"/></picture>:<><Ridge d={!s.dark}/><div className="bt"><div className="gl"/><Bottle p={products.find(x=>x.slug===s.p)!}/></div></>}
<div className="tx"><small>{s.eye}</small><h2>{s.title.split("\n").map((l,k)=><span key={k}>{l}</span>)}</h2><Link href={s.href} tabIndex={i===c?0:-1}>Shop now</Link></div></div>)}
<button className="ar l" onClick={()=>go(c-1)} aria-label="Previous">{I.left}</button><button className="ar r" onClick={()=>go(c+1)} aria-label="Next">{I.right}</button>
<div className="dots">{S.map((_,i)=><button key={i} className={i===c?"on":""} onClick={()=>go(i)} aria-label={"Slide "+(i+1)}/>)}</div>
<div className="cnt"><b>{String(c+1).padStart(2,"0")}</b><i/><span>{String(S.length).padStart(2,"0")}</span></div></div></section>)}
