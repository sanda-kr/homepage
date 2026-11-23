import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SANDA — 일상을 더 나은 경험으로",
  description:
    "SANDA는 기술과 서비스로 더 나은 일상을 만듭니다. Linkmarry, Highland, MIMO, SANDA Commerce, Education, Stay의 이야기를 만나보세요.",
  applicationName: "SANDA",
  keywords: ["SANDA", "산다", "링크메리", "Linkmarry", "Highland", "MIMO", "프로덕트 스튜디오", "커머스"],
  metadataBase: new URL("https://sanda-homepage-tau.vercel.app"),
  alternates: { canonical: "/" },
  openGraph: {
    title: "SANDA — 더 나은 일상과 경험을 만듭니다.",
    description: "결혼, 관계, 라이프스타일, 커머스, 교육, 숙박까지. SANDA의 브랜드와 이야기를 만나보세요.",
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
  themeColor: "#08090e",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
