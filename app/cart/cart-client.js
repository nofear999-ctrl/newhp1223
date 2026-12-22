"use client";
import {useEffect,useState} from "react";
import Link from "next/link";
import {products} from "../data";
const key="juksaengga-preview-cart-v1";
function load(){
  try {const rows=JSON.parse(localStorage.getItem(key)||"{}");
    return Object.fromEntries(products.map(p=>[p.id,rows?.[p.id]]).filter(([,q])=>Number.isInteger(q)&&q>0&&q<=99));
  } catch {return {}}
}
function save(rows){try{localStorage.setItem(key,JSON.stringify(rows));return true}catch{return false}}
export function AddToCart({id}){const [message,setMessage]=useState("");return <><button className="buy" onClick={()=>{const rows=load();rows[id]=Math.min(99,(rows[id]||0)+1);setMessage(save(rows)?"미리보기 장바구니에 담았어요.":"장바구니를 저장할 수 없어요.")}}>장바구니 담기</button> <Link className="back" href="/cart">장바구니 보기</Link><p role="status">{message}</p></>}
export function Cart(){const [rows,setRows]=useState(null),[err,setErr]=useState(false);useEffect(()=>setRows(load()),[]);if(!rows)return <p>장바구니를 불러오는 중입니다.</p>;const items=products.filter(p=>rows[p.id]);function change(id,n){const next={...rows};if(n<1)delete next[id];else next[id]=Math.min(99,n);if(save(next)){setRows(next);setErr(false)}else setErr(true)}return <div className="cart">{err&&<p role="alert">변경 내용을 저장하지 못했어요.</p>}{items.length===0?<p>담은 상품이 없어요.</p>:<ul>{items.map(p=><li key={p.id}><Link href={"/products/"+p.id}>{p.name}</Link> × {rows[p.id]}<div><button aria-label={p.name+" 수량 줄이기"} onClick={()=>change(p.id,rows[p.id]-1)}>−</button><button aria-label={p.name+" 수량 늘리기"} onClick={()=>change(p.id,rows[p.id]+1)}>+</button><button onClick={()=>change(p.id,0)}>삭제</button></div></li>)}</ul>}</div>}
