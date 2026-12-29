"use client";
import {soon} from "@/lib/soon";import {I} from "./Icons";
export default function HeartButton(){return <button className="pc-heart" aria-label="Add to wishlist" onClick={e=>{e.preventDefault();soon("Wishlist")}}>{I.heart}</button>}
