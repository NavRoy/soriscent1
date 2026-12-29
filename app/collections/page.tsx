import {Suspense} from "react";import Collections from "@/components/Collections";
export const metadata={title:"Shop all fragrances",description:"Explore six Soriscent 30 ml parfums: fresh, oud, floral, vanilla, fruity and amber spicy.",alternates:{canonical:"/collections"}};
export default function P(){return(<main className="wrap page"><p className="crumb">Home / Collections</p><h1 className="cl-t">The <i>collection</i></h1><p className="cl-s">Six 30 ml parfums. Filter by scent family, notes and price.</p><Suspense><Collections/></Suspense></main>)}
