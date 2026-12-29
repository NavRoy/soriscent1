import {notFound} from "next/navigation";import {EMAIL,WA,INSTA} from "@/lib/site";
const P:Record<string,[string,string,[string,string][]]>={
about:["About Soriscent","Who we are.",[["The brand","Soriscent is a fragrance brand by A Soriscents LLP."],["Our first collection","Six 30 ml parfums: Crisperos, Black Book, First Crush, Vanilla Club, Purple and Scarlet Viv."],["Coming next","Attars and a branded range."]]],
contact:["Contact us","Talk to Soriscent.",[["WhatsApp","+91 73370 90949"],["Email",EMAIL],["Instagram","@asoriscentsllp"]]],
faqs:["FAQs","Common questions about Soriscent.",[["Can I order online?","Not yet. You can enquire on WhatsApp."],["What size are the bottles?","All six fragrances come in 30 ml."],["Do you have attars?","They are coming soon."],["How do I use it?","Spray on apparel from 15–20 cm away. Patch test before use."]]],
privacy:["Privacy policy","How this website handles your information.",[["What we collect","This website has no accounts or checkout, and its email box does not save what you type."],["Contacting us","If you message or email us, we use your details to reply."],["Other services","WhatsApp, Instagram and our hosting provider have their own privacy policies."]]],
terms:["Terms of use","Using this website.",[["Showcase","This site presents our products. Online ordering is not open."],["Prices","Prices and availability may change. Please confirm with us."],["Content","The Soriscent name, images and text belong to A Soriscents LLP."]]]};
const LINK:Record<string,string>={WhatsApp:WA,Email:`mailto:${EMAIL}`,Instagram:INSTA};
export const dynamicParams=false;
export const generateStaticParams=()=>Object.keys(P).map(info=>({info}));
export function generateMetadata({params}:{params:{info:string}}){const x=P[params.info];return x?{title:x[0],description:x[1],alternates:{canonical:"/"+params.info}}:{}}
export default function I({params}:{params:{info:string}}){const x=P[params.info];if(!x)return notFound();
return(<main className="wrap page info"><header className="info-hero"><p className="crumb">Home / {x[0]}</p><h1 className="cl-t">{x[0]}</h1><p className="cl-s">{x[1]}</p></header>
<div className="info-grid">{x[2].map(([h,t])=>{const u=LINK[h];return u?<a key={h} className="info-card" href={u} target="_blank" rel="noreferrer"><h2>{h}</h2><p>{t}</p></a>:<section key={h} className="info-card"><h2>{h}</h2><p>{t}</p></section>})}</div></main>)}
