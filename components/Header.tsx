"use client";
import Link from "next/link";import {useEffect,useState} from "react";import {soon} from "@/lib/soon";import {I} from "./Icons";import {products} from "@/data/products";
type Col=[string,[string,string][]];
const NAV:{l:string;h:string;hot?:boolean;cols?:Col[]}[]=[
{l:"Fine Fragrances",h:"/collections?c=fine",cols:[["By family",[["Fresh","/collections?f=fresh"],["Oud","/collections?f=oud"],["Floral","/collections?f=floral"],["Sweet","/collections?f=sweet"],["Spicy","/collections?f=spicy"]]],["Our six",products.map(p=>[p.name,`/products/${p.slug}`] as [string,string])]]},
{l:"Attars",h:"/collections?c=attar"},{l:"Branded",h:"/collections?c=branded"},{l:"About",h:"/about"},{l:"Gifting",h:"/#gift"},{l:"Contact",h:"/contact"}];
const A=["WhatsApp: 7337090949","Fine fragrances & attars","Travel-friendly 30 ml","Gift-ready boxes","Attars coming soon"];
export default function Header(){const[s,setS]=useState(false);const[m,setM]=useState<string|null>(null);const[o,setO]=useState(false);const[x,setX]=useState<string|null>(null);
useEffect(()=>{const f=()=>setS(scrollY>40);f();addEventListener("scroll",f,{passive:true});return()=>removeEventListener("scroll",f)},[]);
useEffect(()=>{document.body.style.overflow=o?"hidden":""},[o]);
const mega=NAV.find(n=>n.l===m&&n.cols);
return(<><div className={"sh "+(s?"sc":"")}>
<div className="sh-ann"><div className="trk">{[...A,...A,...A,...A].map((a,i)=><span key={i}><b>✦</b>{a}</span>)}</div></div>
<header className="sh-bar" onMouseLeave={()=>setM(null)}><div className="line"/>
<div className="in"><div className="lf"><button className="ib burger" aria-label="Menu" onClick={()=>setO(true)}>{I.grid}</button>
<Link href="/" className="brand"><span className="wm"><b>SORISCENT<sup>TM</sup></b><small>Fine fragrances · Attars</small></span></Link></div>
<nav className="dn">{NAV.map(n=><div key={n.l} className="ni" onMouseEnter={()=>setM(n.cols?n.l:null)}><Link href={n.h} className={(n.hot?"hot ":"")+(m===n.l?"act":"")}>{n.l}{n.cols&&<i className="cv">{I.chev}</i>}</Link></div>)}</nav>
<div className="ic"><button className="ib hm" aria-label="Search" onClick={()=>soon("Search")}>{I.search}</button><button className="ib hm" aria-label="Account" onClick={()=>soon("Account")}>{I.user}</button><button className="ib" aria-label="Wishlist" onClick={()=>soon("Wishlist")}>{I.heart}</button>
<button className="bag" onClick={()=>soon("Cart")}>{I.bag}<span>Bag</span></button></div></div>
{mega&&<div className="mega"><div className="mg" style={{gridTemplateColumns:`repeat(${mega.cols!.length},minmax(160px,1fr))`}}>{mega.cols!.map(([t,ls])=><div key={t}><h4>{t}</h4>{ls.map(([a,h])=><Link key={a} href={h} onClick={()=>setM(null)}>{a}</Link>)}</div>)}</div></div>}</header>
<div className="sh-strip"><div><Link href="/collections?c=fine">Fine Fragrances</Link><Link href="/collections?c=attar">Attars</Link><Link href="/collections?c=branded">Branded</Link></div></div>
<div className="sh-ms"><button onClick={()=>soon("Search")}>{I.search}<span>Search fragrances, attars…</span></button></div></div>
<div className="sh-sp"/>
{o&&<div className="dr"><div className="bk" onClick={()=>setO(false)}/><aside className="pn"><div className="ph"><Link href="/" className="brand" onClick={()=>setO(false)}><span className="wm"><b>SORISCENT<sup>TM</sup></b></span></Link><button className="ib" onClick={()=>setO(false)} aria-label="Close">{I.close}</button></div>
<button className="ps" onClick={()=>soon("Search")}>{I.search}<span>Search…</span></button>
<div className="pq"><button onClick={()=>soon("Account")}>{I.user} Account</button><button onClick={()=>soon("Wishlist")}>{I.heart} Wishlist</button><button onClick={()=>soon("Cart")}>{I.bag} Bag</button></div>
<nav>{NAV.map(n=>n.cols?<div key={n.l} className="pa"><button onClick={()=>setX(x===n.l?null:n.l)}>{n.l}<i className={x===n.l?"rot":""}>{I.chev}</i></button>{x===n.l&&<div className="pb">{n.cols.map(([t,ls])=><div key={t}><h4>{t}</h4>{ls.map(([a,h])=><Link key={a} href={h} onClick={()=>setO(false)}>{a}</Link>)}</div>)}</div>}</div>:<Link key={n.l} href={n.h} className={"pl "+(n.hot?"hot":"")} onClick={()=>setO(false)}>{n.l}</Link>)}</nav>
<div className="pf"><a href="https://wa.me/917337090949" target="_blank" rel="noreferrer">WhatsApp: +91 73370 90949</a><a href="tel:+917337090949">Call customer care</a></div></aside></div>}</>)}
