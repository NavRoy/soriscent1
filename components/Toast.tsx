"use client";
import {useEffect,useState} from "react";
export default function Toast(){const[m,setM]=useState("");
useEffect(()=>{let t:any;const h=(e:any)=>{setM(e.detail?`${e.detail} — cart opens soon (preview)`:"Cart opens soon (preview)");clearTimeout(t);t=setTimeout(()=>setM(""),2200)};window.addEventListener("sori-cart",h);return()=>window.removeEventListener("sori-cart",h)},[]);
return <div className={"toast "+(m?"show":"")}>{m}</div>}
