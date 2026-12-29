export type Product={slug:string;name:string;tagline:string;accords:string[];desc:string;type:"fine"|"attar";collection:"house"|"branded";families:string[];sizes:{ml:number;price:number;mrp:number}[];tint:[string,string];img:string};
/* To add a product: copy a row and put its photo in public/products/<slug>.webp */
type R=[string,string,string,string[],string[],[string,string],string];
const rows:R[]=[
["crisperos","Crisperos","Fresh and Aromatic",["Fresh","Aromatic"],["Fresh"],["#7cc4b6","#14584a"],"A crisp, aromatic fragrance with a clean, fresh character."],
["black-book","Black Book","Oud and Rose",["Oud","Rose"],["Oud","Floral"],["#c9a267","#1a0f09"],"Deep oud paired with rose, for a rich and classic signature."],
["first-crush","First Crush","Floral and Fresh",["Floral","Fresh"],["Floral","Fresh"],["#e99aa4","#8e1f2c"],"A light floral fragrance with a fresh, gentle feel."],
["vanilla-club","Vanilla Club","Vanilla and Gourmand",["Vanilla","Gourmand"],["Sweet"],["#d9ad6a","#6b4126"],"Warm vanilla with a sweet gourmand character."],
["purple","Purple","Fruity and Oud",["Fruity","Oud"],["Sweet","Oud"],["#b694d1","#4d1656"],"Juicy fruit meets the depth of oud."],
["scarlet-viv","Scarlet Viv","Amber and Spicy",["Amber","Spicy"],["Spicy"],["#e08a6a","#8b1010"],"Warm amber with a lively touch of spice."]];
export const products:Product[]=rows.map(([slug,name,tagline,accords,families,tint,desc])=>({slug,name,tagline,accords,families,tint,desc,type:"fine",collection:"house",sizes:[{ml:30,price:500,mrp:600}],img:`/products/${slug}.webp`}));
