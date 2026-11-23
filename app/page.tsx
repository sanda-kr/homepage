"use client";

import { useState } from "react";
import {
  ArrowDown, ArrowRight, ArrowUpRight, BookOpenText, Check, Code2,
  Compass, Heart, House, Layers3, Mail, Menu, Mountain,
  ShoppingBag, Sparkles, Users, WandSparkles, X,
} from "lucide-react";
import { CONTACT_EMAIL, portfolio, type PortfolioCategory, type PortfolioItem } from "@/lib/portfolio";

type Filter = "all" | PortfolioCategory;

const filters: { id: Filter; label: string }[] = [
  { id: "all", label: "전체" },
  { id: "lifestyle", label: "라이프스타일" },
  { id: "digital", label: "디지털 · 교육" },
  { id: "commerce", label: "커머스" },
];

function Brand({ light = false }: { light?: boolean }) {
  return <a className={"brand-word" + (light ? " brand-light" : "")} href="#top" aria-label="SANDA 홈페이지 상단으로">SANDA<span>.</span></a>;
}

function BrandIcon({ id, size = "regular" }: { id: string; size?: "regular" | "large" }) {
  const cn = "brand-icon brand-icon-" + id + (size === "large" ? " brand-icon-large" : "");
  switch (id) {
    case "linkmarry": return <span className={cn}><Heart size={size === "large" ? 27 : 21} fill="currentColor" strokeWidth={1.7} /></span>;
    case "highland": return <span className={cn}><img className="actual-highland-small-mark" src="/showcase/highland-monogram.svg" alt="" /></span>;
    case "mimo": return <span className={cn}><span className="mimo-mark">M</span></span>;
    case "commerce": return <span className={cn}><ShoppingBag size={size === "large" ? 26 : 21} fill="currentColor" strokeWidth={1.7} /></span>;
    case "education": return <span className={cn}><BookOpenText size={size === "large" ? 29 : 22} fill="currentColor" strokeWidth={1.6} /></span>;
    default: return <span className={cn}><House size={size === "large" ? 29 : 23} fill="currentColor" strokeWidth={1.8} /></span>;
  }
}

