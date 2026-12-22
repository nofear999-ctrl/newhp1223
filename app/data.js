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
 {label:"부산 사직시장", title:"오늘 저녁엔\n생선 한 상", subtitle:"죽은 척 하는 생선 가게", cta:"인기상품 보기", href:"#popular"},
 {label:"손질 생선", title:"구워 먹기 좋은\n반건조 생선", subtitle:"고등어와 민어조기부터 만나보세요.", cta:"전체 상품 보기", href:"#products"},
 {label:"행사 배너 예시", title:"추석 맞이\n명절 특가전", subtitle:"행사 상품과 일정은 확정 후 안내합니다.", cta:"기획전 시안 보기", href:"/collections/holiday"},
];
export const lowerBanner = { image:"", alt:"" };
export const shorts = []; // 공급받은 MP4와 제목을 확인 후 {src, title, poster}로 추가
export const products=[
 {id:"mackerel",name:"반건조 고등어",unit:"2마리",price:16000,feature:true,hue:"navy"},
 {id:"rockfish",name:"두절 알래스카 볼락",unit:"3마리",price:15000,feature:true,hue:"sand"},
 {id:"croaker",name:"반건조 민어조기",unit:"28cm · 3마리",price:15000,feature:true,hue:"mint"},
 {id:"hairtail",name:"갈치",unit:"2마리",price:null,hue:"sand"},
 {id:"tonguefish",name:"서대",unit:"3마리",price:null,hue:"mint"},
 {id:"yellow-croaker",name:"참조기",unit:"10마리",price:null,hue:"navy"},
 {id:"squid",name:"오징어",unit:"",price:null,hue:"navy"},
 {id:"spear-squid",name:"한치",unit:"",price:null,hue:"mint"},
 {id:"pollock",name:"명태포",unit:"",price:null,hue:"sand"},
 {id:"atka",name:"임연수",unit:"",price:null,hue:"mint"},
 {id:"frozen-pollock",name:"동태",unit:"",price:null,hue:"sand"},
 {id:"shrimp",name:"새우",unit:"",price:null,hue:"navy"},
];
