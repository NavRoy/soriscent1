"use client";
import {soon} from "@/lib/soon";
export default function Newsletter(){return <div className="nl"><input placeholder="Your email address" aria-label="Email"/><button onClick={()=>soon("Newsletter")}>Subscribe</button></div>}
