import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { absoluteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "SANDA Connect · 보관된 공동구매 프로젝트",
  description: "SANDA Connect 공동구매 사업은 진행하지 않아 소개를 보관했습니다. SANDA의 현재 서비스 목록을 확인하세요.",
  robots: { index: false, follow: true },
  alternates: { canonical: absoluteUrl("/projects/commerce/") },
  openGraph: {
    title: "SANDA Connect · 보관된 공동구매 프로젝트",
    description: "현재 SANDA 서비스 목록에서 제외된 프로젝트입니다.",
    url: absoluteUrl("/projects/commerce/"),
  },
};

export default function ArchivedCommercePage() {
  return <>
    <SiteHeader />
    <main id="main-content">
      <section className="page-hero">
        <div className="shell page-hero-inner">
          <p className="eyebrow">ARCHIVED PROJECT</p>
          <h1 className="page-title">SANDA Connect</h1>
          <p className="page-lead">공동구매 사업 소개를 보관했습니다.</p>
          <p className="section-description">이 사업은 진행하지 않아 현재 서비스 목록에서 제외했습니다.</p>
          <div className="project-hero-actions">
            <Link className="button button-white" href="/#brands">현재 SANDA 서비스 보기</Link>
          </div>
        </div>
      </section>
    </main>
    <SiteFooter />
  </>;
}
