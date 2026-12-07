"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { portfolio, type PortfolioCategory } from "@/lib/portfolio";
import BrandGlyph from "@/components/BrandGlyph";
import ProjectArtwork from "@/components/ProjectArtwork";

const filters: { id: PortfolioCategory | "all"; label: string }[] = [
  { id: "all", label: "전체" }, { id: "digital", label: "디지털 제품" },
  { id: "commerce", label: "커머스" }, { id: "education", label: "교육·콘텐츠" },
  { id: "lifestyle", label: "라이프스타일" },
];

export default function PortfolioExplorer() {
  const [filter, setFilter] = useState<PortfolioCategory | "all">("all");
  const [selectedId, setSelectedId] = useState(portfolio[0].id);
  const visible = filter === "all" ? portfolio : portfolio.filter((item) => item.division === filter);
  const selected = visible.find((item) => item.id === selectedId) || visible[0];

  return <>
    <div className="portfolio-filters" role="group" aria-label="브랜드 분야 선택">
      {filters.map(({ id, label }) => <button key={id} type="button" aria-pressed={filter === id}
        onClick={() => { setFilter(id); setSelectedId((id === "all" ? portfolio : portfolio.filter((item) => item.division === id))[0].id); }}>
        {label}
      </button>)}
    </div>
    <div className="portfolio-layout">
      <div className="portfolio-selector" role="group" aria-label="브랜드 선택">
        {visible.map((item) => <button type="button" key={item.id} className={`brand-option${selected.id === item.id ? " is-selected" : ""}`}
          aria-pressed={selected.id === item.id} aria-controls="brand-feature" onClick={() => setSelectedId(item.id)}>
          <BrandGlyph id={item.id} />
          <span className="brand-option-copy"><strong>{item.name}</strong><span>{item.shortName}</span></span>
          <ArrowUpRight className="brand-option-arrow" size={19} aria-hidden="true" />
        </button>)}
        <p className="portfolio-selector-note">서로 다른 분야에서,<br /><strong>더 좋은 일상을 향해.</strong></p>
      </div>
      <article id="brand-feature" className={`brand-feature feature-${selected.accent}`} aria-label={selected.name}>
        <ProjectArtwork item={selected} />
        <div className="feature-copy">
          <div className="feature-meta"><span className="eyebrow">{selected.eyebrow}</span><span className={`status status-${selected.status}`}>{selected.statusLabel}</span></div>
          <h3>{selected.name}</h3>
          <p className="feature-headline">{selected.headline}</p>
          <p className="feature-description">{selected.description}</p>
          <div className="feature-links">
            <Link className="text-link" href={`/projects/${selected.id}/`}>브랜드 소개 <ArrowRight size={18} aria-hidden="true" /></Link>
            {selected.href && <a className="external-link" href={selected.href} target="_blank" rel="noopener noreferrer">{selected.linkLabel}<ArrowUpRight size={16} aria-hidden="true" /><span className="sr-only"> (새 창)</span></a>}
          </div>
        </div>
      </article>
    </div>
    <p className="sr-only" role="status">{selected.name} 브랜드 소개를 표시합니다.</p>
    <noscript><p>브랜드 상세 소개: {portfolio.map((item) => <Link key={item.id} href={`/projects/${item.id}/`}>{item.name} · </Link>)}</p></noscript>
  </>;
}
