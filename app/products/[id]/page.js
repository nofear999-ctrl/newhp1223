import Link from "next/link";
import {notFound} from "next/navigation";
import {AddToCart} from "../../cart/cart-client";
import {products} from "../../data";
export function generateStaticParams(){return products.map(({id})=>({id}))}
export default async function Product({params}){const {id}=await params,p=products.find(x=>x.id===id);if(!p)notFound();return <main className="wrap productPage"><Link href="/#products">← 전체 상품으로</Link><p className="eyebrow">상품 상세 미리보기</p><h1>{p.name}</h1>{p.image&&<img className="productPhoto" src={p.image} alt={p.name}/>}<p>{p.unit?p.unit+" (예시)":"상품 구성이 준비 중입니다."}</p><p><strong>{p.price===null?"가격 미정":p.price.toLocaleString("ko-KR")+"원 (예시)"}</strong></p><AddToCart id={id}/><section className="shop"><h2>상품 안내</h2><p>원산지, 보관법, 굽는 법 및 배송 안내는 확인 후 넣습니다.</p><p>미리보기에서는 주문과 결제를 받지 않습니다.</p></section></main>}
