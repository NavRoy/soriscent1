export default function SectionHead({eye,title,sub,center=false,light=false,right}:{eye:string;title:React.ReactNode;sub?:string;center?:boolean;light?:boolean;right?:React.ReactNode}){
return(<div className={"sec-hd "+(center?"c ":"")+(light?"lt":"")}><div><p className="eyb"><i/><em/>{eye}{center&&<><em/><i/></>}</p><h2>{title}</h2>{sub&&<p className="sub">{sub}</p>}</div>{right}</div>)}
