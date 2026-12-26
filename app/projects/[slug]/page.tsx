import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Mail } from "lucide-react";
import { notFound } from "next/navigation";
import BrandGlyph from "@/components/BrandGlyph";
import ContactBanner from "@/components/ContactBanner";
import ProjectArtwork from "@/components/ProjectArtwork";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { stories } from "@/lib/brand-stories";
import { businessAreas, portfolio } from "@/lib/portfolio";
import { absoluteUrl, COMPANY_NAME, CONTACT_EMAIL } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const item = portfolio.find(project => project.id === slug);
  if (!item) return { title: "브랜드를 찾을 수 없습니다" };

  const url = absoluteUrl(`/projects/${item.id}/`);
  const image = absoluteUrl(`/projects/${item.id}/opengraph-image/share.png`);

  return {
    title: item.seoTitle,
    description: item.description,
    alternates: { canonical: url },
    openGraph: {
      title: item.seoTitle,
      description: item.description,
      url,
      siteName: COMPANY_NAME,
      type: "website",
      locale: "ko_KR",
      images: [{ url: image, width: 1200, height: 630, alt: `${item.name} · ${COMPANY_NAME}` }],
    },
    twitter: {
      card: "summary_large_image",
      title: item.seoTitle,
      description: item.description,
      images: [image],
    },
  };
}

export default async function BrandStoryPage({ params }: Props) {
  const { slug } = await params;
  const item = portfolio.find(project => project.id === slug);
  if (!item) notFound();

  const story = stories[item.id];
  if (!story) notFound();

  const division = businessAreas.find(area => area.id === item.division);
  const otherProjects = portfolio.filter(other => other.id !== item.id);
  const related = [
    ...otherProjects.filter(other => other.division === item.division),
    ...otherProjects.filter(other => other.division !== item.division),
  ].slice(0, 3);
  const mailLink = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(`[${COMPANY_NAME}] ${item.name} 관련 문의`)}`;
  const url = absoluteUrl(`/projects/${item.id}/`);
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: item.seoTitle,
        description: item.description,
        inLanguage: "ko-KR",
        isPartOf: { "@id": absoluteUrl("/#website") },
        publisher: { "@id": absoluteUrl("/#organization") },
        about: { "@type": "Brand", name: item.name, description: item.description, url: item.href ?? url },
        breadcrumb: { "@id": `${url}#breadcrumb` },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "SANDA INC", item: absoluteUrl("/") },
          { "@type": "ListItem", position: 2, name: "브랜드", item: absoluteUrl("/#brands") },
          { "@type": "ListItem", position: 3, name: item.name, item: url },
        ],
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      <SiteHeader />
      <main id="main-content">
        <section className="page-hero" aria-labelledby="project-title">
          <div className="shell page-hero-inner">
            <nav className="breadcrumb" aria-label="현재 위치">
              <ol>
                <li><Link href="/">홈</Link></li>
                <li><Link href="/#brands">브랜드</Link></li>
                <li aria-current="page">{item.name}</li>
              </ol>
            </nav>
            <div className="project-hero">
              <div className="project-hero-copy">
                <p className="eyebrow">{division?.english ?? "SPACE & LIFESTYLE"}</p>
                <div className="project-identity">
                  <BrandGlyph id={item.id} />
                  <span className={`status status-${item.status}`}>{item.statusLabel}</span>
                </div>
                <h1 className="page-title" id="project-title">{item.name}</h1>
                <p className="project-section-label">{item.shortName}</p>
                <p className="page-lead">{story.opening}</p>
                <p className="section-description">{item.description}</p>
                <div className="project-hero-actions">
                  {item.href ? (
                    <a
                      className="button button-white"
                      href={item.href}
                      rel="noopener noreferrer"
                      target="_blank"
                      aria-label={`${item.linkLabel ?? "서비스 방문하기"} · 새 창`}
                    >
                      {item.linkLabel ?? "서비스 방문하기"}
                      <ArrowUpRight size={18} aria-hidden="true" />
                    </a>
                  ) : (
                    <a className="button button-white" href={mailLink}>
                      프로젝트 문의
                      <Mail size={18} aria-hidden="true" />
                    </a>
                  )}
                  {item.relatedAction ? (
                    <a className="text-link" href={item.relatedAction.href} target="_blank" rel="noopener noreferrer">
                      {item.relatedAction.label}
                      <ArrowUpRight size={17} aria-hidden="true" />
                      <span className="sr-only"> (새 창)</span>
                    </a>
                  ) : (
                    <a className="text-link" href="#story">
                      브랜드 이야기
                      <ArrowRight size={17} aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
              <div className="project-hero-art">
                <ProjectArtwork item={item} />
              </div>
            </div>
          </div>
        </section>

        <div className="project-detail-body">
          <section className="shell project-story" id="story" aria-labelledby="story-title">
            <div>
              <p className="eyebrow">BRAND STORY</p>
              <h2 id="story-title">{story.thesis}</h2>
            </div>
            <p className="section-description">{story.narrative}</p>
          </section>

          <section className="shell project-approach" aria-labelledby="points-title">
            <p className="eyebrow">OUR APPROACH</p>
            <h2 id="points-title">경험을 만드는 관점</h2>
            <div className="project-points">
              {story.points.map(point => (
                <article className="project-point" key={point.number}>
                  <span>{point.number}</span>
                  <h3>{point.title}</h3>
                  <p>{point.detail}</p>
                </article>
              ))}
            </div>
          </section>

          <section className="project-audience" aria-labelledby="audience-title">
            <div className="shell">
              <p className="eyebrow">DESIGNED FOR PEOPLE</p>
              <h2 id="audience-title">{story.audience}</h2>
            </div>
          </section>

          <section className="shell project-note" aria-labelledby="project-note-title">
            <h2 className="project-section-label" id="project-note-title">서비스 안내</h2>
            <p>{story.note}</p>
            {item.id === "highland" && (
              <p>
                정책 및 약관:{" "}
                <Link href="/apps/highland/terms/">이용약관</Link> ·{" "}
                <Link href="/en/apps/highland/terms/" hrefLang="en" lang="en">Terms of Use (EN)</Link> ·{" "}
                <Link href="/apps/highland/privacy/">개인정보 처리방침</Link> ·{" "}
                <Link href="/apps/highland/support/">고객지원</Link> ·{" "}
                <Link href="/apps/highland/data-deletion/">데이터 삭제 안내</Link>
              </p>
            )}
          </section>

          <section className="section related-projects" aria-labelledby="related-title">
            <div className="shell">
              <div className="section-heading">
                <div>
                  <p className="eyebrow">DISCOVER MORE</p>
                  <h2 id="related-title">SANDA의 다른 브랜드</h2>
                </div>
              </div>
              <div className="related-grid">
                {related.map(other => (
                  <Link className="related-item" href={`/projects/${other.id}/`} key={other.id}>
                    <BrandGlyph id={other.id} />
                    <div className="related-item-copy">
                      <strong>{other.name}</strong>
                      <p>{other.summary}</p>
                    </div>
                    <ArrowUpRight size={21} aria-hidden="true" />
                  </Link>
                ))}
              </div>
            </div>
          </section>
        </div>
        <ContactBanner />
      </main>
      <SiteFooter />
    </>
  );
}
