import Link from "next/link";
import { shop, banners, products, lowerBanner, shorts } from "./data";
import { Banner, Notice } from "./interactive";
import {Cards, PagedProducts} from "./catalog";
export default function Home(){
return <><div className="draft">디자인 미리보기 · 상품과 가격은 확정 전 · 주문 불가</div><header><div className="bar wrap"><Link className="logo" href="/"><span>죽은척하는<br/>생선가게</span><span className="shopkeeper" aria-hidden="true"/></Link><div className="utility"><form action="/search" role="search"><label className="srOnly" htmlFor="shop-search">상품 검색</label><input id="shop-search" name="q" type="search" placeholder="상품명으로 검색" required/><button aria-label="검색" type="submit">⌕</button></form><Link href="/login">로그인</Link><Link href="/cart">장바구니</Link></div></div>
<nav className="category wrap" aria-label="상품 메뉴">
<Link href="/collections/holiday">명절 특가전</Link><a href="#popular">인기상품</a><Link href="/collections/seasonal">제철 상품</Link><a href="#products">전체상품</a><Link href="/collections/sale">특가상품</Link><a href="#videos">동영상</a>
</nav></header>
<main className="wrap">
<h1 className="srOnly">{shop.name}</h1>
<Banner slides={banners}/>
<section id="popular"><div className="heading"><h2>죽생가 인기상품</h2><a href="#products">전체 상품 보기 →</a></div><Cards items={products.filter(p=>p.feature)}/></section>
<PagedProducts items={products}/>
<section className="widePhoto" aria-label="가게 사진 배너">{lowerBanner.image?<img src={lowerBanner.image} alt={lowerBanner.alt}/>:<div><small>죽생가</small><strong>가로 사진 배너 자리</strong></div>}</section>
<section className="mediaSlots" aria-label="가게 영상과 소통"><div id="videos" className="mediaSlot"><h2>죽생가 쇼츠</h2>{shorts.length?<div className="shorts">{shorts.map(clip=><article key={clip.src}><video controls preload="metadata" playsInline src={clip.src} poster={clip.poster||undefined} aria-label={clip.title}/><strong>{clip.title}</strong></article>)}</div>:<div className="mediaEmpty" aria-label="쇼츠 영상 자리"/>}</div><div className="mediaSlot"><h2>소통 채널</h2><div className="mediaEmpty" aria-label="가게 소개 또는 소통 채널 자리"/></div></section>
<section className="shop reviews" id="reviews"><h2>고객님의 생생한 후기</h2><p>네이버 스토어에서 상품을 고르고 실제 구매후기를 확인해 보세요.</p><a className="reviewButton" href={shop.smartStore}>네이버 구매후기 보기 ↗</a></section>
<section className="shop" id="shop"><h2>가게 소개와 찾아오시는 길</h2><p>{shop.location}에서 반건조 생선과 생물을 판매합니다.</p><p><strong>주소</strong> {shop.address||shop.location} <a href="https://map.naver.com/p/search/부산%20사직시장">사직시장 지도 ↗</a></p>{shop.hours&&<p><strong>영업시간</strong> {shop.hours}</p>}{shop.phone&&<p><strong>문의</strong> <a href={"tel:"+shop.phone}>{shop.phone}</a></p>}</section>
</main><footer><div className="wrap footerGrid"><div><h2>쇼핑몰 기본 정보</h2><p>{shop.name}</p><p>{shop.address||shop.location}</p><p>사업자등록번호 {shop.businessNumber||"확인 후 표시 예정"}</p></div><div><h2>고객센터 정보</h2><p>{shop.phone?<a href={"tel:"+shop.phone}>{shop.phone}</a>:"문의 번호 확인 후 표시 예정"}</p><p>{shop.hours||"운영 시간 확인 후 표시 예정"}</p></div><div><h2>결제 안내</h2><p>미리보기에서는 주문과 결제를 할 수 없어요.</p></div></div></footer><Notice announcement={shop.announcement}/></>}

