/** Shared, confirmed public identity and deployment paths. */
export const COMPANY_NAME = "SANDA INC";
export const COMPANY_LEGAL_NAME = "주식회사 산다";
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
