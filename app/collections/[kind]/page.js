import Link from "next/link";
import {notFound} from "next/navigation";
const names={holiday:"명절 특가전",seasonal:"제철 상품",sale:"특가상품"};
export function generateStaticParams(){return Object.keys(names).map(kind=>({kind}))}
export default async function Collection({params}){const {kind}=await params;if(!Object.hasOwn(names,kind))notFound();return <main className="wrap productPage"><Link href="/">← 첫 화면으로</Link><p className="eyebrow">기획전 미리보기</p><h1>{names[kind]}</h1><section className="shop"><p>이 코너에 올릴 상품은 아직 정하지 않았어요.</p><Link href="/#products">전체 상품 보기 →</Link></section></main>}
