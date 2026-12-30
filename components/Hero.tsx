"use client";
import Link from "next/link";import {useCallback,useEffect,useState} from "react";import {I} from "./Icons";

type Sl={img:string;mobileImg?:string;href:string;alt:string};
/* To remove a banner, delete its line. For phone designs, add mobileImg:"/banners/name-mobile.jpg" */
const S:Sl[]=[
{img:"/banners/blackbook.jpg",mobileImg:"/banners/mobile-blackbook.jpg",href:"/products/black-book",alt:"Soriscent Black Book parfum"},
{img:"/banners/collection.jpg",mobileImg:"/banners/mobile-collection.jpg",href:"/collections",alt:"Crisperos, Vanilla Club, Purple and First Crush parfums"},
{img:"/banners/offer.jpg",mobileImg:"/banners/mobile-offer.jpg",href:"/collections",alt:"Soriscent year-end offer, buy 2 get 1 free"}];

export default function Hero(){const[c,setC]=useState(0);
const go=useCallback((i:number)=>setC((i+S.length)%S.length),[]);
useEffect(()=>{const t=setInterval(()=>setC(v=>(v+1)%S.length),5500);return()=>clearInterval(t)},[c]);
const tall=S.every(s=>s.mobileImg);
return(<section className="hf"><div className={"hero3 photo"+(tall?" tall":"")}>
{S.map((s,i)=><div key={s.img} className={"sl "+(i===c?"on":"")} aria-hidden={i!==c}>
<picture>{s.mobileImg&&<source media="(max-width:768px)" srcSet={s.mobileImg}/>}<img src={s.img} alt={s.alt} className="bn"/></picture>
<Link href={s.href} className="all" aria-label={s.alt} tabIndex={i===c?0:-1}/></div>)}
<button className="ar l" onClick={()=>go(c-1)} aria-label="Previous">{I.left}</button><button className="ar r" onClick={()=>go(c+1)} aria-label="Next">{I.right}</button>
<div className="dots">{S.map((_,i)=><button key={i} className={i===c?"on":""} onClick={()=>go(i)} aria-label={"Slide "+(i+1)}/>)}</div>
</div></section>)}