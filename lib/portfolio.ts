export type PortfolioCategory = "digital" | "commerce" | "lifestyle";

export type PortfolioItem = {
  id: string;
  name: string;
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

export const CONTACT_EMAIL = "official.linkmarry@gmail.com";
// Temporary existing Linkmarry operations mailbox. Replace with the confirmed SANDA corporate contact later.

export const portfolio: PortfolioItem[] = [
  {
    id: "linkmarry",
    name: "Linkmarry",
    eyebrow: "WEDDING EXPERIENCE",
    headline: "소중한 순간을,\n오래 남을 경험으로.",
    description: "모바일 청첩장부터 웨딩 포스터와 감사장까지. 특별한 날을 나답게 전하는 방법.",
    categories: ["digital", "lifestyle"],
    status: "live",
    statusLabel: "운영 중",
    href: "https://www.linkmarry.com/",
    linkLabel: "공식 서비스 방문하기",
    accent: "peach",
  },
  {
    id: "highland",
    name: "HIGHLAND",
    eyebrow: "PRIVATE SOCIAL",
    headline: "연결에도\n기준이 필요하니까.",
    description: "심사 기반의 프리미엄 데이팅과 커뮤니티. 더 깊이 있는 관계를 위한 새로운 선택.",
    categories: ["digital", "lifestyle"],
    status: "building",
    statusLabel: "출시 준비 중",
    href: "https://highland-frontend-yjz7.vercel.app/",
    linkLabel: "개발 웹사이트 · 접근 제한",
    accent: "charcoal",
  },
  {
    id: "mimo",
    name: "MIMO",
    eyebrow: "COUPLE EXPERIENCE",
    headline: "서로를 알아가는\n새로운 방식.",
    description: "함께 또는 각자의 속도로 참여하는 인터랙티브 커플 체험과 결과 리포트.",
    categories: ["digital", "lifestyle"],
    status: "building",
    statusLabel: "개발 중",
    accent: "lavender",
  },
  {
    id: "commerce",
    name: "SANDA Commerce",
    eyebrow: "COMMERCE & CURATION",
    headline: "좋은 제품을\n좋은 방식으로.",
    description: "산지·브랜드·크리에이터를 연결하는 공동구매 및 큐레이션 커머스 플랫폼.",
    categories: ["commerce"],
    status: "building",
    statusLabel: "준비 중",
    href: "https://sanda-mall-preview-1yc50p1w1-highland4.vercel.app/",
    linkLabel: "개발 데모 보기 · 결제 불가",
    accent: "lime",
  },
  {
    id: "education",
    name: "SANDA Education",
    eyebrow: "EDUCATION & CONTENT",
    headline: "배움이 실제\n결과가 되도록.",
    description: "개발 실무와 기술을 더 쉽고 깊이 있게 전달하는 온라인 교육 콘텐츠.",
    categories: ["digital"],
    status: "live",
    statusLabel: "운영 중",
    href: "https://inf.run/4HLHM",
    linkLabel: "인프런 대표 강의 보기",
    accent: "sky",
  },
  {
    id: "stay",
    name: "SANDA Stay",
    eyebrow: "HOSPITALITY",
    headline: "머무는 순간에도\n좋은 경험을.",
    description: "숙박 경험과 운영 자동화를 결합해 편안한 공간과 효율적인 서비스를 만듭니다.",
    categories: ["lifestyle"],
    status: "live",
    statusLabel: "운영 중",
    accent: "sand",
  },
];
