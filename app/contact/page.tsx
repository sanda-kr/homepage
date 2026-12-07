import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import ContactComposer from "@/components/ContactComposer";
import { absoluteUrl, CONTACT_EMAIL } from "@/lib/site";

export const metadata: Metadata = {
  title: "문의",
  description: "SANDA INC 사업 제휴, 상품 공급·유통, 교육·콘텐츠 협업 문의. 공식 이메일 official.sanda.kr@gmail.com",
  alternates: { canonical: absoluteUrl("/contact/") },
  openGraph: { title: "문의 | SANDA INC", description: "다음 가능성을 함께 만듭니다. SANDA INC 공식 문의.", url: absoluteUrl("/contact/"), images: [{ url: absoluteUrl("/opengraph-image/sanda-inc.png"), width: 1200, height: 630, alt: "SANDA INC · 주식회사 산다" }] },
};

export default function ContactPage() {
  return <>
    <SiteHeader />
    <main id="main-content">
      <section className="page-hero"><div className="shell page-hero-inner">
        <nav className="breadcrumb" aria-label="현재 위치"><ol><li><Link href="/">홈</Link></li><li aria-current="page">문의</li></ol></nav>
        <p className="eyebrow">CONNECT WITH SANDA</p><h1 className="page-title">다음 가능성을<br />함께 만듭니다.</h1>
        <p className="page-lead">새로운 아이디어와 좋은 파트너십을 기다립니다.<br />SANDA INC와 함께할 이야기를 들려주세요.</p>
      </div></section>
      <section className="section"><div className="shell">
        <div className="contact-page-grid">
          <div className="contact-page-intro"><p className="eyebrow">BUSINESS INQUIRIES</p><h2>함께 만들고 싶은<br />경험이 있으신가요?</h2><p>사업 제휴, 상품 공급과 유통, 교육·콘텐츠 협업 등 다양한 제안을 보내주세요. 아래 공식 이메일로 문의를 받고 있습니다.</p><div className="contact-address-block"><span>OFFICIAL CONTACT</span><a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></div></div>
          <div><ContactComposer /><div className="contact-help"><h3>개별 서비스 이용에 관한 문의</h3><p>회원 정보, 결제, 서비스 이용에 관한 문의는 <Link href="/#brands">해당 브랜드의 공식 서비스</Link>에서 고객지원 채널을 확인해 주세요.</p></div></div>
        </div>
      </div></section>
    </main>
    <SiteFooter />
  </>;
}
