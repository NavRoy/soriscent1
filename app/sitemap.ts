import {products} from "@/data/products";import {SITE} from "@/lib/site";
export default function s(){return ["","/collections","/about","/contact","/faqs","/privacy","/terms",...products.map(p=>"/products/"+p.slug)].map(u=>({url:SITE+u}))}
