import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SANDA — 더 나은 일상을 설계하는 스튜디오",
  description:
    "SANDA는 기술과 감각으로 새로운 경험을 만듭니다. Linkmarry, Highland, MIMO, SANDA Commerce, Education, Stay를 만나보세요.",
  applicationName: "SANDA",
  keywords: ["SANDA", "산다", "링크메리", "Linkmarry", "Highland", "MIMO", "프로덕트 스튜디오", "커머스"],
  openGraph: {
    title: "SANDA — Build what's next.",
    description: "더 나은 일상을 만드는 제품과 경험. SANDA의 브랜드와 이야기를 만나보세요.",
    type: "website",
    locale: "ko_KR",
    siteName: "SANDA",
  },
  robots: { index: true, follow: true },
  icons: { icon: "/favicon.svg" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f7f7f3",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
