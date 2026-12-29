"use client";
import {useEffect,useState} from "react";import CartButton from "./CartButton";
export default function StickyBar({name,price}:{name:string;price:number}){const[o,setO]=useState(false);
useEffect(()=>{const f=()=>setO(scrollY>760);f();addEventListener("scroll",f,{passive:true});return()=>removeEventListener("scroll",f)},[]);
return <div className={"sb "+(o?"on":"")}><div className="sbi"><div><b>{name}</b><span>₹{price} · 30 ml</span></div><CartButton name={name}/></div></div>}
