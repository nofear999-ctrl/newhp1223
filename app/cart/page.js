import Link from "next/link";
import {Cart} from "./cart-client";
export default function CartPage(){return <main className="wrap productPage"><Link className="back" href="/">← 계속 둘러보기</Link><h1>장바구니</h1><p>미리보기 장바구니입니다. 실제 주문·결제는 하지 않습니다.</p><Cart/></main>}
