import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight, Layers3, ScanLine, Sparkles } from "lucide-react";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import BrandGlyph from "@/components/BrandGlyph";
import PortfolioExplorer from "@/components/PortfolioExplorer";
import ContactBanner from "@/components/ContactBanner";
import ServiceDirectory from "@/components/ServiceDirectory";
import { businessAreas, portfolio } from "@/lib/portfolio";
import { absoluteUrl } from "@/lib/site";
import { landings, TOOLS_HUB } from "@/lib/app-landing";

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": absoluteUrl("/#website"),
  url: absoluteUrl("/"),
  name: "SANDA INC",
  alternateName: "산다",
  inLanguage: "ko-KR",
  publisher: { "@id": absoluteUrl("/#organization") },
};

export default function Home() {
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema).replace(/</g, "\\u003c") }} />
    <SiteHeader />
    <main id="main-content">
      <section className="hero" aria-labelledby="hero-heading">
        <div className="hero-aurora" aria-hidden="true"><div className="aurora-main" /><div className="aurora-shadow" /><div className="aurora-edge" /></div>
        <div className="shell hero-body">
          <div className="hero-copy">
            <p className="hero-eyebrow"><span /> SANDA INC <i /> 주식회사 산다</p>
            <h1 id="hero-heading">일상의 중요한 순간을<br /><span>더 쉽고, 더 특별하게.</span></h1>
            <p className="hero-description">소프트웨어와 AI, 커머스·콘텐츠를 연결해<br />일상에 필요한 제품과 서비스를 만듭니다.</p>
            <div className="hero-actions">
              <Link className="button button-white" href="/business/">사업영역 살펴보기 <ArrowRight size={20} aria-hidden="true" /></Link>
              <Link className="hero-about-link" href="/about/">회사소개 <ArrowUpRight size={19} aria-hidden="true" /></Link>
            </div>
          </div>
          <span className="hero-watermark" aria-hidden="true">SANDA INC</span>
          <a className="hero-scroll" href="#business"><ArrowDown size={16} aria-hidden="true" /> EXPLORE SANDA</a>
        </div>
        <div className="shell hero-brand-strip" aria-label="SANDA 브랜드">
          {portfolio.map((item) => <Link className="hero-brand" href={`/projects/${item.id}/`} key={item.id}>
            <BrandGlyph id={item.id} /><span><strong>{item.name}</strong><small>{item.shortName}</small></span>
          </Link>)}
        </div>
      </section>
      <section id="business" className="section business-overview" aria-labelledby="business-heading">
        <div className="shell">
          <div className="section-heading">
            <div><p className="eyebrow">OUR BUSINESS</p><h2 id="business-heading">다양한 사업,<br />하나의 지향점.</h2></div>
            <div className="section-heading-aside"><p className="section-description">기술로 만들고, 연결로 넓히고, 콘텐츠로 전합니다.<br />서로 다른 사업이 더 나은 일상을 향합니다.</p><Link className="text-link" href="/business/">사업영역 전체 보기 <ArrowUpRight size={19} aria-hidden="true" /></Link></div>
          </div>
          <div className="business-area-grid">
            {businessAreas.map((area, index) => <Link key={area.id} className="business-area" href={`/business/#${area.id}`}>
              <div className="business-area-top"><span className="index-number">0{index + 1}</span>{index === 0 ? <Layers3 size={29} strokeWidth={1.3} aria-hidden="true" /> : index === 1 ? <ScanLine size={29} strokeWidth={1.3} aria-hidden="true" /> : <Sparkles size={29} strokeWidth={1.3} aria-hidden="true" />}</div>
              <p className="eyebrow">{area.english}</p><h3>{area.name}</h3><p>{area.description}</p>
              <div className="business-area-bottom"><span>{area.focus.slice(0, 2).join(" · ")}</span><ArrowUpRight size={23} aria-hidden="true" /></div>
            </Link>)}
          </div>
        </div>
      </section>
      <section id="brands" className="section brands-section" aria-labelledby="brands-heading">
        <div className="shell">
          <div className="section-heading"><div><p className="eyebrow">OUR BRANDS</p><h2 id="brands-heading">생각을 서비스로,<br />서비스를 일상으로.</h2></div><p className="section-description">각자의 분야에서 새로운 경험을 만들어가는<br />SANDA INC의 브랜드와 프로젝트를 소개합니다.</p></div>
          <PortfolioExplorer />
          <ServiceDirectory />
          <Link className="text-link" href="/apps/" style={{ marginTop: 28 }}>산다 모바일 앱 둘러보기 <ArrowUpRight size={19} aria-hidden="true" /></Link>
        </div>
      </section>
      <section id="apps" className="section apps-hub-section" aria-labelledby="apps-hub-heading">
        <div className="shell">
          <div className="section-heading"><div><p className="eyebrow">SANDA APPS · {landings.length}</p><h2 id="apps-hub-heading">계정 없이 쓰는,<br />기기 안의 유틸리티 앱.</h2></div>
            <div className="section-heading-aside"><p className="section-description">단식·복약·튜너부터 가계부·주기 기록·성경 묵상까지.<br />기록은 기기에 두고, 광고는 한 번 구매로 없앨 수 있게 만듭니다.</p></div></div>
          <ul className="apps-hub-list" aria-label="산다 앱">
            {landings.map(app => <li key={app.slug}><Link href={"/apps/" + app.slug + "/"}><strong>{app.name[0]}</strong><span>{app.category[0]}</span></Link></li>)}
          </ul>
          <div className="apps-hub-links">
            <Link className="text-link" href="/apps/">앱 18종 한국어 안내 <ArrowUpRight size={19} aria-hidden="true" /></Link>
            <Link className="text-link" href="/en/apps/" hrefLang="en" lang="en">Apps in English <ArrowUpRight size={19} aria-hidden="true" /></Link>
            <Link className="text-link" href="/ja/apps/" hrefLang="ja" lang="ja">日本語でアプリを見る <ArrowUpRight size={19} aria-hidden="true" /></Link>
            <a className="text-link" href={TOOLS_HUB + "ko/"} rel="noopener">무료 웹 도구 모음 <ArrowUpRight size={19} aria-hidden="true" /></a>
          </div>
        </div>
      </section>
      <section className="section company-section" aria-labelledby="company-heading">
        <div className="shell company-split">
          <div className="company-visual" aria-hidden="true"><div className="company-orbit orbit-a" /><div className="company-orbit orbit-b" /><div className="company-orbit orbit-c" /><span>SANDA<small>BUILDING BETTER EVERYDAYS.</small></span></div>
          <div className="company-copy"><p className="eyebrow">ABOUT SANDA INC</p><h2 id="company-heading">좋은 아이디어를,<br />오래 쓰이는 서비스로.</h2><p className="section-description">SANDA INC는 사람들의 일상 가까이에 있는 문제에서 출발합니다. 제품의 기획과 개발, 콘텐츠 제작, 서비스 운영을 연결하며 각각의 사업에 맞는 경험을 만들어갑니다.</p><Link className="text-link" href="/about/">SANDA INC 알아보기 <ArrowUpRight size={19} aria-hidden="true" /></Link></div>
        </div>
      </section>
      <section className="section approach-section" aria-labelledby="approach-heading"><div className="shell">
        <div className="section-heading"><div><p className="eyebrow">HOW WE WORK</p><h2 id="approach-heading">필요에서 시작해,<br />경험으로 완성합니다.</h2></div><span className="approach-star" aria-hidden="true">✳</span></div>
        <div className="approach-grid">
          <article><span className="eyebrow">01 · UNDERSTAND</span><h3>필요에서 시작합니다.</h3><p>사람들이 마주하는 불편을 살피고, 실제로 도움이 되는 해결책을 찾습니다.</p></article>
          <article><span className="eyebrow">02 · BUILD</span><h3>직접 만들며 검증합니다.</h3><p>기획과 기술을 연결해 아이디어를 제품으로 구현하고, 사용자의 경험으로 확인합니다.</p></article>
          <article><span className="eyebrow">03 · IMPROVE</span><h3>운영하며 완성합니다.</h3><p>작은 피드백을 다음 개선으로 이어가며, 오래 쓰일 수 있는 서비스를 만들어갑니다.</p></article>
        </div>
      </div></section>
      <section className="notice-preview" aria-labelledby="notice-heading"><div className="shell notice-preview-inner">
        <div><p className="eyebrow">CORPORATE NOTICES</p><h2 id="notice-heading">전자공고</h2></div><p>주식회사 산다의 공고를 확인하실 수 있습니다.</p>
        <Link className="text-link" href="/notices/">공고 확인하기 <ArrowRight size={19} aria-hidden="true" /></Link>
      </div></section>
      <ContactBanner />
    </main>
    <SiteFooter />
  </>;
}
