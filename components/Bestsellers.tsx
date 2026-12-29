"use client";
import {useRef} from "react";import ProductCard from "./ProductCard";import {products} from "@/data/products";import {I} from "./Icons";import SectionHead from "./SectionHead";
export default function Bestsellers(){const r=useRef<HTMLDivElement>(null);
const sc=(d:number)=>r.current?.scrollBy({left:d*(r.current.clientWidth*.8),behavior:"smooth"});
return(<section className="bs"><div className="wrap"><SectionHead center eye="Featured" title={<>Meet our <i>first six</i></>} sub="30 ml parfums, easy to carry wherever you go."/></div><div className="bw">
<div className="cw2"><button className="na l" onClick={()=>sc(-1)} aria-label="Previous">{I.left}</button><div className="car" ref={r}>{products.map(p=><ProductCard key={p.slug} p={p}/>)}</div><button className="na r" onClick={()=>sc(1)} aria-label="Next">{I.right}</button></div></div></section>)}
