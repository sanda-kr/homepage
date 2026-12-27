/** Shared, confirmed public identity and deployment paths. */
export const COMPANY_NAME = "SANDA INC";
export const COMPANY_LEGAL_NAME = "주식회사 산다";
export const COMPANY_REPRESENTATIVE_KO = "신성옥";
export const COMPANY_REPRESENTATIVE_EN = "Seongok Shin";
export const COMPANY_BUSINESS_REG_NO = "744-81-03974";
export const COMPANY_CORP_REG_NO = "171711-0020580";
export const COMPANY_OPENING_DATE_KO = "2026년 12월 04일";
export const COMPANY_OPENING_DATE_EN = "December 4, 2026";
export const COMPANY_ADDRESS_KO = "경상북도 포항시 북구 장량주택로3번길 6, 3층 301호(양덕동, 쉼하우스)";
export const COMPANY_ADDRESS_EN = "301, 3F, 6 Jangnyangjutaek-ro 3beon-gil, Buk-gu, Pohang-si, Gyeongsangbuk-do, Republic of Korea";
export const CONTACT_EMAIL = "official.sanda.kr@gmail.com";
export const SITE_URL = "https://sanda-kr.github.io/homepage";
/** 고객센터 신고 중계(Vercel sanda-krs-projects/sanda-support). */
export const SUPPORT_ENDPOINT = "https://sanda-support.vercel.app/api/report";
export const BASE_PATH = (process.env.NEXT_PUBLIC_BASE_PATH || "").replace(/\/$/, "");

/** Prefix public assets with the GitHub Pages project directory at build time. */
export function assetPath(path: string): string {
  return `${BASE_PATH}/${path.replace(/^\/+/, "")}`;
}

/** Canonical URLs always resolve to the public corporate website. */
export function absoluteUrl(path = "/"): string {
  return `${SITE_URL}/${path.replace(/^\/+/, "")}`;
}
