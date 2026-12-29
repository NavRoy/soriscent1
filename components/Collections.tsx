"use client";
import {useEffect,useMemo,useState} from "react";import {useSearchParams} from "next/navigation";import ProductCard from "./ProductCard";import {Product} from "@/data/products";
const PILLS=[["all","All"],["fine","Fine fragrances"],["attar","Attars"],["branded","Branded"],["fresh","Fresh"],["oud","Oud"],["floral","Floral"],["sweet","Sweet"],["spicy","Spicy"]];
const has=(p:Product,k:string)=>k==="all"||p.type===k||p.collection===k||p.families.some(f=>f.toLowerCase()===k);
const minP=(p:Product)=>Math.min(...p.sizes.map(s=>s.price));
const Chk=({l,n,on,f}:{l:string;n:number;on:boolean;f:()=>void})=><label className="ck"><input type="checkbox" checked={on} onChange={f}/><i/><span>{l}</span><b>{n}</b></label>;
export default function Collections(){const q=useSearchParams();const[all,setAll]=useState<Product[]>([]);
const[pill,setPill]=useState(q.get("f")||q.get("c")||"all");
useEffect(()=>{setPill(q.get("f")||q.get("c")||"all")},[q]);
const[range,setR]=useState<string[]>([]);const[sz,setSz]=useState<string[]>([]);const[nt,setNt]=useState<string[]>([]);
const[lo,setLo]=useState("");const[hi,setHi]=useState("");const[sort,setSort]=useState("featured");const[open,setOpen]=useState(false);
useEffect(()=>{fetch("/api/products").then(r=>r.json()).then(setAll)},[]);
const tog=(a:string[],set:(v:string[])=>void,v:string)=>set(a.includes(v)?a.filter(x=>x!==v):[...a,v]);
const list=useMemo(()=>{let l=all.filter(p=>has(p,pill)&&(!range.length||range.includes(p.type))&&(!sz.length||p.sizes.some(s=>sz.includes(String(s.ml))))&&(!nt.length||p.accords.some(a=>nt.includes(a)))&&(!lo||minP(p)>=+lo)&&(!hi||minP(p)<=+hi));
if(sort==="low")l=[...l].sort((a,b)=>minP(a)-minP(b));if(sort==="high")l=[...l].sort((a,b)=>minP(b)-minP(a));if(sort==="az")l=[...l].sort((a,b)=>a.name.localeCompare(b.name));return l},[all,pill,range,sz,nt,lo,hi,sort]);
const cnt=(f:(p:Product)=>boolean)=>all.filter(f).length;
const noteC:Record<string,number>={};all.forEach(p=>p.accords.forEach(a=>noteC[a]=(noteC[a]||0)+1));const notes=Object.entries(noteC).sort((a,b)=>b[1]-a[1]).slice(0,8);
const sizes=[...new Set(all.flatMap(p=>p.sizes.map(s=>s.ml)))].sort((a,b)=>b-a);
const clear=()=>{setPill("all");setR([]);setSz([]);setNt([]);setLo("");setHi("")};
const act=range.length||sz.length||nt.length||lo||hi||pill!=="all";
return(<><div className="pills">{PILLS.map(([k,v])=><button key={k} className={pill===k?"on":""} onClick={()=>setPill(k)}>{v}</button>)}</div>
<div className="cl-grid"><aside className={"fside "+(open?"open":"")}><div className="fh"><h3>Filters</h3>{act?<button onClick={clear}>Clear all</button>:null}<button className="fx" onClick={()=>setOpen(false)} aria-label="Close filters">✕</button></div>
<div className="fg"><h4>Range</h4><Chk l="Fine fragrance" n={cnt(p=>p.type==="fine")} on={range.includes("fine")} f={()=>tog(range,setR,"fine")}/><Chk l="Attar" n={cnt(p=>p.type==="attar")} on={range.includes("attar")} f={()=>tog(range,setR,"attar")}/></div>
<div className="fg"><h4>Bottle size</h4>{sizes.map(m=><Chk key={m} l={m+" ml"} n={cnt(p=>p.sizes.some(s=>s.ml===m))} on={sz.includes(String(m))} f={()=>tog(sz,setSz,String(m))}/>)}</div>
<div className="fg"><h4>Price</h4><div className="prange"><input type="number" inputMode="numeric" placeholder="Min" value={lo} onChange={e=>setLo(e.target.value)} aria-label="Min price"/><span>—</span><input type="number" inputMode="numeric" placeholder="Max" value={hi} onChange={e=>setHi(e.target.value)} aria-label="Max price"/></div></div>
<div className="fg"><h4>Notes</h4>{notes.map(([n,c])=><Chk key={n} l={n} n={c} on={nt.includes(n)} f={()=>tog(nt,setNt,n)}/>)}</div>
<button className="btn btn-full fapply" onClick={()=>setOpen(false)}>Show {list.length} fragrances</button></aside>
<div><div className="ftop"><button className="fbtn" onClick={()=>setOpen(true)}>☰ Filters</button><span>{list.length} fragrances</span><select value={sort} onChange={e=>setSort(e.target.value)} aria-label="Sort"><option value="featured">Featured</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option><option value="az">Name: A to Z</option></select></div>
{list.length?<div className="pgrid">{list.map(p=><ProductCard key={p.slug} p={p}/>)}</div>:(pill==="attar"||pill==="branded")?<div className="empty"><h3>Coming soon</h3><p>{pill==="attar"?"Our attars are":"Our branded range is"} on the way.</p><button className="btn btn-sm" onClick={clear}>See fine fragrances</button></div>:<div className="empty"><h3>No fragrances match</h3><p>Try removing a filter.</p><button className="btn btn-sm" onClick={clear}>Clear filters</button></div>}</div></div></>)}
