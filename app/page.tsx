import Link from "next/link";import Hero from "@/components/Hero";import TrustStrip from "@/components/TrustStrip";import Categories from "@/components/Categories";import Bestsellers from "@/components/Bestsellers";import House from "@/components/House";import Curated from "@/components/Curated";import FindScent from "@/components/FindScent";import Reveal from "@/components/Reveal";import SectionHead from "@/components/SectionHead";
const M=["Six signature parfums","Travel-friendly 30 ml","Gift-ready box","Attars coming soon"];
import {INSTA,FOUNDER} from "@/lib/site";
export default function Home(){return(<main>
<h1 className="sr">Soriscent fine fragrances: 30 ml parfums by A Soriscents LLP</h1><Hero/><TrustStrip/><Categories/><Bestsellers/>
<div className="marquee"><div>{[...M,...M,...M,...M].map((m,i)=><span key={i}>{m} ✦</span>)}</div></div>
<House/><Curated/><FindScent/>
<section id="gift" className="gift"><div className="wrap"><Reveal><SectionHead light eye="Gifting" title={<>A gift that lasts <i>longer than flowers</i></>} sub="Tell us who it is for. We will help you pick and wrap it."/><a className="btn gold" target="_blank" rel="noreferrer" href="https://wa.me/917337090949?text=Hi!%20I'm%20looking%20for%20a%20fragrance%20gift.">Gift on WhatsApp</a></Reveal></div></section>
<section className="wrap sec"><Reveal><SectionHead center eye="Instagram" title={<>Follow the <i>journey</i></>}/></Reveal><div className="hscroll">{[["Soriscent","New launches and updates from the brand.","@asoriscentsllp",INSTA],["The founder","Perfume notes from the person behind Soriscent.","@perfumersfiles",FOUNDER]].map(([a,b,h,u])=><a className="rcard" key={h} href={u} target="_blank" rel="noreferrer"><h3>{a}</h3><p>{b}</p><small>{h}</small></a>)}</div></section>
</main>)}
