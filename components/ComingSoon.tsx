"use client";
import {useEffect,useState} from "react";import {I} from "./Icons";
export default function ComingSoon(){const[l,setL]=useState("");
useEffect(()=>{const h=(e:any)=>setL(e.detail||"This");const k=(e:KeyboardEvent)=>e.key==="Escape"&&setL("");addEventListener("sori-soon",h);addEventListener("keydown",k);return()=>{removeEventListener("sori-soon",h);removeEventListener("keydown",k)}},[]);
if(!l)return null;
return(<div className="cs-bk" onClick={()=>setL("")}><div className="cs" onClick={e=>e.stopPropagation()}><button className="cs-x" onClick={()=>setL("")} aria-label="Close">{I.close}</button>
<div className="cs-ic">{I.gift}</div><p className="eyebrow">Coming soon</p><h3>{l} opens soon</h3><p>We are putting the finishing touches on the Soriscent shopping experience. For now, explore the collection or talk to us on WhatsApp.</p>
<div className="cs-row"><button className="btn btn-sm" onClick={()=>setL("")}>Keep exploring</button><a className="btn btn-sm ghost" target="_blank" rel="noreferrer" href="https://wa.me/917337090949">WhatsApp</a></div></div></div>)}
