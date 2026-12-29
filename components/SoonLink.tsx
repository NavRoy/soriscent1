"use client";
import {soon} from "@/lib/soon";
export default function SoonLink({l}:{l:string}){return <button className="fx-btn" onClick={()=>soon(l)}>{l}</button>}
