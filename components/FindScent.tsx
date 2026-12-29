"use client";
import Link from "next/link";import {useState} from "react";import SectionHead from "./SectionHead";import Bottle from "./Bottle";import {products} from "@/data/products";import {soon} from "@/lib/soon";
const T=["Fresh","Oud","Floral","Sweet","Spicy"];
export default function FindScent(){const[t,setT]=useState("Fresh");const l=products.filter(p=>p.families.includes(t)).slice(0,4);
return(<section className="fy"><div className="wrap"><SectionHead center eye="Find your scent" title={<>Start with a <i>feeling</i></>}/>
<div className="ftabs">{T.map(x=><button key={x} className={t===x?"on":""} onClick={()=>setT(x)}>{x}</button>)}</div>
<div className="fgrid">{l.map(p=><div className="fc" key={p.slug}><div className="fw"><Link href={`/products/${p.slug}`}><div className="fi" style={{background:`radial-gradient(circle at 50% 40%,#fff,${p.tint[0]}55)`}}><em>{p.accords.join(" & ")}</em><Bottle p={p}/></div></Link><button className="plus" aria-label="Add to cart" onClick={()=>soon("Cart")}>+</button></div><Link href={`/products/${p.slug}`}><h3>{p.name}</h3><p><s>₹{p.sizes[0].mrp}</s> ₹{p.sizes[0].price}</p></Link></div>)}</div>
<div className="fmore"><Link href={`/collections?f=${t.toLowerCase()}`} className="btn ghost">View all {t.toLowerCase()}</Link></div></div></section>)}
