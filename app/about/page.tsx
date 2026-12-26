import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import ContactBanner from "@/components/ContactBanner";
import {
  absoluteUrl,
  COMPANY_ADDRESS_KO,
  COMPANY_BUSINESS_REG_NO,
  COMPANY_CORP_REG_NO,
  COMPANY_LEGAL_NAME,
  COMPANY_NAME,
  COMPANY_OPENING_DATE_KO,
  COMPANY_REPRESENTATIVE_KO,
  CONTACT_EMAIL,
} from "@/lib/site";

export const metadata: Metadata = {
  title: "회사소개",
  description: "SANDA INC(주식회사 산다)는 디지털 제품과 플랫폼, 커머스, 교육 콘텐츠를 통해 더 나은 일상의 경험을 만듭니다.",
  alternates: { canonical: absoluteUrl("/about/") },
  openGraph: { title: "회사소개 | SANDA INC", description: "좋은 아이디어를, 오래 쓰이는 서비스로.", url: absoluteUrl("/about/"), images: [{ url: absoluteUrl("/opengraph-image/sanda-inc.png"), width: 1200, height: 630, alt: "SANDA INC · 주식회사 산다" }] },
};

export default function AboutPage() {
  return <>
    <SiteHeader />
    <main id="main-content">
      <section className="page-hero"><div className="shell page-hero-inner">
        <nav className="breadcrumb" aria-label="현재 위치"><ol><li><Link href="/">홈</Link></li><li aria-current="page">회사소개</li></ol></nav>
        <p className="eyebrow">ABOUT SANDA INC</p>
        <h1 className="page-title">좋은 아이디어를,<br />오래 쓰이는 서비스로.</h1>
        <p className="page-lead">일상의 필요를 이해하고, 기술과 서비스로 답합니다.<br />SANDA INC는 더 나은 경험을 만드는 회사입니다.</p>
      </div></section>
      <section className="section"><div className="shell statement-grid">
        <div><p className="eyebrow">OUR PURPOSE</p><h2>사람들의 일상 가까이에,<br />산다가 있습니다.</h2></div>
        <div><p>SANDA INC는 사람들의 일상 가까이에 있는 문제에서 출발합니다. 중요한 소식을 전하는 순간, 새로운 관계를 만나는 과정, 좋은 상품을 발견하고 새로운 지식을 배우는 경험을 살핍니다.</p><p>제품의 기획과 개발, 콘텐츠 제작, 서비스 운영을 연결하며 각각의 사업에 맞는 경험을 만들어갑니다. 필요한 기술을 직접 구현하고, 사용자의 경험을 살피며, 오래 쓰일 수 있는 서비스로 발전시킵니다.</p><Link className="text-link" href="/business/">산다의 사업영역 <ArrowUpRight size={19} aria-hidden="true" /></Link></div>
      </div></section>
      <section className="section approach-section" aria-labelledby="values-heading"><div className="shell">
        <div className="section-heading"><div><p className="eyebrow">OUR PRINCIPLES</p><h2 id="values-heading">우리가 지켜가는 기준.</h2></div></div>
        <div className="approach-grid">
          <article><span className="eyebrow">01 · PEOPLE FIRST</span><h3>사용자의 관점</h3><p>기술이나 기능을 앞세우기 전에, 누가 어떤 순간에 이 서비스를 필요로 하는지 묻습니다.</p></article>
          <article><span className="eyebrow">02 · THOUGHTFUL EXECUTION</span><h3>실행의 완성도</h3><p>아이디어를 구체적인 제품으로 옮기고, 작은 접점까지 일관된 경험으로 다듬습니다.</p></article>
          <article><span className="eyebrow">03 · CONTINUOUS IMPROVEMENT</span><h3>지속적인 개선</h3><p>출시 이후의 경험도 살핍니다. 이용자의 반응과 실제 운영에서 배우며 서비스를 개선합니다.</p></article>
        </div>
      </div></section>
      <section className="section company-facts" aria-labelledby="facts-heading"><div className="shell">
        <div className="section-heading"><div><p className="eyebrow">COMPANY INFORMATION</p><h2 id="facts-heading">회사 정보</h2></div></div>
        <dl className="fact-list">
          <div className="fact-row"><dt>회사명</dt><dd>{COMPANY_LEGAL_NAME}<small>{COMPANY_NAME} · 법인사업자</small></dd></div>
          <div className="fact-row"><dt>대표자</dt><dd>{COMPANY_REPRESENTATIVE_KO}</dd></div>
          <div className="fact-row"><dt>사업자등록번호</dt><dd>{COMPANY_BUSINESS_REG_NO}</dd></div>
          <div className="fact-row"><dt>법인등록번호</dt><dd>{COMPANY_CORP_REG_NO}</dd></div>
          <div className="fact-row"><dt>개업연월일</dt><dd>{COMPANY_OPENING_DATE_KO}</dd></div>
          <div className="fact-row"><dt>본점 소재지</dt><dd>{COMPANY_ADDRESS_KO}</dd></div>
          <div className="fact-row"><dt>통신판매업 신고번호</dt><dd>신고 진행 중(확정 후 게시)</dd></div>
          <div className="fact-row"><dt>대표 전화번호</dt><dd>확정 후 게시</dd></div>
          <div className="fact-row"><dt>사업영역</dt><dd>디지털 제품·플랫폼 / 커머스·유통 / 교육·콘텐츠</dd></div>
          <div className="fact-row"><dt>공식 문의</dt><dd><a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></dd></div>
          <div className="fact-row"><dt>전자공고</dt><dd><Link className="text-link" href="/notices/">공고 확인하기 <ArrowUpRight size={18} aria-hidden="true" /></Link></dd></div>
        </dl>
      </div></section>
      <ContactBanner />
    </main>
    <SiteFooter />
  </>;
}
