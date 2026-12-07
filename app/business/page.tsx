import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import ContactBanner from "@/components/ContactBanner";
import BrandGlyph from "@/components/BrandGlyph";
import { businessAreas, portfolio } from "@/lib/portfolio";
import { absoluteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "사업영역",
  description: "디지털 제품·플랫폼, 커머스·유통, 교육·콘텐츠. SANDA INC의 주요 사업과 브랜드를 소개합니다.",
  alternates: { canonical: absoluteUrl("/business/") },
  openGraph: { title: "사업영역 | SANDA INC", description: "다양한 사업, 하나의 지향점. 더 나은 일상을 향합니다.", url: absoluteUrl("/business/"), images: [{ url: absoluteUrl("/opengraph-image/sanda-inc.png"), width: 1200, height: 630, alt: "SANDA INC · 주식회사 산다" }] },
};

export default function BusinessPage() {
  return <>
    <SiteHeader />
    <main id="main-content">
      <section className="page-hero"><div className="shell page-hero-inner">
        <nav className="breadcrumb" aria-label="현재 위치"><ol><li><Link href="/">홈</Link></li><li aria-current="page">사업영역</li></ol></nav>
        <p className="eyebrow">OUR BUSINESS</p>
        <div className="page-heading-row"><h1 className="page-title">다양한 사업,<br />하나의 지향점.</h1><p className="page-lead">디지털 제품과 플랫폼, 커머스와 유통, 교육과 콘텐츠. 각 분야의 전문성을 연결해 더 나은 일상의 경험을 만듭니다.</p></div>
      </div></section>
      <div className="shell">
        {businessAreas.map((area, index) => <section key={area.id} id={area.id} className="business-detail" aria-labelledby={`heading-${area.id}`}>
          <div><span className="business-detail-number">BUSINESS 0{index + 1}</span><p className="eyebrow">{area.english}</p><h2 id={`heading-${area.id}`}>{area.name}</h2></div>
          <div className="business-detail-copy"><p>{area.description}</p><ul className="focus-tags" aria-label="주요 분야">{area.focus.map((focus) => <li key={focus}>{focus}</li>)}</ul>
            <div className="business-brand-links">{area.brandIds.map((id) => portfolio.find((item) => item.id === id)).filter((item) => !!item).map((item) => <Link key={item.id} className="business-brand-link" href={`/projects/${item.id}/`}><BrandGlyph id={item.id} /><span><strong>{item.name}</strong><small>{item.summary}</small></span><ArrowUpRight size={22} aria-hidden="true" /></Link>)}</div>
          </div>
        </section>)}
      </div>
      <section className="adjacent-business"><div className="shell adjacent-inner"><div><p className="eyebrow">NEW POSSIBILITIES</p><h2>일상을 바라보는 또 다른 시선.</h2><p>공간과 머무름의 경험을 살피는 SANDA Stay 프로젝트도 소개합니다.</p></div><Link href="/projects/stay/" className="text-link">SANDA Stay 소개 <ArrowUpRight size={19} aria-hidden="true" /></Link></div></section>
      <ContactBanner />
    </main>
    <SiteFooter />
  </>;
}
