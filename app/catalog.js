"use client";
import {useRef,useState} from "react";
import Link from "next/link";
function Fish(){return <svg viewBox="0 0 240 104" aria-hidden="true"><path d="M173 51L225 17 218 55 228 87 173 60c-37 39-93 43-141 6L12 53l20-16c46-36 102-34 141 14Z" fill="currentColor"/><path d="M78 21 125 5 141 27M90 78l34 18 18-21" fill="currentColor" opacity=".72"/><circle cx="57" cy="43" r="5" fill="var(--fish-eye,#faf5e9)"/><path d="M87 33Q107 51 86 71M109 46l39 4" fill="none" stroke="var(--fish-eye,#faf5e9)" strokeWidth="3" strokeLinecap="round" opacity=".8"/></svg>}
export function Cards({items}){return <div className="cards">{items.map(p=><Link key={p.id} href={"/products/"+p.id} className="card"><div className={"art "+p.hue}>{p.image?<img src={p.image} alt="" loading="lazy"/>:<><Fish/><span>사진 준비 중</span></>}</div><div className="details"><strong>{p.name}</strong><span>{p.unit?p.unit+" (예시)":"구성 확인 중"}</span><b>{p.price===null?"가격 확인 중":p.price.toLocaleString("ko-KR")+"원 (예시)"}</b></div></Link>)}</div>}

export function PagedProducts({items}){
 const [page,setPage]=useState(1),heading=useRef(null);
 const limit=8,total=Math.ceil(items.length/limit);
 function goto(next){if(next<1||next>total||next===page)return;setPage(next);heading.current?.focus({preventScroll:true});heading.current?.scrollIntoView({block:"start"})}
 return <section id="products" className="allProducts"><div className="heading"><h2 ref={heading} tabIndex={-1}>전체 상품</h2><span>{items.length}개</span></div>
 <Cards items={items.slice((page-1)*limit,page*limit)}/>
 {total>1&&<nav className="pagination" aria-label="전체 상품 페이지"><button onClick={()=>goto(page-1)} disabled={page===1}>이전</button>{Array.from({length:total},(_,i)=>i+1).map(n=><button key={n} aria-label={n+"페이지"} aria-current={n===page?"page":undefined} onClick={()=>goto(n)}>{n}</button>)}<button onClick={()=>goto(page+1)} disabled={page===total}>다음</button></nav>}
 <p className="srOnly" aria-live="polite">{page} / {total} 페이지</p></section>
}
