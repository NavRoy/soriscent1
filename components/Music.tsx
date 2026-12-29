"use client";
import {useRef,useState} from "react";
export default function Music(){const[on,setOn]=useState(false);const c=useRef<AudioContext|null>(null);
const t=async()=>{if(!c.current){const x=new AudioContext();const g=x.createGain();g.gain.value=.0001;const f=x.createBiquadFilter();f.type="lowpass";f.frequency.value=700;
[110,164.81,220,277.18].forEach((fr,i)=>{const o=x.createOscillator();o.type=i%2?"triangle":"sine";o.frequency.value=fr;o.detune.value=i*3;const og=x.createGain();og.gain.value=.25;o.connect(og).connect(f);o.start()});
const l=x.createOscillator();l.frequency.value=.08;const lg=x.createGain();lg.gain.value=300;l.connect(lg).connect(f.frequency);l.start();f.connect(g).connect(x.destination);g.gain.exponentialRampToValueAtTime(.18,x.currentTime+3);c.current=x}
if(on){await c.current.suspend()}else{await c.current.resume()}setOn(!on)};
return <button className={"music "+(on?"on":"")} onClick={t} aria-label="Toggle ambient sound"><i/><i/><i/><i/><span>{on?"Sound on":"Sound off"}</span></button>}
