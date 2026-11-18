"use client";

import { useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Check,
  Code2,
  Compass,
  Heart,
  Layers3,
  Mail,
  Menu,
  MoveUpRight,
  Sparkles,
  X,
} from "lucide-react";
import { CONTACT_EMAIL, portfolio, type PortfolioCategory, type PortfolioItem } from "@/lib/portfolio";

type Filter = "all" | PortfolioCategory;

const filters: { value: Filter; label: string }[] = [
  { value: "all", label: "전체" },
  { value: "digital", label: "디지털 & 교육" },
  { value: "commerce", label: "커머스" },
  { value: "lifestyle", label: "라이프스타일" },
];

function Logo({ inverted = false }: { inverted?: boolean }) {
  return (
    <a href="#top" className={"brand" + (inverted ? " brand-light" : "")} aria-label="SANDA 홈으로">
      <span className="brand-symbol" aria-hidden="true"><i /><i /></span>
      <span>SANDA<span className="brand-period">.</span></span>
    </a>
  );
}

function ProjectVisual({ item }: { item: PortfolioItem }) {
  switch (item.id) {
    case "linkmarry":
      return (
        <div className="project-art art-wedding" aria-hidden="true">
          <div className="art-topline">THE ART OF INVITATION <span>✳</span></div>
          <div className="wedding-card">
            <span className="wedding-kicker">Together, always</span>
            <span className="wedding-ornament">✶</span>
            <strong>Our story<br />begins here.</strong>
            <span className="wedding-date">INVITATION · 2026</span>
          </div>
          <div className="art-bottomline">LINKMARRY / MADE FOR YOUR MOMENT</div>
        </div>
      );
    case "highland":
      return (
        <div className="project-art art-highland" aria-hidden="true">
          <div className="highland-frame">
            <span className="highland-small">THE PRIVATE CONNECTION</span>
            <strong>H<span className="highland-star">✳</span></strong>
            <span className="highland-title">HIGHLAND</span>
            <span className="highland-sub">BEYOND ORDINARY CONNECTIONS</span>
          </div>
          <div className="highland-circle highland-circle-a" />
          <div className="highland-circle highland-circle-b" />
        </div>
      );
    case "mimo":
      return (
        <div className="project-art art-mimo" aria-hidden="true">
          <div className="mimo-orbit orbit-one" />
          <div className="mimo-orbit orbit-two" />
          <div className="mimo-heart">♥</div>
          <div className="mimo-type">mi<span>m</span>o</div>
          <span className="mimo-caption">A LITTLE CLOSER, EVERY DAY.</span>
        </div>
      );
    case "commerce":
      return (
        <div className="project-art art-commerce" aria-hidden="true">
          <span className="commerce-top">GOOD THINGS. GOOD CHOICES.</span>
          <span className="commerce-fruit">✳</span>
          <div className="commerce-lockup">SANDA<br /><em>MARKET</em></div>
          <span className="commerce-bottom">CURATED FOR EVERYDAY LIFE</span>
        </div>
      );
    case "education":
      return (
        <div className="project-art art-education" aria-hidden="true">
          <div className="education-code">
            <div className="code-top"><span className="code-dots">● ● ●</span> learn.ts</div>
            <div><span className="code-purple">const</span> growth = <span className="code-teal">{"{"}</span></div>
            <div className="indented">curiosity: <span className="code-yellow">true</span>,</div>
            <div className="indented">practice: <span className="code-yellow">"everyday"</span>,</div>
            <div className="indented">limit: <span className="code-purple">Infinity</span></div>
            <div><span className="code-teal">{"}"}</span>;</div>
            <div className="code-output">→ keep building_</div>
          </div>
          <span className="education-sidenote">LEARN / BUILD / REPEAT</span>
        </div>
      );
    default:
      return (
        <div className="project-art art-stay" aria-hidden="true">
          <span className="stay-caption-top">SPACE TO FEEL AT HOME</span>
          <div className="stay-arch"><div className="stay-sun" /><div className="stay-sill" /></div>
          <div className="stay-title">SANDA<br /><em>STAY</em></div>
          <span className="stay-caption-bottom">STAY WELL · LIVE EASY</span>
        </div>
      );
  }
}

