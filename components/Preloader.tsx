"use client";
import {useEffect,useState} from "react";
export default function Preloader(){const[h,setH]=useState(false);const[g,setG]=useState(false);
useEffect(()=>{const a=setTimeout(()=>setH(true),1700),b=setTimeout(()=>setG(true),2600);return()=>{clearTimeout(a);clearTimeout(b)}},[]);
if(g)return null;return <div className={"pre "+(h?"up":"")}><div className="logo big">SORISCENT<sup>TM</sup></div><em>Discover your signature scent</em></div>}
