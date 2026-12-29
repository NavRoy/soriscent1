import {I} from "./Icons";
const T:[string,string][]=[["shield","Premium perfume oils"],["leaf","Customer care on WhatsApp"],["sun","Travel-friendly 30 ml"],["gift","Gift-ready box"],["drop","Patch test guidance"]];
export default function TrustStrip(){return <div className="ts"><div>{T.map(([i,t])=><span key={t}><em>{I[i]}</em>{t}</span>)}</div></div>}