function ProjectCard({ item, index }: { item: PortfolioItem; index: number }) {
  return (
    <article className={"project-card project-" + item.accent}>
      <div className="project-visual-wrap"><ProjectVisual item={item} /></div>
      <div className="project-info">
        <div className="project-overline">
          <span>{String(index + 1).padStart(2, "0")} / {item.eyebrow}</span>
          <span className={"status " + (item.status === "live" ? "status-live" : "status-building")}>
            <span className="status-dot" />{item.statusLabel}
          </span>
        </div>
        <div className="project-title-row">
          <h3>{item.name}</h3>
          {item.href ? (
            <a className="project-go" href={item.href} target="_blank" rel="noopener noreferrer" aria-label={item.name + " 서비스 방문"}>
              <ArrowUpRight size={24} strokeWidth={1.6} />
            </a>
          ) : (
            <span className="project-go project-go-disabled" aria-label="서비스 링크 준비 중"><ArrowUpRight size={24} strokeWidth={1.6} /></span>
          )}
        </div>
        <p className="project-headline">{item.headline}</p>
        <p className="project-description">{item.description}</p>
        {item.href ? (
          <a href={item.href} target="_blank" rel="noopener noreferrer" className="project-link">서비스 방문하기 <ArrowUpRight size={15} /></a>
        ) : <span className="project-link project-link-muted">곧 만나보실 수 있어요 <ArrowRight size={15} /></span>}
      </div>
    </article>
  );
}

