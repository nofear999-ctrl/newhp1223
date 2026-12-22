export const shop = {
  name: "죽은 척 하는 생선 가게",
  smartStore: "https://smartstore.naver.com/goodfish999",
  location: "부산 동래구 사직시장",
  address: "",
  hours: "",
  phone: "",
  businessNumber: "",
  announcement: null,
};
// 공지 샘플 (실제 날짜와 문구로 바꾼 뒤 사용):
// { id: "shipping-1", title: "배송 안내", body: "확정된 일정을 여기에 적으세요.", startsAt: "2026-12-22T09:00:00+09:00", endsAt: "2026-12-23T00:00:00+09:00" }
export const banners = [
 {label:"오늘의 생선 요리", title:"노릇노릇\n뽈락구이", subtitle:"겉은 바삭하게, 속은 촉촉하게", cta:"뽈락 보기", href:"/products/rockfish"},
 {label:"손질 생선", title:"손질부터\n소금간까지", subtitle:"소금간한 생선을 씻고 말립니다.", cta:"전체 상품 보기", href:"#products"},
 {label:"진공 포장", title:"정성껏 손질해\n깔끔하게 포장", subtitle:"손질한 생선을 진공 포장합니다.", cta:"인기상품 보기", href:"#popular"},
];
export const lowerBanner = { image:"/mackerel-banner-1-v3.png", alt:"고등어 그림과 작업 순서 안내. 직접 선별, 손질, 소금간, 세척, 진공 포장" };
export const shorts = []; // 공급받은 MP4와 제목을 확인 후 {src, title, poster}로 추가
export const products=[
 {id:"mackerel",name:"반건조 고등어",unit:"2마리",price:16000,feature:true,image:"/mackerel-original-background.png",hue:"navy"},
 {id:"rockfish",name:"두절 알래스카 볼락",unit:"3마리",price:15000,feature:true,image:"/rockfish-original-background.png",hue:"sand"},
 {id:"croaker",name:"반건조 민어조기",unit:"28cm · 3마리",price:15000,feature:true,image:"/croaker-original-background.png",hue:"mint"},
 {id:"hairtail",name:"갈치",unit:"2마리",price:null,image:"/hairtail-card.webp",hue:"sand"},
 {id:"tonguefish",name:"서대",unit:"3마리",price:null,image:"/tongue-sole.jpg",hue:"mint"},
 {id:"yellow-croaker",name:"참조기",unit:"10마리",price:null,hue:"navy"},
 {id:"squid",name:"오징어",unit:"",price:null,image:"/squid.png",hue:"navy"},
 {id:"spear-squid",name:"한치",unit:"",price:null,hue:"mint"},
 {id:"pollock",name:"명태포",unit:"",price:null,image:"/dried-pollock-card.webp",hue:"sand"},
 {id:"atka",name:"임연수",unit:"",price:null,image:"/atka-mackerel-card.webp",hue:"mint"},
 {id:"frozen-pollock",name:"동태",unit:"",price:null,image:"/frozen-pollock.jpg",hue:"sand"},
 {id:"shrimp",name:"새우",unit:"",price:null,hue:"navy"},
];
