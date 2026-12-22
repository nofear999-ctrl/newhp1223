"use client";
import { useEffect, useRef, useState } from "react";
export function Banner({slides}){
 const [index,setIndex]=useState(0),[paused,setPaused]=useState(false),[interaction,setInteraction]=useState(false);
 useEffect(()=>{const mq=window.matchMedia("(prefers-reduced-motion: reduce)");if(mq.matches)setPaused(true)},[]);
 useEffect(()=>{if(paused||interaction)return;const timer=setInterval(()=>setIndex(i=>(i+1)%slides.length),3000);return ()=>clearInterval(timer)},[paused,interaction,slides.length]);
 const item=slides[index];
 function go(n){setIndex((n+slides.length)%slides.length)}
 return <section className={"hero hero"+index} aria-label="가게 소식 배너" onMouseEnter={()=>setInteraction(true)} onMouseLeave={()=>setInteraction(false)} onFocus={()=>setInteraction(true)} onBlur={e=>{if(!e.currentTarget.contains(e.relatedTarget))setInteraction(false)}}>
 <div className="processPhoto" aria-hidden="true"/><div className="herotext" key={index}><span>{item.label}</span><h2>{item.title}</h2><p>{item.subtitle}</p><a href={item.href}>{item.cta} →</a></div>
 <div className="controls"><button type="button" aria-label="이전 배너" onClick={()=>go(index-1)}>‹</button><span aria-live={paused?"polite":"off"}>{index+1} / {slides.length}</span><button type="button" aria-label="다음 배너" onClick={()=>go(index+1)}>›</button><button type="button" onClick={()=>setPaused(p=>!p)}>{paused?"재생":"멈춤"}</button></div></section>
}
function day(){return new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Seoul",year:"numeric",month:"2-digit",day:"2-digit"}).format(new Date())}
export function Notice({announcement}){
 const ref=useRef(null);const [open,setOpen]=useState(false);
 useEffect(()=>{if(!announcement)return;const from=Date.parse(announcement.startsAt),to=Date.parse(announcement.endsAt),now=Date.now();if(!Number.isFinite(from)||!Number.isFinite(to)||now<from||now>=to)return;let hidden=false;try{hidden=localStorage.getItem("juksaengga-notice:"+announcement.id)===day()}catch{};if(hidden)return;setOpen(true);const timer=setInterval(()=>{if(Date.now()>=to)setOpen(false)},1000);return ()=>clearInterval(timer)},[announcement]);
 useEffect(()=>{const el=ref.current;if(open&&el&&!el.open)el.showModal();if(!open&&el?.open)el.close()},[open]);
 if(!announcement)return null;
 return <dialog ref={ref} aria-labelledby="notice-heading" onClose={()=>setOpen(false)}><p className="eyebrow">오늘의 공지</p><h2 id="notice-heading">{announcement.title}</h2><p>{announcement.body}</p><div className="dialogActions"><button onClick={()=>{try{localStorage.setItem("juksaengga-notice:"+announcement.id,day())}catch{}setOpen(false)}}>오늘 하루 보지 않기</button><button onClick={()=>setOpen(false)}>닫기</button></div></dialog>
}