function ProjectArtwork({ item }: { item: PortfolioItem }) {
  switch (item.id) {
    case "linkmarry":
      return <div className="stage-art actual-linkmarry">
        <span className="actual-label">LINKMARRY · OFFICIAL</span>
        <img className="actual-linkmarry-phone" src="https://www.linkmarry.com/home/section1-phone1.png"
          alt="링크메리 공식 홈페이지에 게시된 실제 모바일 청첩장 화면" loading="lazy"/>
        <span className="actual-bottom-note">링크메리 공식 사이트 이미지</span>
      </div>;
    case "highland":
      return <div className="stage-art actual-highland">
        <img className="actual-highland-photo" src="/showcase/highland-private-lounge.webp"
          alt="HIGHLAND 공식 웹사이트에서 사용하는 프라이빗 라운지 브랜드 이미지" loading="lazy"/>
        <span className="actual-highland-shade" aria-hidden="true"/>
        <img className="actual-highland-symbol" src="/showcase/highland-monogram.svg"
          alt="HIGHLAND 공식 모노그램" loading="lazy"/>
        <strong className="actual-highland-tagline">Not everyone.<br/><em>The right ones.</em></strong>
        <span className="actual-highland-note">HIGHLAND / ACTUAL BRAND ASSETS</span>
      </div>;
    case "mimo":
      return <div className="stage-art actual-unpublished actual-mimo">
        <span className="actual-label">MIMO / EXPERIENCE</span>
        <div className="actual-mimo-wordmark">mimo<span>♥</span></div>
        <p>서로를 알아가는 새로운 경험</p>
        <span className="actual-bottom-note">실제 서비스 화면 공개 준비 중</span>
      </div>;
    case "commerce":
      return <div className="stage-art actual-commerce">
        <div className="actual-commerce-title"><strong>SANDA MALL</strong><span>실제 개발 프리뷰</span></div>
        <div className="actual-commerce-stage">
          <iframe src="https://sanda-mall-preview-1yc50p1w1-highland4.vercel.app/"
            className="actual-commerce-iframe" title="SANDA 몰 개발 프리뷰 · 실제 결제 불가"
            loading="lazy" tabIndex={-1}/>
        </div>
        <span className="actual-commerce-note">실제 SANDA 몰 화면 · 테스트 데이터 / 결제 불가</span>
      </div>;
    case "education":
      return <div className="stage-art actual-unpublished actual-education">
        <span className="actual-label">SANDA EDUCATION / ONLINE COURSES</span>
        <div className="actual-edu-card">
          <strong>Learn.<br/>Build.<br/><em>Repeat.</em></strong>
          <span>SPRING · KOTLIN · BACKEND</span>
        </div>
        <span className="actual-bottom-note">실제 인프런 강의 연결 · 강의 이미지 미확보</span>
      </div>;
    default:
      return <div className="stage-art actual-unpublished actual-stay">
        <span className="actual-label">SANDA / HOSPITALITY</span>
        <div className="actual-stay-title">SANDA<br/><em>STAY</em></div>
        <p>머무는 시간을 더 편안하게</p>
        <span className="actual-bottom-note">실제 숙소 이미지와 예약 링크 연결 준비 중</span>
      </div>;
  }
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState<Filter>("all");
  const [selectedId, setSelectedId] = useState("linkmarry");

  const visibleProjects = portfolio.filter(p => activeFilter === "all" || p.categories.includes(activeFilter));
  const selectedProject = visibleProjects.find(p => p.id === selectedId) ?? visibleProjects[0];
  const liveCount = portfolio.filter(p => p.status === "live").length;
  const buildingCount = portfolio.length - liveCount;
  const emailLink = "mailto:" + CONTACT_EMAIL + "?subject=" + encodeURIComponent("[SANDA] 제휴 및 협업 문의");

  const changeFilter = (value: Filter) => {
    setActiveFilter(value);
    const first = portfolio.find(p => value === "all" || p.categories.includes(value));
    if (first) setSelectedId(first.id);
  };

  return <>
    <div id="top" />
    <header className="header">
      <div className="shell header-inner">
        <Brand light />
        <nav className={"nav-links" + (menuOpen ? " nav-open" : "")} aria-label="주 메뉴">
          <a onClick={() => setMenuOpen(false)} href="#business">사업 소개</a>
          <a onClick={() => setMenuOpen(false)} href="#about">회사 소개</a>
          <a onClick={() => setMenuOpen(false)} href="#approach">우리의 방식</a>
          <a onClick={() => setMenuOpen(false)} href="#contact">문의</a>
        </nav>
        <a className="header-cta" href="#contact">문의하기 <ArrowRight size={16}/></a>
        <button type="button" className="menu-button" aria-label={menuOpen ? "메뉴 닫기" : "메뉴 열기"} aria-expanded={menuOpen} onClick={()=>setMenuOpen(!menuOpen)}>{menuOpen?<X size={23}/>:<Menu size={23}/>}</button>
      </div>
    </header>

    <main>
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-aurora" aria-hidden="true"><div className="aurora-main"/><div className="aurora-shadow"/><div className="aurora-edge"/></div>
        <div className="shell hero-body">
          <div className="hero-copy">
            <p className="hero-kicker">라이프스타일을 더 나은 경험으로</p>
            <h1 id="hero-title">일상의 중요한 순간을<br /><span>더 쉽고, 더 특별하게.</span></h1>
            <p className="hero-description">SANDA는 사람들의 삶에 가까운 문제를 발견하고,<br/>기술과 서비스로 더 나은 일상을 만드는<br className="optional-break"/> 프로덕트 스튜디오입니다.</p>
            <a className="pill-button hero-button" href="#business">우리의 사업 보기 <ArrowRight size={19}/></a>
          </div>
          <a className="hero-scroll" href="#business"><ArrowDown size={17}/> EXPLORE SANDA</a>
        </div>
        <div className="shell brand-line-wrap">
          <div className="hero-brands" aria-label="SANDA 브랜드">
            {portfolio.map(p=><a href={"#business"} key={p.id} onClick={()=>{setActiveFilter("all");setSelectedId(p.id)}} className="hero-brand">
              <BrandIcon id={p.id} size="large"/>
              <strong>{p.name}</strong>
              <span>{p.id==="linkmarry"?"결혼을 더 기억하게":p.id==="highland"?"의미 있는 관계":p.id==="mimo"?"함께하는 새로운 경험":p.id==="commerce"?"좋은 상품의 연결":p.id==="education"?"배움을 더 가까이":"머무는 공간까지"}</span>
            </a>)}
          </div>
        </div>
      </section>

      <section className="business-section light-section" id="business" aria-labelledby="business-title">
        <div className="shell">
          <div className="section-head">
            <div><p className="overline">OUR BUSINESS</p><h2 id="business-title">우리의 사업<span className="mint-period">.</span></h2><p className="section-description">SANDA가 만들고 운영하는 다양한 서비스들을 만나보세요.<br/>일상과 가까운 여러 영역에서, 더 나은 경험을 만들어가고 있습니다.</p></div>
            <span className="section-number">01 / OUR WORK</span>
          </div>

          <div className="filter-tabs" role="group" aria-label="사업 분야 필터">
            {filters.map(f=><button key={f.id} type="button" className={"filter-tab"+(activeFilter===f.id?" is-active":"")} aria-pressed={activeFilter===f.id} onClick={()=>changeFilter(f.id)}>{f.label}</button>)}
          </div>

          <div className="business-layout">
            <div className="business-list" aria-label="사업 선택">
              {visibleProjects.map(p=><button type="button" key={p.id} className={"business-tile"+(selectedProject.id===p.id?" business-tile-selected":"")} aria-pressed={selectedProject.id===p.id} onClick={()=>setSelectedId(p.id)}>
                <BrandIcon id={p.id}/><span className="tile-text"><strong>{p.name}</strong><small>{p.id==="linkmarry"?"결혼을 더 특별하게":p.id==="highland"?"깊이 있는 관계를 위해":p.id==="mimo"?"함께 알아가는 우리":p.id==="commerce"?"산지부터 일상까지":p.id==="education"?"실무를 배우는 경험":"더 편안한 머무름"}</small></span>
                <span className="tile-arrow"><ArrowUpRight size={17}/></span>
              </button>)}
              <div className="business-list-note"><Sparkles size={18}/><span>서로 다른 사업, 하나의 지향점.<br/><strong>더 좋은 일상을 만드는 경험.</strong></span></div>
            </div>

            <article className="featured-project" aria-live="polite">
              <ProjectArtwork item={selectedProject} />
              <div className="featured-copy">
                <div className="featured-top"><span className="project-eyebrow">{selectedProject.eyebrow}</span><span className={"project-status "+(selectedProject.status==="live"?"status-live":"status-building")}><span className="tiny-dot"/>{selectedProject.statusLabel}</span></div>
                <h3>{selectedProject.name}</h3>
                <p className="featured-headline">{selectedProject.headline}</p>
                <p className="featured-description">{selectedProject.description}</p>
                <div className="featured-bottom">
                  {selectedProject.href?<a href={selectedProject.href} target="_blank" rel="noopener noreferrer" className="featured-visit">{selectedProject.linkLabel ?? "서비스 방문하기"} <ArrowUpRight size={17}/></a>:<span className="featured-pending"><Sparkles size={16}/> 실제 서비스 주소 공개 준비 중</span>}
                  <span className="featured-index">{String(portfolio.indexOf(selectedProject)+1).padStart(2,"0")} / 06</span>
                </div>
              </div>
            </article>
          </div>
          <div className="business-footnote">※ 링크메리·하이랜드는 실제 공개/운영 중인 사이트의 브랜드 자산을 사용합니다. SANDA 몰은 결제할 수 없는 개발 프리뷰이며, 다른 서비스의 실화면은 공개 자료가 확보되면 연결합니다.</div>
        </div>
      </section>

      <section className="about-section" id="about" aria-labelledby="about-title">
        <div className="shell about-inner">
          <div className="about-copy"><p className="overline">ABOUT SANDA</p><h2 id="about-title">SANDA는<br/>일상을 더 나은 경험으로 만드는<br/>프로덕트 스튜디오입니다.</h2><p className="about-statement">사람들이 정말 좋아하고 오래 기억할 서비스를 만듭니다.</p><p className="about-text">우리는 사람들의 삶에 가까운 문제를 발견하고, 기술과 서비스로 실질적인 가치를 만들어냅니다. 결혼, 관계, 경험, 커머스, 교육, 숙박까지 — 서로 다른 분야지만 “이 경험을 더 좋게 만들 수 없을까?”라는 하나의 질문에서 시작합니다.</p><a href="#approach" className="inline-link">우리가 일하는 방식 <ArrowUpRight size={18}/></a></div>
          <div className="about-panel">
            <div className="about-art" aria-hidden="true"><div className="about-abstract about-block-a"/><div className="about-abstract about-block-b"/><div className="about-abstract about-block-c"/><span>S<span className="about-symbol">✳</span></span></div>
            <div className="about-stats">
              <div><strong>{portfolio.length}<small>개</small></strong><span>소개하는 사업</span></div>
              <div><strong>{liveCount}<small>개</small></strong><span>운영 중인 사업</span></div>
              <div><strong>{buildingCount}<small>개</small></strong><span>준비·개발 중</span></div>
            </div>
          </div>
        </div>
      </section>

      <section className="approach-section" id="approach" aria-labelledby="approach-title">
        <div className="shell">
          <div className="approach-top"><div><p className="overline">OUR APPROACH</p><h2 id="approach-title">사람의 일상을 깊이 이해하고,<br/>지속 가능한 서비스로 해결합니다.</h2></div><span className="approach-deco">✳</span></div>
          <div className="approach-grid">
            <div className="approach-item"><span className="approach-icon"><Compass size={30}/></span><span className="approach-num">01 — DISCOVER</span><h3>실제 문제에서 출발해요</h3><p>사람들이 일상에서 겪는 불편과 니즈를 직접 찾고, 경험으로 해결합니다.</p></div>
            <div className="approach-item"><span className="approach-icon"><Layers3 size={30}/></span><span className="approach-num">02 — BUILD</span><h3>빠르게 시도하고, 개선해요</h3><p>작게 시작해 빠르게 검증하고, 사용자 피드백으로 더 나은 경험을 만듭니다.</p></div>
            <div className="approach-item"><span className="approach-icon"><Heart size={30}/></span><span className="approach-num">03 — OPERATE</span><h3>오래 사랑받는 서비스를 만들어요</h3><p>단기적인 성과보다, 시간이 지나도 계속 쓰이는 서비스를 지향합니다.</p></div>
          </div>
        </div>
      </section>

      <section className="contact-section" id="contact" aria-labelledby="contact-title">
        <div className="shell contact-inner">
          <div className="contact-orbit orbit-one"/><div className="contact-orbit orbit-two"/>
          <div className="contact-content"><p className="overline">CONTACT</p><h2 id="contact-title">함께 만들어가요<span className="mint-period">.</span></h2><p>사업 제휴, 협업, 새로운 제안까지.<br/>다양한 이야기를 언제든지 환영합니다.</p><a className="contact-button" href={emailLink}><Mail size={19}/> 문의 메일 보내기 <ArrowRight size={20}/></a><span className="contact-address">{CONTACT_EMAIL}</span></div>
        </div>
      </section>
    </main>

    <footer className="footer">
      <div className="shell footer-inner"><div><Brand/><p>더 나은 일상을 위한 제품과 경험.<br/>우리는 계속 만들어갑니다.</p></div><nav aria-label="하단 메뉴"><a href="#business">사업 소개</a><a href="#about">회사 소개</a><a href="#approach">우리의 방식</a><a href="#contact">문의</a></nav></div>
      <div className="shell footer-bottom"><span>© {new Date().getFullYear()} SANDA. All rights reserved.</span><span>BUILDING BETTER EVERYDAYS.</span></div>
    </footer>
  </>;
}
