import Link from "next/link";
import { assetPath, COMPANY_LEGAL_NAME, CONTACT_EMAIL } from "@/lib/site";
import type { PolicyApp } from "@/lib/app-policies";
import { PolicyLinks } from "@/components/AppPolicy";
import { byApp, policyHref, thirdPartyLinks } from "@/lib/app-policy-registry";

export function PolicyAppInfo({ app }: { app: PolicyApp }) {
  const path = "/apps/" + app.slug + "/";
  return <>
    <Link className="mobile-back" href="/apps/">← 모바일 앱</Link>
    <div className="mobile-intro">
      <div><span>{app.category}</span><h1>{app.name}</h1><p>{app.intro}</p>
        <p className="policy-app-status">{app.status}, 버전 {app.version}</p></div>
      <figure className="policy-app-hero">
        <img src={assetPath(app.hero.file)} alt={app.hero.alt} width="589" height="1280" />
        <figcaption>{app.hero.caption}</figcaption>
      </figure>
    </div>
    <div className="mobile-detail">
      <section><h2>주요 기능</h2><ul>{app.features.map(f => <li key={f}>{f}</li>)}</ul></section>
      <section id="support"><h2>배포 및 지원</h2>
        <p>{app.status === "스토어 출시 전" ? "앱스토어와 Google Play 출시를 준비하고 있습니다." : "공개 설치본은 아직 없습니다."} 출시와 설치 방법은 이 페이지에서 안내합니다.</p>
        <p><Link href={"/support/?app=" + app.slug + "#report"}>문제 신고하기</Link></p>
        <p><a href={"mailto:" + CONTACT_EMAIL + "?subject=" + encodeURIComponent(app.name + " 문의")}>{CONTACT_EMAIL}</a></p>
      </section>
    </div>
    <section className="policy-app-faq" aria-labelledby="faq-title"><h2 id="faq-title">자주 묻는 질문</h2>
      {app.faq.map(f => <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>)}
    </section>
    <nav className="mobile-links" aria-label={app.name + " 정책"}>
      <Link href={path + "terms/"}>이용약관</Link><Link href={path + "privacy/"}>개인정보 처리방침</Link><Link href={path + "support/"}>고객지원</Link><Link href={path + "data-deletion/"}>데이터 삭제 안내</Link><Link href="/support/">고객센터</Link><Link href={policyHref("en", app.slug, "privacy")} hrefLang="en" lang="en">English</Link>
    </nav>
  </>;
}

export function PolicyAppDocument({ app, policy }: { app: PolicyApp; policy: "terms" | "privacy" }) {
  const title = policy === "terms" ? "이용약관" : "개인정보 처리방침";
  const sections = policy === "terms" ? app.terms : app.privacy;
  return <article className="mobile-policy">
    <Link className="mobile-back" href={"/apps/" + app.slug + "/"}>← {app.name}</Link>
    <h1>{title}</h1>
    {policy === "privacy" && byApp(app.slug) && <>
      <Link href={policyHref("en", app.slug, "privacy")} hrefLang="en" lang="en">English</Link>
      <PolicyLinks lang="ko" slug={app.slug} current="privacy" />
    </>}
    <p>{app.name} {app.version} ({app.status}), {app.effective} 시행</p>
    {sections.map(s => <section key={s.h}><h2>{s.h}</h2>{s.p.map(t => <p key={t}>{t}</p>)}</section>)}
    {policy === "privacy" && byApp(app.slug)?.commerce.kind === "store" && <ul>{thirdPartyLinks.map(link =>
      <li key={link.href}><a href={link.href} rel="noopener">{link.label[0]}</a></li>)}</ul>}
    <h2>운영자 연락처</h2>
    <p>{COMPANY_LEGAL_NAME}, <a href={"mailto:" + CONTACT_EMAIL}>{CONTACT_EMAIL}</a>, <Link href="/support/">고객센터</Link></p>
  </article>;
}
