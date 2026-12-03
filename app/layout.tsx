import type { Metadata, Viewport } from "next";
import { absoluteUrl, assetPath, COMPANY_NAME, COMPANY_LEGAL_NAME, CONTACT_EMAIL, SITE_URL } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "SANDA INC | 일상의 중요한 순간을 더 쉽고, 더 특별하게",
    template: "%s | SANDA INC",
  },
  description:
    "SANDA INC(주식회사 산다)는 디지털 플랫폼, 커머스, 교육과 콘텐츠를 통해 더 나은 일상을 만듭니다. 회사소개, 사업영역, 브랜드 및 전자공고를 확인하세요.",
  applicationName: COMPANY_NAME,
  keywords: ["SANDA INC", "주식회사 산다", "산다", "링크메리", "Linkmarry", "HIGHLAND", "MIMO", "SANDA Commerce", "SaaS", "커머스"],
  metadataBase: new URL(SITE_URL + "/"),
  alternates: { canonical: absoluteUrl("/") },
  openGraph: {
    title: "SANDA INC — 일상의 중요한 순간을 더 쉽고, 더 특별하게.",
    description: "디지털 플랫폼, 커머스, 교육과 콘텐츠. 기술과 서비스로 일상의 가능성을 넓히는 주식회사 산다입니다.",
    type: "website",
    locale: "ko_KR",
    siteName: COMPANY_NAME,
    url: absoluteUrl("/"),
    images: [{ url: absoluteUrl("/opengraph-image/sanda-inc.png"), width: 1200, height: 630, alt: "SANDA INC — 일상의 중요한 순간을 더 쉽고, 더 특별하게" }],
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
  icons: { icon: [{ url: assetPath("/favicon.svg"), type: "image/svg+xml" }] },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#08090e",
};

const schema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: COMPANY_NAME,
  legalName: COMPANY_LEGAL_NAME,
  alternateName: "산다",
  url: absoluteUrl("/"),
  email: CONTACT_EMAIL,
  logo: absoluteUrl("/favicon.svg"),
  description: "디지털 플랫폼, 커머스, 교육과 콘텐츠를 통해 더 나은 일상을 만드는 기업",
  contactPoint: {
    "@type": "ContactPoint",
    email: CONTACT_EMAIL,
    contactType: "business inquiries",
    availableLanguage: ["Korean"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ko">
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
        {children}
      </body>
    </html>
  );
}
