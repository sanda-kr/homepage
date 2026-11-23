import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, Mail, Sparkles } from "lucide-react";
import { notFound } from "next/navigation";
import { portfolio, CONTACT_EMAIL } from "@/lib/portfolio";
import { stories } from "@/lib/brand-stories";
import ProjectArtwork from "@/components/ProjectArtwork";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return portfolio.map(item => ({ slug: item.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const item = portfolio.find(project => project.id === slug);
  if (!item) return { title: "서비스를 찾을 수 없습니다 · SANDA" };
  return {
    title: item.name + " — SANDA",
    description: item.description,
    alternates: { canonical: "/projects/" + item.id },
    openGraph: {
      title: item.name + " — SANDA",
      description: item.description,
      type: "website",
      locale: "ko_KR",
    },
  };
}

export default async function BrandStoryPage({ params }: Props) {
  const { slug } = await params;
  const item = portfolio.find(project => project.id === slug);
  if (!item) notFound();
  const story = stories[item.id];
  const related = portfolio.filter(other => other.id !== item.id).slice(0, 3);
  const mailLink = "mailto:" + CONTACT_EMAIL + "?subject=" + encodeURIComponent("[SANDA] " + item.name + " 관련 문의");

  return <main className={"brand-detail brand-detail-" + item.id}>
    <header className="detail-header">
      <div className="shell detail-header-row">
        <Link href="/" className="detail-wordmark">SANDA<span>.</span></Link>
        <Link href="/#business" className="detail-return"><ArrowLeft size={17}/> 전체 사업 보기</Link>
      </div>
    </header>

    <section className="detail-hero shell">
      <div className="detail-breadcrumb"><Link href="/">SANDA</Link><span>/</span><Link href="/#business">OUR WORK</Link><span>/</span>{item.name}</div>
      <div className="detail-hero-grid">
        <div className="detail-hero-copy">
          <span className="detail-category">{item.eyebrow}</span>
          <div className="detail-status"><span className={"detail-status-dot " + (item.status === "live" ? "detail-status-live" : "")}/>{item.statusLabel}</div>
          <h1>{item.name}</h1>
          <p className="detail-lead">{story.opening}</p>
          <p className="detail-describe">{item.description}</p>
          <div className="detail-actions">
            {item.href ? <a className="detail-primary-cta" href={item.href} rel="noopener noreferrer" target="_blank">{item.linkLabel || "서비스 방문하기"} <ArrowUpRight size={18}/></a> :
              <a className="detail-primary-cta" href={mailLink}>관련 문의하기 <Mail size={18}/></a>}
            <a href="#story" className="detail-secondary-cta">브랜드 이야기 읽기 <ArrowRight size={17}/></a>
          </div>
          {item.id === "highland" ? <p className="detail-availability">* 연결된 사이트는 현재 접근이 제한되어 있을 수 있습니다.</p> : null}
          {item.id === "commerce" ? <p className="detail-availability">* 개발 데모에서는 상품 주문 및 결제가 불가능합니다.</p> : null}
        </div>
        <div className="detail-product-window"><ProjectArtwork item={item}/></div>
      </div>
    </section>

    <section className="detail-story" id="story">
      <div className="shell detail-story-grid">
        <div className="detail-story-side"><span>OUR REASON</span><span className="detail-story-index">01 — THE IDEA</span></div>
        <div className="detail-story-main"><h2>{story.thesis}</h2><p>{story.narrative}</p></div>
      </div>
    </section>

    <section className="detail-values shell">
      <div className="detail-values-header"><span>WHAT WE BUILD</span><h2>경험을 만드는 세 가지 관점.</h2></div>
      <div className="detail-feature-grid">
        {story.points.map(point => <article className="detail-feature" key={point.number}>
          <span>{point.number}</span>
          <h3>{point.title}</h3>
          <p>{point.detail}</p>
          <span className="detail-feature-deco" aria-hidden="true">↗</span>
        </article>)}
      </div>
    </section>

    <section className="detail-people">
      <div className="shell detail-people-grid">
        <div><span className="detail-people-label">MADE FOR PEOPLE</span><h2>{story.audience}</h2></div>
        <Sparkles aria-hidden="true" strokeWidth={1} size={94}/>
      </div>
    </section>

    <section className="detail-disclosure shell" aria-label="서비스 현황 안내">
      <span className="detail-disclosure-title">현재 서비스 안내</span>
      <p>{story.note}</p>
    </section>

    <section className="detail-next shell">
      <div className="detail-next-head"><span>DISCOVER MORE</span><h2>다른 SANDA의 이야기도 만나보세요.</h2></div>
      <div className="detail-related-grid">
        {related.map(other => <Link href={"/projects/" + other.id} className={"detail-related detail-related-" + other.id} key={other.id}>
          <span className="detail-related-eyebrow">{other.eyebrow}</span>
          <strong>{other.name}</strong>
          <span className="detail-related-action"><ArrowUpRight size={19}/></span>
        </Link>)}
      </div>
    </section>

    <footer className="detail-footer">
      <div className="shell detail-footer-row"><Link href="/" className="detail-wordmark">SANDA<span>.</span></Link><span>© {new Date().getFullYear()} SANDA. ALWAYS BUILDING.</span><a href={mailLink}>함께 이야기하기 <ArrowUpRight size={16}/></a></div>
    </footer>
  </main>;
}
