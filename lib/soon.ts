export const soon=(label:string)=>{if(typeof window!=="undefined")window.dispatchEvent(new CustomEvent("sori-soon",{detail:label}))};
