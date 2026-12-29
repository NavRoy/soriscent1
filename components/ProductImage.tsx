"use client";
import {useEffect,useRef,useState} from "react";import Bottle from "./Bottle";import {Product} from "@/data/products";
export default function ProductImage({p}:{p:Product}){const r=useRef<HTMLImageElement>(null);const[bad,set]=useState(false);
useEffect(()=>{const i=r.current;if(i&&i.complete&&!i.naturalWidth)set(true)},[]);
return bad?<Bottle tint={p.tint} ml={30}/>:<img ref={r} src={`/products/${p.slug}.png`} alt={p.name+" 30 ml parfum"} className="pimg" onError={()=>set(true)}/>}
