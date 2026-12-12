export type PortfolioCategory = "digital" | "commerce" | "education" | "lifestyle";

export type PortfolioItem = {
  id: string;
  name: string;
  shortName: string;
  seoTitle: string;
  summary: string;
  division: PortfolioCategory;
  eyebrow: string;
  headline: string;
  description: string;
  categories: PortfolioCategory[];
  status: "live" | "building";
  statusLabel: string;
  href?: string;
  linkLabel?: string;
  relatedAction?: { label: string; href: string };
  accent: string;
};

export { CONTACT_EMAIL } from "@/lib/site";

export type BusinessArea = {
  id: Exclude<PortfolioCategory, "lifestyle">;
  name: string;
  english: string;
  description: string;
  focus: string[];
  brandIds: string[];
};

export const businessAreas: BusinessArea[] = [
  {
    id: "digital",
    name: "디지털 제품·플랫폼",
    english: "TECHNOLOGY & PLATFORMS",
    description: "웹·모바일 제품과 AI 서비스, 온라인 플랫폼을 기획하고 개발합니다. 사람들의 필요를 기술로 구현하고, 사용 경험을 개선합니다.",
    focus: ["소프트웨어·SaaS", "AI 서비스", "온라인 플랫폼"],
    brandIds: ["linkmarry", "highland", "mimo", "damsojeong", "mandeulbom", "routeone", "zipnote", "folvilo"],
  },
  {
    id: "commerce",
    name: "커머스·유통",
    english: "COMMERCE & DISTRIBUTION",
    description: "다양한 상품을 소개하고 연결하는 온라인 유통사업을 준비합니다. 상품 큐레이션과 자체 판매 채널, 공동구매를 통해 구매 경험을 넓혀갑니다.",
    focus: ["상품 큐레이션", "온라인 유통", "공동구매"],
    brandIds: ["commerce"],
  },
  {
    id: "education",
    name: "교육·콘텐츠",
    english: "EDUCATION & CONTENT",
    description: "온라인 교육, 신상품 매거진, 영상 콘텐츠를 통해 지식과 새로운 이야기를 전합니다.",
    focus: ["개발 실무 교육", "디지털 매거진", "영상 콘텐츠"],
    brandIds: ["education", "newzip", "media"],
  },
];

