"use client";
import {useState} from "react";import Bottle from "./Bottle";import {Product} from "@/data/products";
export default function Gallery({p}:{p:Product}){const[v,setV]=useState(0);
const V=[<Bottle key="a" p={p}/>,<div key="b" className="zoom"><Bottle p={p}/></div>];
return(<div className="gal"><div className="stage" style={{background:`radial-gradient(circle at 50% 35%,#f7ede1,${p.tint[0]}66)`}}><svg className="stg-ridge" viewBox="0 0 400 120" preserveAspectRatio="none"><path d="M0 90L100 40 200 90 300 30 400 80V120H0Z" fill={p.tint[1]} opacity=".25"/></svg>{V[v]}</div>
<div className="thumbs">{["Bottle","Label"].map((l,i)=><button key={l} className={"t "+(i===v?"on":"")} onClick={()=>setV(i)}><span>{l}</span></button>)}</div></div>)}
