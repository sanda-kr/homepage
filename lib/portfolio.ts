export type PortfolioCategory = "digital" | "commerce" | "education" | "lifestyle";

export type PortfolioItem = {
  id: string;
  name: string;
  shortName: string;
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
    brandIds: ["linkmarry", "highland", "mimo", "damsojeong", "mandeulbom", "routeone"],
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
    summary: "특별한 날을 전하는 웨딩 서비스",
    division: "digital",
    eyebrow: "WEDDING EXPERIENCE",
    headline: "소중한 순간을,\n오래 남을 경험으로.",
    description: "모바일 청첩장부터 웨딩 포스터와 감사장까지, 특별한 날의 소식을 전하는 웨딩 서비스입니다.",
    categories: ["digital"],
    status: "live",
    statusLabel: "서비스 공개",
    href: "https://www.linkmarry.com/",
    linkLabel: "서비스 방문하기",
    accent: "peach",
  },
  {
    id: "highland",
    name: "HIGHLAND",
    shortName: "하이랜드",
    summary: "기준 있는 만남과 깊이 있는 관계",
    division: "digital",
    eyebrow: "PRIVATE SOCIAL",
    headline: "연결에도\n기준이 필요하니까.",
    description: "기준 있는 만남과 깊이 있는 관계를 지향하는 심사형 소셜·매칭 서비스입니다.",
    categories: ["digital"],
    status: "building",
    statusLabel: "출시 준비 중",
    accent: "charcoal",
  },
  {
    id: "mimo",
    name: "MIMO",
    shortName: "미모",
    summary: "서로를 알아가는 인터랙티브 경험",
    division: "digital",
    eyebrow: "COUPLE EXPERIENCE",
    headline: "서로를 알아가는\n새로운 방식.",
    description: "함께 또는 각자의 속도로 참여하며 서로를 알아가는 인터랙티브 관계 경험을 개발합니다.",
    categories: ["digital"],
    status: "building",
    statusLabel: "개발 중",
    accent: "lavender",
  },
  {
    id: "commerce",
    name: "SANDA Connect",
    shortName: "커머스·유통",
    summary: "다양한 상품을 연결하는 온라인 유통",
    division: "commerce",
    eyebrow: "COMMERCE & CURATION",
    headline: "좋은 제품을\n좋은 방식으로.",
    description: "다양한 상품의 큐레이션과 온라인 판매, 공동구매를 연결하는 커머스 사업을 준비합니다.",
    categories: ["commerce"],
    status: "building",
    statusLabel: "준비 중",
    accent: "lime",
  },
  {
    id: "education",
    name: "SANDA Education",
    shortName: "교육·콘텐츠",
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
    accent: "sky",
  },
  {
    id: "stay",
    name: "SANDA Stay",
    shortName: "스테이",
    summary: "공간과 운영 경험을 살피는 라이프스타일 프로젝트",
    division: "lifestyle",
    eyebrow: "SPACE & LIFESTYLE",
    headline: "머무는 순간에도\n좋은 경험을.",
    description: "머무는 공간과 그 뒤의 운영을 함께 살피며, 더 편안한 경험의 가능성을 탐색하는 라이프스타일 프로젝트입니다.",
    categories: ["lifestyle"],
    status: "building",
    statusLabel: "프로젝트 소개",
    accent: "sand",
  },
  {
    "id": "newzip",
    "name": "NEWZIP",
    "shortName": "뉴집",
    "summary": "새로운 상품과 일상을 발견하는 매거진",
    "division": "education",
    "eyebrow": "LIFESTYLE MEDIA",
    "headline": "새로운 발견,\n일상의 작은 즐거움.",
    "description": "편의점·카페·생활·뷰티 신상품을 소개하는 인스타그램 매거진입니다.",
    "status": "live",
    "statusLabel": "콘텐츠 운영 중",
    "accent": "lime",
    "categories": [
      "education"
    ]
  },
  {
    "id": "media",
    "name": "SANDA Media",
    "shortName": "미디어·영상 콘텐츠",
    "summary": "이야기를 영상으로 전하는 미디어",
    "division": "education",
    "eyebrow": "VIDEO & STORYTELLING",
    "headline": "이야기를 발견하고,\n영상으로 전합니다.",
    "description": "유튜브 채널 ‘소피아의 발견’을 중심으로 영상 콘텐츠를 기획하고 제작합니다.",
    "status": "live",
    "statusLabel": "채널 운영 중",
    "accent": "sky",
    "categories": [
      "education"
    ]
  },
  {
    "id": "damsojeong",
    "name": "담소정",
    "shortName": "AI 캐릭터 대화",
    "summary": "취향과 이야기를 나누는 AI 캐릭터",
    "division": "digital",
    "eyebrow": "AI CHARACTER EXPERIENCE",
    "headline": "이야기하고 싶은 순간,\n담소정에서.",
    "description": "한국어 AI 캐릭터와 취미와 일상을 이야기하며 다양한 가상의 대화 상황을 경험하는 서비스입니다.",
    "status": "building",
    "statusLabel": "무료 체험 공개 · 유료 준비 중",
    "href": "https://damsojeong.vercel.app",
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
    "summary": "사진과 이야기로 만드는 나만의 영상",
    "division": "digital",
    "eyebrow": "AI CREATIVE STUDIO",
    "headline": "사진 한 장에서,\n새로운 이야기가 피어납니다.",
    "description": "사진과 한국어 자막으로 짧은 영상을 만들고 공유하는 작업실입니다. AI 영상 제작 기능은 준비 중입니다.",
    "status": "building",
    "statusLabel": "무료 영상 체험 공개 · 유료 준비 중",
    "href": "https://mandeulbom.vercel.app",
    "linkLabel": "무료 영상 체험",
    "accent": "peach",
    "categories": [
      "digital"
    ]
  },
  {
    "id": "routeone",
    "name": "RouteOne",
    "shortName": "AI API 게이트웨이",
    "summary": "하나의 API로 연결하는 AI 개발 환경",
    "division": "digital",
    "eyebrow": "AI INFRASTRUCTURE",
    "headline": "One API.\nEvery Model.",
    "description": "개인 개발자와 팀을 위한 AI API 게이트웨이입니다. 모델 연결과 사용량·예산·팀 권한을 하나의 개발 환경에서 관리하는 제품을 개발 중입니다.",
    "status": "building",
    "statusLabel": "개발·데모 단계",
    "accent": "charcoal",
    "categories": [
      "digital"
    ]
  },
];
