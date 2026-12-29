"use client";
import {useEffect,useRef} from "react";
export default function Reveal({children,className="",delay=0}:{children:React.ReactNode;className?:string;delay?:number}){
const r=useRef<HTMLDivElement>(null);
useEffect(()=>{const o=new IntersectionObserver(([e])=>{if(e.isIntersecting){e.target.classList.add("in");o.disconnect()}},{threshold:.15});r.current&&o.observe(r.current);return()=>o.disconnect()},[]);
return <div ref={r} className={"reveal "+className} style={{transitionDelay:delay+"ms"}}>{children}</div>}