export const portfolio: PortfolioItem[] = [
  {
    id: "linkmarry",
    name: "Linkmarry",
    shortName: "링크메리",
    seoTitle: "링크메리 · 모바일 청첩장 만들기와 웨딩 감사장",
    summary: "모바일 청첩장·웨딩 포스터·감사장",
    division: "digital",
    eyebrow: "WEDDING EXPERIENCE",
    headline: "소중한 순간을,\n오래 남을 경험으로.",
    description: "모바일 청첩장부터 웨딩 포스터와 감사장까지, 특별한 날의 소식을 전하는 웨딩 서비스입니다.",
    categories: ["digital"],
    status: "live",
    statusLabel: "서비스 공개",
    href: "https://www.linkmarry.com/",
    linkLabel: "모바일 청첩장 보러 가기",
    relatedAction: { label: "결혼 감사장 만들기", href: "https://www.linkmarry.com/appreciation" },
    accent: "peach",
  },
  {
    id: "highland",
    name: "HIGHLAND",
    shortName: "하이랜드",
    seoTitle: "하이랜드 · 심사형 프리미엄 소개팅과 소셜 클럽",
    summary: "기준 있는 만남과 깊이 있는 관계",
    division: "digital",
    eyebrow: "PRIVATE SOCIAL",
    headline: "연결에도\n기준이 필요하니까.",
    description: "기준 있는 만남과 깊이 있는 관계를 지향하는 심사형 소셜·매칭 서비스입니다.",
    categories: ["digital"],
    status: "building",
    statusLabel: "출시 준비 중",
    href: "https://highland-frontend-yjz7.vercel.app/guide/premium-dating",
    linkLabel: "프리미엄 소개팅 가이드",
    accent: "charcoal",
  },
  {
    id: "mimo",
    name: "MIMO",
    shortName: "미모",
    seoTitle: "미모 MIMO · 커플 질문과 온라인 대화 체험",
    summary: "커플·부부를 위한 질문과 대화 체험",
    division: "digital",
    eyebrow: "COUPLE EXPERIENCE",
    headline: "서로를 알아가는\n새로운 방식.",
    description: "커플과 부부가 질문과 선택으로 서로를 알아가는 온라인 대화 체험입니다. 무료 대화 카드를 읽고, 각자의 휴대폰으로 답한 이야기를 함께 살펴보세요.",
    categories: ["digital"],
    status: "building",
    statusLabel: "무료 대화 카드·체험 안내 공개",
    href: "https://mino-frontend-psi.vercel.app/",
    linkLabel: "커플 대화 체험 살펴보기",
    accent: "lavender",
  },
  {
    id: "commerce",
    name: "SANDA Connect",
    shortName: "커머스·유통",
    seoTitle: "SANDA Connect · 상품 큐레이션과 공동구매",
    summary: "다양한 상품을 연결하는 온라인 유통",
    division: "commerce",
    eyebrow: "COMMERCE & CURATION",
    headline: "좋은 제품을\n좋은 방식으로.",
    description: "다양한 상품의 큐레이션과 온라인 판매, 공동구매를 연결하는 커머스 사업을 준비합니다.",
    categories: ["commerce"],
    status: "building",
    statusLabel: "공급 제안 안내 공개",
    href: "https://sanda-commerce-guide.celestialmorel8.chatgpt.site/supplier-proposal/",
    linkLabel: "공급 제안서 작성하기",
    accent: "lime",
  },
  {
    id: "education",
    name: "SANDA Education",
    shortName: "교육·콘텐츠",
    seoTitle: "SANDA Education · Java·Kotlin·Spring 개발 강의",
    summary: "배움을 실제 결과로 잇는 교육 콘텐츠",
    division: "education",
    eyebrow: "EDUCATION & CONTENT",
    headline: "배움이 실제\n결과가 되도록.",
    description: "개발 실무를 이해하고 배운 내용을 직접 적용하도록 돕는 온라인 교육 콘텐츠입니다.",
    categories: ["education"],
    status: "live",
    statusLabel: "콘텐츠 공개",
    href: "https://inf.run/4HLHM",
    linkLabel: "강의 살펴보기",
    relatedAction: { label: "클래스101 에어비앤비 운영 강의 보기", href: "https://class101.net/ko/products/6b1178c14ab8e66ccee571ef" },
    accent: "sky",
  },
  {
    id: "stay",
    name: "SANDA Stay",
    shortName: "스테이",
    seoTitle: "SANDA Stay · 공간과 숙소 운영 경험",
    summary: "공간과 운영 경험을 살피는 라이프스타일 프로젝트",
    division: "lifestyle",
    eyebrow: "SPACE & LIFESTYLE",
    headline: "머무는 순간에도\n좋은 경험을.",
    description: "머무는 공간과 그 뒤의 운영을 함께 살피며, 더 편안한 경험의 가능성을 탐색하는 라이프스타일 프로젝트입니다.",
    categories: ["lifestyle"],
    status: "building",
    statusLabel: "프로젝트 소개",
    relatedAction: { label: "에어비앤비에서 망원 산다 숙소 보기", href: "https://www.airbnb.co.kr/rooms/1726745790581491415" },
    accent: "sand",
  },
  {
    "id": "newzip",
    "name": "NEWZIP",
    "shortName": "뉴집",
    "seoTitle": "뉴집 NEWZIP · 편의점·카페·생활 신상품 매거진",
    "summary": "새로운 상품과 일상을 발견하는 매거진",
    "division": "education",
    "eyebrow": "LIFESTYLE MEDIA",
    "headline": "새로운 발견,\n일상의 작은 즐거움.",
    "description": "편의점·카페·생활·뷰티 신상품을 소개하는 인스타그램 매거진입니다.",
    "status": "live",
    "statusLabel": "콘텐츠 운영 중",
    "href": "https://newzip-media.web.app/partnership/",
    "linkLabel": "제작 샘플 보고 견적 문의하기",
    "accent": "lime",
    "categories": [
      "education"
    ]
  },
  {
    "id": "media",
    "name": "SANDA Media",
    "shortName": "미디어·영상 콘텐츠",
    "seoTitle": "SANDA Media · SANDA 사건기록실과 영상 콘텐츠",
    "summary": "이야기를 영상으로 전하는 미디어",
    "division": "education",
    "eyebrow": "VIDEO & STORYTELLING",
    "headline": "이야기를 발견하고,\n영상으로 전합니다.",
    "description": "유튜브 채널 ‘SANDA 사건기록실’을 중심으로 영상 콘텐츠를 기획하고 제작합니다.",
    "status": "live",
    "statusLabel": "채널 운영 중",
    "href": "https://www.youtube.com/@SANDACaseFiles",
    "linkLabel": "유튜브에서 영상 보기",
    "accent": "sky",
    "categories": [
      "education"
    ]
  },
  {
    "id": "damsojeong",
    "name": "담소정",
    "shortName": "AI 대화·사주 풀이",
    "seoTitle": "담소정 · 한국어 AI 캐릭터 대화와 무료 만세력",
    "summary": "AI 친구 대화와 사주 풀이",
    "division": "digital",
    "eyebrow": "AI CHARACTER EXPERIENCE",
    "headline": "이야기하고 싶은 순간,\n담소정에서.",
    "description": "한국어 AI 캐릭터와 일상과 추억을 나누는 서비스입니다. 큰 글씨로 대화하고 무료 만세력과 사주 리포트 견본도 살펴볼 수 있습니다.",
    "status": "building",
    "statusLabel": "무료 체험 공개 · 유료 준비 중",
    "href": "https://damsojeong.vercel.app/",
    "linkLabel": "무료 체험 살펴보기",
    "accent": "lavender",
    "categories": [
      "digital"
    ]
  },
  {
    "id": "mandeulbom",
    "name": "만들봄",
    "shortName": "AI 영상 작업실",
    "seoTitle": "만들봄 · 사진에 자막을 넣어 짧은 영상 만들기",
    "summary": "사진과 이야기로 만드는 나만의 영상",
    "division": "digital",
    "eyebrow": "AI CREATIVE STUDIO",
    "headline": "사진 한 장에서,\n새로운 이야기가 피어납니다.",
    "description": "사진과 한국어 자막으로 짧은 영상을 만들고 공유하는 작업실입니다. AI 영상 제작 기능은 준비 중입니다.",
    "status": "building",
    "statusLabel": "무료 영상 체험 공개 · 유료 준비 중",
    "href": "https://mandeulbom.vercel.app/",
    "linkLabel": "무료 영상 체험",
    "accent": "peach",
    "categories": [
      "digital"
    ]
  },
  {
    "id": "routeone",
    "name": "RouteOne",
    "shortName": "개인정보 마스킹 SDK",
    "seoTitle": "RouteOne · 한국어 개인정보 마스킹 SDK",
    "summary": "AI에 보내기 전 상담 기록의 개인정보 마스킹",
    "division": "digital",
    "eyebrow": "PRIVACY FOR AI",
    "headline": "AI에 보내기 전,\n개인정보를 가립니다.",
    "description": "한국어 상담 기록의 이름과 연락처, 사내 식별자를 가리는 개인정보 마스킹 SDK입니다. 브라우저에서 결과를 체험하고 회사 업무 양식에 맞는 적용 범위를 검토할 수 있습니다.",
    "status": "building",
    "statusLabel": "체험·기업 도입 안내 공개",
    "href": "https://routeone-theta.vercel.app/",
    "linkLabel": "개인정보 마스킹 체험",
    "accent": "charcoal",
    "categories": [
      "digital"
    ]
  },
  {
    id: "zipnote",
    name: "집노트",
    shortName: "부동산 리서치",
    seoTitle: "집노트 · 아파트 실거래가 비교와 청약 캘린더",
    summary: "관심 단지 비교·청약 캘린더·주택시장 리포트",
    division: "digital",
    eyebrow: "HOUSING RESEARCH",
    headline: "내 예산으로,\n집값을 비교합니다.",
    description: "관심 아파트의 실거래와 필요한 자금을 비교하는 부동산 리서치 서비스입니다. 청약 캘린더, 지역 시세, 주간 주택시장 리포트를 함께 확인하세요.",
    categories: ["digital"],
    status: "building",
    statusLabel: "공개 리포트·단지 분석 체험",
    href: "https://zipnote-alpha.vercel.app/",
    linkLabel: "집노트에서 집값 비교하기",
    accent: "sky",
  },
  {
    id: "folvilo",
    name: "Folvilo",
    shortName: "무료 파일 작업실",
    seoTitle: "Folvilo · 무료 PDF·이미지·문서 파일 도구",
    summary: "PDF·이미지·문서를 다루는 무료 웹 도구",
    division: "digital",
    eyebrow: "FILE WORKSPACE",
    headline: "매일의 파일 작업을,\n브라우저에서 간편하게.",
    description: "PDF·이미지·문서를 열고 변환·정리하는 무료 파일 도구입니다. 필요한 도구와 지원 형식을 확인하고 브라우저에서 작업한 결과를 내려받으세요.",
    categories: ["digital"],
    status: "live",
    statusLabel: "무료 파일 도구 공개",
    href: "https://folvilo.vercel.app/",
    linkLabel: "무료 파일 도구 사용하기",
    accent: "sky",
  },
];

