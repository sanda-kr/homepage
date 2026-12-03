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
    brandIds: ["linkmarry", "highland", "mimo"],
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
    description: "개발 실무를 온라인 교육과 디지털 콘텐츠로 전합니다. AI 활용 등 새로운 주제로 확장하며, 배운 내용을 실제 문제 해결에 연결합니다.",
    focus: ["개발 실무 교육", "AI 활용 콘텐츠", "온라인 강의"],
    brandIds: ["education"],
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
    name: "SANDA Commerce",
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
];
