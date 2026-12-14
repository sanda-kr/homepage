import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, FileText } from "lucide-react";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { absoluteUrl, COMPANY_LEGAL_NAME, COMPANY_NAME } from "@/lib/site";

const description = `${COMPANY_LEGAL_NAME}의 공고 사항을 확인하실 수 있습니다.`;
const url = absoluteUrl("/notices/");
const image = absoluteUrl("/opengraph-image/sanda-inc.png");

export const metadata: Metadata = {
  title: "전자공고",
  description,
  alternates: { canonical: url },
  openGraph: {
    title: "전자공고",
    description,
    url,
    siteName: COMPANY_NAME,
    type: "website",
    locale: "ko_KR",
    images: [{ url: image, width: 1200, height: 630, alt: COMPANY_NAME }],
  },
  twitter: {
    card: "summary_large_image",
    title: "전자공고",
    description,
    images: [image],
  },
};

type Notice = { id: string; date: string; title: string; body: string };
const notices: Notice[] = [
  {
    id: "incorporation-2026-12",
    date: "2026-12-14",
    title: "SANDA 법인 설립공고 (일반공지)",
    body: "SANDA의 법인 설립등기가 완료되었음을 안내드립니다. 앞으로 주요 회사 소식과 법정공고는 관련 법령 및 정관에 따라 공식 홈페이지 전자공고 게시판을 통해 안내하겠습니다. 많은 관심과 성원 부탁드립니다.",
  },
];

export default function NoticesPage() {
  return (
    <>
      <SiteHeader />
      <main id="main-content">
        <section className="page-hero" aria-labelledby="notices-title">
          <div className="shell page-hero-inner">
            <nav className="breadcrumb" aria-label="현재 위치">
              <ol>
                <li><Link href="/">홈</Link></li>
                <li aria-current="page">전자공고</li>
              </ol>
            </nav>
            <p className="eyebrow">CORPORATE NOTICES</p>
            <h1 className="page-title" id="notices-title">전자공고</h1>
            <p className="page-lead">{COMPANY_LEGAL_NAME}의 공고 사항을 안내합니다.</p>
          </div>
        </section>

        <section className="shell section notice-archive" aria-labelledby="notice-list-title">
          <div className="section-heading">
            <h2 id="notice-list-title">공고 목록</h2>
          </div>
          {notices.length === 0 ? (
            <div className="notice-empty">
              <span className="notice-empty-icon" aria-hidden="true"><FileText size={30} strokeWidth={1.5} /></span>
              <h3>등록된 공고가 없습니다.</h3>
              <p>새로운 공고가 등록되면 이곳에서 확인하실 수 있습니다.</p>
            </div>
          ) : (
            <div className="notice-list">
              {notices.map(notice => (
                <details className="notice-item" key={notice.id} id={notice.id}>
                  <summary className="notice-item-summary">
                    <span>{notice.title}</span>
                    <time dateTime={notice.date}>{notice.date}</time>
                  </summary>
                  <div className="notice-body">
                    <p>{notice.body}</p>
                  </div>
                </details>
              ))}
            </div>
          )}
          <div className="notice-help">
            <p>공고와 관련한 문의는 공식 문의 채널로 연락해 주세요.</p>
            <Link className="text-link" href="/contact/">
              문의 안내
              <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
