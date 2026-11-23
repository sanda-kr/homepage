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
    case "highland": return <span className={cn}><Mountain size={size === "large" ? 29 : 23} strokeWidth={2.8} /></span>;
    case "mimo": return <span className={cn}><span className="mimo-mark">M</span></span>;
    case "commerce": return <span className={cn}><ShoppingBag size={size === "large" ? 26 : 21} fill="currentColor" strokeWidth={1.7} /></span>;
    case "education": return <span className={cn}><BookOpenText size={size === "large" ? 29 : 22} fill="currentColor" strokeWidth={1.6} /></span>;
    default: return <span className={cn}><House size={size === "large" ? 29 : 23} fill="currentColor" strokeWidth={1.8} /></span>;
  }
}

function ProjectArtwork({ item }: { item: PortfolioItem }) {
  switch (item.id) {
    case "linkmarry":
      return (
        <div className="stage-art stage-wedding" aria-label="모바일 청첩장 서비스 Linkmarry의 스마트폰 UI 예시 일러스트">
          <div className="pink-glow pink-glow-a" /><div className="pink-glow pink-glow-b" />
          <div className="wedding-petal petal-one">✿</div><div className="wedding-petal petal-two">✿</div>
          <div className="mock-phone phone-left">
            <div className="phone-island" />
            <div className="phone-content wedding-content">
              <span className="phone-mini-brand">Linkmarry</span>
              <span className="wedding-kicker">THE WEDDING OF</span>
              <span className="wedding-amp">S <i>&amp;</i> J</span>
              <span className="wedding-date">NOVEMBER · 2026</span>
              <span className="wedding-flower">❀</span>
              <span className="wedding-invitation">The beginning of our forever</span>
              <span className="wedding-bottom-graphic" />
            </div>
          </div>
          <div className="mock-phone phone-right">
            <div className="phone-island" />
            <div className="phone-content phone-calendar">
              <span className="phone-mini-brand">Linkmarry</span><strong>Our Wedding Day</strong>
              <div className="phone-calendar-date">November 2026</div>
              <div className="calendar-grid">
                {["S","M","T","W","T","F","S",...Array.from({length:30},(_,i)=>String(i+1))].map((s,i)=><span key={i} className={s==="21" ? "calendar-selected" : ""}>{s}</span>)}
              </div>
              <span className="calendar-place">With love, always.</span>
              <span className="calendar-rule" />
              <span className="calendar-text">We&apos;re getting married!</span>
            </div>
          </div>
          <span className="art-deco-label">AN INVITATION TO REMEMBER</span>
        </div>
      );
    case "highland":
      return <div className="stage-art stage-highland">
        <span className="visual-corner-label">A PRIVATE SPACE FOR CONNECTION</span>
        <div className="highland-rings"/><div className="highland-rings highland-rings-b"/>
        <div className="highland-bigmark">H<span>.</span></div>
        <div className="highland-wordmark">HIGHLAND</div>
        <div className="highland-bottom-copy">BEYOND ORDINARY CONNECTIONS</div>
      </div>;
    case "mimo":
      return <div className="stage-art stage-mimo">
        <div className="mimo-circle mimo-circle-a"/><div className="mimo-circle mimo-circle-b"/>
        <div className="mimo-icon">♥</div><div className="mimo-title">mi<span>m</span>o</div>
        <div className="mimo-subtitle">A LITTLE CLOSER, EVERY DAY.</div>
      </div>;
    case "commerce":
      return <div className="stage-art stage-commerce">
        <span className="visual-corner-label">GOOD THINGS. GOOD CHOICES.</span>
        <span className="commerce-flower">✳</span>
        <div className="commerce-wordmark">SANDA<br /><em>MARKET</em></div>
        <span className="commerce-tagline">CURATED FOR EVERYDAY LIFE</span>
      </div>;
    case "education":
      return <div className="stage-art stage-education">
        <span className="visual-corner-label">LEARN / BUILD / REPEAT</span>
        <div className="code-window">
          <div className="code-header"><span>● ● ●</span><span>growth.ts</span></div>
          <div><b>const</b> growth = {"{"}</div>
          <div className="indent">curiosity: <em>true</em>,</div>
          <div className="indent">learning: <i>"everyday"</i>,</div>
          <div className="indent">limit: <b>Infinity</b></div>
          <div>{"}"};</div>
          <div className="code-command">→ keep building_</div>
        </div>
      </div>;
    default:
      return <div className="stage-art stage-stay">
        <span className="visual-corner-label">SPACE TO FEEL AT HOME</span>
        <div className="stay-arch"><span className="stay-sun" /><span className="stay-floor" /></div>
        <div className="stay-wordmark">SANDA<br /><em>STAY</em></div>
        <span className="stay-tagline">STAY WELL · LIVE EASY</span>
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
                  {selectedProject.href?<a href={selectedProject.href} target="_blank" rel="noopener noreferrer" className="featured-visit">서비스 방문하기 <ArrowUpRight size={17}/></a>:<span className="featured-pending"><Sparkles size={16}/> 새로운 경험을 준비하고 있어요</span>}
                  <span className="featured-index">{String(portfolio.indexOf(selectedProject)+1).padStart(2,"0")} / 06</span>
                </div>
              </div>
            </article>
          </div>
          <div className="business-footnote">※ 사업별 운영 및 출시 상태는 변경될 수 있습니다.</div>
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
