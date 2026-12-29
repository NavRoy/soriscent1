import SectionHead from "./SectionHead";import Reveal from "./Reveal";
const s=(c:React.ReactNode)=><svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round">{c}</svg>;
const H:[string,string,React.ReactNode][]=[
["Perfume oils","Each fragrance is blended with perfume oil and perfumer’s alcohol.",s(<><rect x="14" y="18" width="20" height="24" rx="3"/><rect x="19" y="9" width="10" height="9"/><path d="M22 6h4M24 22v12M18 28h12"/></>)],
["Clear pairings","Every bottle is built around a simple idea, such as oud and rose.",s(<><circle cx="24" cy="24" r="17"/><circle cx="24" cy="24" r="11"/><path d="M24 7v34M7 24h34M12 12l24 24M36 12 12 36"/></>)],
["Parfum","Six fragrances, from fresh and aromatic to amber and spicy.",s(<path d="M24 42V20M24 28c-6-1-9-5-9-10 6 0 9 4 9 10zM24 24c6-1 9-5 9-10-6 0-9 4-9 10zM24 20c-4-2-5-6-3-10 4 2 5 6 3 10z"/>)],
["Carry it along","A 30 ml bottle made for your bag, desk or travel kit.",s(<><path d="M6 17 24 8l18 9v18L24 44 6 35z"/><path d="M6 17l18 9 18-9M24 26v18"/></>)]];
export default function House(){return(<section id="story" className="wrap house"><Reveal><SectionHead eye="The house of Soriscent" title={<>Mastery in <i>every note</i></>} sub="Fine fragrances from A Soriscents LLP."/></Reveal>
<div className="hg">{H.map(([t,d,ic],i)=><Reveal key={t} delay={i*90}><div className="hc" data-n={i+1}><small>0{i+1}</small><span className="hi">{ic}</span><h3>{t}</h3><p>{d}</p></div></Reveal>)}</div></section>)}
