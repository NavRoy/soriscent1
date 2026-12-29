"use client";
import {useState} from "react";import CartButton from "./CartButton";import {soon} from "@/lib/soon";import {I} from "./Icons";import {Product} from "@/data/products";
export default function SizePicker({p}:{p:Product}){const[i,setI]=useState(0);
return(<div className="pd-buy"><div className="pd-pr"><s>₹{p.sizes[i].mrp}</s><b>₹{p.sizes[i].price}</b><small>Inclusive of all taxes</small><span className="pd-save">Save ₹{p.sizes[i].mrp-p.sizes[i].price}</span></div><p className="pd-l">Size</p><div className="sizes">{p.sizes.map((s,k)=><button key={k} className={k===i?"on":""} onClick={()=>setI(k)}>{s.ml} ML</button>)}</div>
<div className="pd-row"><CartButton name={p.name} full/><button className="pd-heart" aria-label="Add to wishlist" onClick={()=>soon("Wishlist")}>{I.heart}</button></div></div>)}