export default function Home() {
  const [activeFilter, setActiveFilter] = useState<Filter>("all");
  const [menuOpen, setMenuOpen] = useState(false);
  const visibleProjects = portfolio.filter((p) => activeFilter === "all" || p.categories.includes(activeFilter));
  const closeMenu = () => setMenuOpen(false);
  const contactHref = "mailto:" + CONTACT_EMAIL + "?subject=" + encodeURIComponent("[SANDA] 사업 제휴 및 협업 문의");

  return (
    <>
      <div id="top" />
      <header className="site-header">
        <div className="header-inner container">
          <Logo />
          <nav className={"navigation" + (menuOpen ? " navigation-open" : "")} aria-label="주 메뉴">
            <a href="#work" onClick={closeMenu}>Our Work</a>
            <a href="#approach" onClick={closeMenu}>What We Do</a>
            <a href="#about" onClick={closeMenu}>About</a>
            <a className="mobile-nav-contact" href="#contact" onClick={closeMenu}>Contact <ArrowUpRight size={16} /></a>
          </nav>
          <a className="header-contact" href="#contact">Let&apos;s talk <ArrowUpRight size={17} /></a>
          <button type="button" className="menu-toggle" aria-label={menuOpen ? "메뉴 닫기" : "메뉴 열기"} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </header>

      <main>
        <section className="hero" aria-labelledby="hero-heading">
          <div className="hero-noise" aria-hidden="true" />
          <div className="container hero-grid">
            <div className="hero-content">
              <div className="eyebrow"><span className="eyebrow-line" /> DIGITAL PRODUCT & EXPERIENCE STUDIO</div>
              <h1 id="hero-heading">우리가 만드는<br />다음의 <span className="highlight-word">일상<span className="word-asterisk">✳</span></span></h1>
              <p className="hero-description">사람들이 좋아하고, 다시 찾고, 오래 기억할 수 있도록.<br className="desktop-break" /> SANDA는 아이디어를 실제 제품과 경험으로 만듭니다.</p>
              <div className="hero-actions">
                <a className="button button-dark" href="#work">우리가 만드는 것 <ArrowUpRight size={19} /></a>
                <a className="text-button" href="#about">SANDA 알아보기 <ArrowRight size={18} /></a>
              </div>
              <div className="hero-aside"><span className="hero-aside-line" /><span>DESIGNED TO MATTER.<br />BUILT TO LAST.</span></div>
            </div>
            <div className="hero-visual" aria-label="SANDA 브랜드 제품 소개 비주얼">
              <div className="hero-visual-backdrop" />
              <div className="hero-visual-label"><span>THE SANDA UNIVERSE</span><span>01 — 06</span></div>
              <div className="hero-main-panel">
                <div className="hero-main-panel-top"><span>YOUR EVERYDAY, REIMAGINED</span><Sparkles size={18} /></div>
                <div className="hero-hero-shape"><span>S</span><div className="shape-ring shape-ring-one" /><div className="shape-ring shape-ring-two" /></div>
                <div className="hero-main-panel-bottom"><strong>Good ideas.<br />Real impact.</strong><ArrowUpRight size={27} /></div>
              </div>
              <div className="float-card float-card-one"><span className="float-icon float-icon-heart"><Heart fill="currentColor" size={21} /></span><span><strong>LINKMARRY</strong><small>For the moments that matter</small></span></div>
              <div className="float-card float-card-two"><span className="float-icon float-icon-mimo">✳</span><span><strong>MIMO</strong><small>Experience together</small></span></div>
              <div className="float-card float-card-three"><span className="float-card-h">H.</span><span><strong>HIGHLAND</strong><small>Meaningful connections</small></span></div>
              <span className="hero-visual-spark spark-one">✳</span><span className="hero-visual-spark spark-two">✴</span>
            </div>
          </div>
          <div className="hero-bottom container"><span>INDEPENDENT IDEAS. CONNECTED BY PURPOSE.</span><a href="#work" aria-label="프로젝트 섹션으로 이동"><ArrowDown size={24} /></a></div>
        </section>

        <div className="ticker" aria-hidden="true"><div className="ticker-track"><span>WE IMAGINE <i>✳</i> WE BUILD <i>✳</i> WE OPERATE <i>✳</i> WE GROW <i>✳</i></span><span>WE IMAGINE <i>✳</i> WE BUILD <i>✳</i> WE OPERATE <i>✳</i> WE GROW <i>✳</i></span></div></div>

        <section className="work-section section-pad" id="work" aria-labelledby="work-heading">
          <div className="container">
            <div className="section-heading-row">
              <div><div className="section-kicker"><span className="kicker-square" /> OUR PORTFOLIO / 01</div><h2 id="work-heading">서로 다른 영역,<br /><span className="text-soft">하나의 좋은 경험.</span></h2></div>
              <p className="section-lead">결혼의 순간부터 새로운 관계, 배움과 소비, 머무는 공간까지.<br />일상 속 다양한 문제에 우리만의 답을 만듭니다.</p>
            </div>
            <div className="filter-row" role="group" aria-label="프로젝트 카테고리 필터">
              {filters.map((filter) => <button type="button" key={filter.value} aria-pressed={activeFilter === filter.value} className={"filter-button" + (activeFilter === filter.value ? " filter-active" : "")} onClick={() => setActiveFilter(filter.value)}>{filter.label}<span className="filter-count">{filter.value === "all" ? portfolio.length : portfolio.filter((p) => p.categories.includes(filter.value as PortfolioCategory)).length}</span></button>)}
            </div>
            <div className="projects-grid">{visibleProjects.map((item) => <ProjectCard item={item} index={portfolio.indexOf(item)} key={item.id} />)}</div>
            <div className="work-footnote"><span>※ 운영 및 개발 상태는 변경될 수 있습니다.</span><span>SANDA PORTFOLIO — 2026</span></div>
          </div>
        </section>

        <section className="approach-section section-pad" id="approach" aria-labelledby="approach-heading">
          <div className="container">
            <div className="section-kicker kicker-light"><span className="kicker-square" /> OUR APPROACH / 02</div>
            <div className="approach-heading-row"><h2 id="approach-heading">아이디어에서<br /><span>일상까지.</span></h2><p>보기 좋은 것에서 멈추지 않습니다.<br />직접 만들고 운영하며 더 나은 답을 찾습니다.</p></div>
            <div className="approach-cards">
              <div className="approach-card"><div className="approach-card-top"><span>01 / DISCOVER</span><Compass size={28} strokeWidth={1.4} /></div><div><h3>문제를 발견하고</h3><p>누군가의 일상 속에서 진짜 필요한 것이 무엇인지 찾습니다. 모든 시작은 사람에게서 비롯됩니다.</p></div><div className="approach-card-symbol">↗</div></div>
              <div className="approach-card"><div className="approach-card-top"><span>02 / CREATE</span><Layers3 size={28} strokeWidth={1.4} /></div><div><h3>경험을 설계하고</h3><p>기술, 디자인, 비즈니스를 연결해 작동하는 제품과 기억에 남는 경험을 구현합니다.</p></div><div className="approach-card-symbol approach-card-symbol-middle">✳</div></div>
              <div className="approach-card"><div className="approach-card-top"><span>03 / EVOLVE</span><Code2 size={28} strokeWidth={1.4} /></div><div><h3>계속 발전시킵니다</h3><p>출시가 끝이 아니라 시작입니다. 직접 운영하며 사용자의 목소리로 다음 버전을 만듭니다.</p></div><div className="approach-card-symbol">∞</div></div>
            </div>
            <div className="approach-footer"><span>MADE WITH INTENTION. OPERATED WITH CARE.</span><span>✳</span></div>
          </div>
        </section>

        <section className="about-section section-pad" id="about" aria-labelledby="about-heading">
          <div className="container about-grid">
            <div className="about-left"><div className="section-kicker"><span className="kicker-square" /> ABOUT SANDA / 03</div><h2 id="about-heading">우리가 믿는 건<br /><span>가능성의 실현.</span></h2><p className="about-intro">SANDA는 기술을 위한 기술보다, 사람의 일상을 실제로 바꾸는 제품을 믿습니다.</p><p className="about-copy">하나의 분야에 머무르지 않고 디지털 서비스, 커머스, 교육, 라이프스타일을 넘나듭니다. 다른 사업처럼 보일지라도 우리가 던지는 질문은 같습니다. <strong>“이 경험을 더 좋게 만들 수 없을까?”</strong></p><a href="#contact" className="about-link">함께 이야기하기 <ArrowUpRight size={18} /></a></div>
            <div className="about-right" aria-hidden="true"><div className="about-emblem"><span className="about-emblem-top">SANDA / ALWAYS IN PROGRESS</span><div className="about-emblem-logo">S<span>✳</span></div><span className="about-emblem-bottom">CREATE MORE.<br />CARE MORE.</span></div><div className="about-side-mark">THINK BIG. START SMALL. KEEP GOING.</div></div>
          </div>
        </section>

        <section className="contact-section" id="contact" aria-labelledby="contact-heading">
          <div className="container contact-inner">
            <div className="section-kicker kicker-light"><span className="kicker-square" /> GET IN TOUCH / 04</div>
            <h2 id="contact-heading">다음의 가능성,<br /><span>함께 만들어볼까요?</span></h2>
            <p>프로젝트, 제휴, 새로운 아이디어까지.<br />좋은 대화는 언제나 환영합니다.</p>
            <a className="contact-cta" href={contactHref}>문의 메일 보내기 <MoveUpRight size={32} strokeWidth={1.6} /></a>
            <span className="contact-email"><Mail size={17} /> {CONTACT_EMAIL}</span>
            <div className="contact-decor" aria-hidden="true">✳</div>
          </div>
        </section>
      </main>
      <footer className="site-footer">
        <div className="container footer-top">
          <div><Logo inverted /><p>좋은 아이디어를 현실의 경험으로.<br />SANDA는 계속 만들고, 운영하고, 발전시킵니다.</p></div>
          <div className="footer-links"><div><strong>EXPLORE</strong><a href="#work">Our Work</a><a href="#approach">What We Do</a><a href="#about">About SANDA</a></div><div><strong>CONNECT</strong><a href={contactHref}>Business Inquiry <ArrowUpRight size={13} /></a><a href="https://www.linkmarry.com/" target="_blank" rel="noopener noreferrer">Linkmarry <ArrowUpRight size={13} /></a></div></div>
        </div>
        <div className="container footer-bottom"><span>© {new Date().getFullYear()} SANDA. ALL RIGHTS RESERVED.</span><span>MADE WITH CURIOSITY <span className="footer-spark">✳</span></span></div>
      </footer>
    </>
  );
}
