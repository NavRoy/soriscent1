"use client";
import {soon} from "@/lib/soon";
export default function CartButton({name,full=false}:{name?:string;full?:boolean;icon?:boolean}){
return <button className={"btn "+(full?"btn-full":"btn-sm")} onClick={e=>{e.preventDefault();soon("Cart")}}>Cart +</button>}
