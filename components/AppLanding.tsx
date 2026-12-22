import Link from "next/link";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { ArrowUpRight, Check } from "lucide-react";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { absoluteUrl, CONTACT_EMAIL } from "@/lib/site";
import { isPolicy, policyHref } from "@/lib/app-policy-registry";
import {
  alternates, appPath, badges, faqs, guideUrl, hubCopy, hubPath, landing, landings, langLabel, langName, langs, li, ogLocale,
  modelText, statusText, toolsHubHome, toolUrl, tr, ui, type Lang, type Landing,
} from "@/lib/app-landing";
import "@/app/apps/mobile.css";
import "./app-landing.css";

const OG_IMAGE = { url: absoluteUrl("/opengraph-image/sanda-inc.png"), width: 1200, height: 630, alt: "SANDA INC · 주식회사 산다" };
const policyLang = (lang: Lang) => (lang === "ko" ? "ko" : "en");

/** JSON for a <script type="application/ld+json">, with "<" escaped so markup cannot end the script early. */
function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

export function hubMetadata(lang: Lang): Metadata {
  const url = absoluteUrl(hubPath(lang));
  const title = tr(hubCopy.title, lang);
  const description = tr(hubCopy.description, lang);
  return {
    title, description,
    keywords: landings.flatMap(app => app.queries.slice(0, 1)),
    alternates: { canonical: url, languages: alternates(hubPath) },
    openGraph: { title: title + " | SANDA INC", description, url, locale: ogLocale[lang], type: "website", images: [OG_IMAGE] },
  };
}

export function appLandingMetadata(lang: Lang, slug: string): Metadata {
  const app = landing(slug);
  if (!app) return {};
  const url = absoluteUrl(appPath(lang, slug));
  const title = tr(app.name, lang) + " — " + tr(app.h1, lang);
  const description = tr(app.summary, lang);
  return {
    title, description, keywords: app.queries,
    alternates: { canonical: url, languages: alternates(l => appPath(l, slug)) },
    openGraph: { title: title + " | SANDA INC", description, url, locale: ogLocale[lang], type: "website", images: [OG_IMAGE] },
  };
}

function LanguageSwitch({ lang, pathFor }: { lang: Lang; pathFor: (l: Lang) => string }) {
  return <nav className="landing-langs" aria-label={tr(ui.language, lang)}>
    {langs.map(l => <Link key={l} href={pathFor(l)} hrefLang={l} lang={l} aria-current={l === lang ? "page" : undefined}
      title={langName[l]}>{langLabel[l]}</Link>)}
  </nav>;
}

/** Header and footer for EN/JA routes, which sit outside the Korean /apps layout. */
export function LandingShell({ children }: { children: ReactNode }) {
  return <><SiteHeader /><main className="mobile-pages" id="main-content"><div className="shell">{children}</div></main><SiteFooter /></>;
}

function softwareSchema(app: Landing, lang: Lang) {
  const url = absoluteUrl(appPath(lang, app.slug));
  const free = app.model === "free" || app.model === "license";
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "@id": url + "#app",
    name: tr(app.name, lang),
    ...(app.bundleId ? { identifier: app.bundleId } : {}),
    alternateName: [...new Set(app.name)].filter(n => n !== tr(app.name, lang)),
    url,
    description: tr(app.summary, lang),
    applicationCategory: app.schemaCategory,
    operatingSystem: app.os ?? (app.status === "web" ? "Web" : "iOS, Android"),
    inLanguage: lang,
    isAccessibleForFree: app.model !== "license",
    featureList: app.features.map(feature => tr(feature.t, lang) + ": " + tr(feature.d, lang)),
    offers: {
      "@type": "Offer", ...(app.model === "license" ? {} : { price: "0", priceCurrency: "USD" }), url,
      description: tr(modelText[app.model], lang),
      ...(app.apk || app.web ? { availability: "https://schema.org/OnlineOnly" } : {}),
    },
    ...(app.apk ? { downloadUrl: app.apk } : {}),
    ...(free ? {} : { hasAdvertising: true }),
    ...(app.model === "license" ? { hasAdvertising: false } : {}),
    releaseNotes: tr(statusText[app.status], lang),
    publisher: { "@type": "Organization", "@id": absoluteUrl("/#organization"), name: "SANDA INC", url: absoluteUrl("/") },
  };
}

function faqSchema(app: Landing, lang: Lang) {
  return {
    "@context": "https://schema.org", "@type": "FAQPage", inLanguage: lang,
    mainEntity: faqs(app).map(item => ({
      "@type": "Question", name: tr(item.q, lang),
      acceptedAnswer: { "@type": "Answer", text: tr(item.a, lang) },
    })),
  };
}

function breadcrumbSchema(lang: Lang, app?: Landing) {
  const items = [
    { name: tr(ui.home, lang), url: absoluteUrl("/") },
    { name: tr(ui.apps, lang), url: absoluteUrl(hubPath(lang)) },
    ...(app ? [{ name: tr(app.name, lang), url: absoluteUrl(appPath(lang, app.slug)) }] : []),
  ];
  return {
    "@context": "https://schema.org", "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({ "@type": "ListItem", position: index + 1, name: item.name, item: item.url })),
  };
}

function Badges({ app, lang }: { app: Landing; lang: Lang }) {
  return <ul className="landing-badges" aria-label={tr(app.name, lang)}>
    {app.badges.map(key => <li key={key}><Check size={15} aria-hidden="true" />{tr(badges[key], lang)}</li>)}
  </ul>;
}

function Breadcrumb({ lang, app }: { lang: Lang; app?: Landing }) {
  return <nav className="landing-crumbs" aria-label="Breadcrumb">
    <ol>
      <li><Link href="/">{tr(ui.home, lang)}</Link></li>
      <li>{app ? <Link href={hubPath(lang)}>{tr(ui.apps, lang)}</Link> : <span aria-current="page">{tr(ui.apps, lang)}</span>}</li>
      {app && <li><span aria-current="page">{tr(app.name, lang)}</span></li>}
    </ol>
  </nav>;
}

export function AppLandingPage({ lang, slug, children }: { lang: Lang; slug: string; children?: ReactNode }) {
  const app = landing(slug);
  if (!app) return null;
  const i = li(lang);
  const pl = policyLang(lang);
  const name = app.name[i];
  const store = app.model !== "free" && app.model !== "license";
  const notify = "mailto:" + CONTACT_EMAIL + "?subject=" + encodeURIComponent(app.name[1] + " release notice / " + app.name[0] + " 출시 알림");
  return <article className="landing" lang={lang}>
    <JsonLd data={softwareSchema(app, lang)} />
    <JsonLd data={faqSchema(app, lang)} />
    <JsonLd data={breadcrumbSchema(lang, app)} />
    <div className="landing-top">
      <Breadcrumb lang={lang} app={app} />
      <LanguageSwitch lang={lang} pathFor={l => appPath(l, slug)} />
    </div>

    <header className="landing-hero">
      <p className="landing-eyebrow">{name} · {app.category[i]}</p>
      <h1>{app.h1[i]}</h1>
      <p className="landing-summary">{app.summary[i]}</p>
      <Badges app={app} lang={lang} />
      {store && app.badges.includes("offline") && <p className="landing-note">{tr(ui.offlineNote, lang)}</p>}
    </header>

    <section className="landing-cta" aria-labelledby="landing-get">
      <div>
        <h2 id="landing-get">{tr(ui.get, lang)}</h2>
        <p className="landing-status">{tr(statusText[app.status], lang)}</p>
        <p>{tr(modelText[app.model], lang)}</p>
      </div>
      <div className="landing-actions">
        {app.apk && <a className="landing-button" href={app.apk}>{tr(ui.apk, lang)}</a>}
        {app.web && <a className="landing-button" href={app.web} rel="noopener">{tr(ui.openWeb, lang)}</a>}
        {!app.apk && !app.web && <a className="landing-button" href={notify}>{tr(ui.notify, lang)}</a>}
        {app.tool && <a className="landing-button landing-button-quiet" href={toolUrl(lang, app.tool.slug)} rel="noopener">
          {tr(ui.tryTool, lang)}: {tr(app.tool.name, lang)} <ArrowUpRight size={16} aria-hidden="true" /></a>}
        <Link className="landing-link" href={policyHref(pl, slug, "support")}>{tr(ui.support, lang)}</Link>
        {app.guide && <a className="landing-link" href={guideUrl(lang, app.guide)} rel="noopener">{tr(ui.guide, lang)}</a>}
        <a className="landing-link" href={toolsHubHome(lang)} rel="noopener">{tr(ui.toolsHub, lang)}</a>
      </div>
    </section>

    <section aria-labelledby="landing-features">
      <h2 id="landing-features">{tr(ui.features, lang)}</h2>
      <ul className="landing-features">
        {app.features.map(feature => <li key={feature.t[1]}><h3>{feature.t[i]}</h3><p>{feature.d[i]}</p></li>)}
      </ul>
    </section>

    <section aria-labelledby="landing-compare">
      <h2 id="landing-compare">{tr(ui.compare, lang)}</h2>
      <div className="landing-table-wrap">
        <table className="landing-table">
          <thead><tr><th scope="col">{tr(ui.item, lang) || <span className="sr-only">Item</span>}</th><th scope="col">{name}</th><th scope="col">{app.vs[i]}</th></tr></thead>
          <tbody>{app.compare.map(r => <tr key={r.k[1]}><th scope="row">{r.k[i]}</th><td>{r.us[i]}</td><td>{r.them[i]}</td></tr>)}</tbody>
        </table>
      </div>
      <p className="landing-note">{tr(ui.compareNote, lang)}</p>
    </section>

    <section aria-labelledby="landing-faq" className="landing-faq">
      <h2 id="landing-faq">{tr(ui.faq, lang)}</h2>
      {faqs(app).map(item => <details key={item.q[1]} open><summary>{item.q[i]}</summary><p>{item.a[i]}</p></details>)}
    </section>

    <nav className="landing-policies" aria-label={name + " " + tr(ui.support, lang)}>
      {isPolicy(slug, "terms") && <Link href={policyHref(pl, slug, "terms")}>{tr(ui.terms, lang)}</Link>}
      <Link href={policyHref(pl, slug, "privacy")}>{tr(ui.privacy, lang)}</Link>
      <Link href={policyHref(pl, slug, "support")}>{tr(ui.support, lang)}</Link>
      <Link href={policyHref(pl, slug, "data-deletion")}>{tr(ui.deletion, lang)}</Link>
      <Link href={hubPath(lang)}>{tr(ui.allApps, lang)}</Link>
      {lang === "ja" && <span className="landing-note">{tr(ui.policyNote, lang)}</span>}
    </nav>
    {children}
  </article>;
}

export function AppHubPage({ lang, children }: { lang: Lang; children?: ReactNode }) {
  const i = li(lang);
  const pl = policyLang(lang);
  const list = {
    "@context": "https://schema.org", "@type": "ItemList", name: tr(hubCopy.title, lang), inLanguage: lang,
    numberOfItems: landings.length,
    itemListElement: landings.map((app, index) => ({
      "@type": "ListItem", position: index + 1, url: absoluteUrl(appPath(lang, app.slug)), name: app.name[i],
    })),
  };
  return <section className="landing landing-hub" lang={lang} aria-labelledby="landing-hub-title">
    <JsonLd data={list} />
    <JsonLd data={breadcrumbSchema(lang)} />
    <div className="landing-top">
      <Breadcrumb lang={lang} />
      <LanguageSwitch lang={lang} pathFor={hubPath} />
    </div>
    <header className="landing-hero">
      <p className="landing-eyebrow">SANDA APPS · {landings.length}</p>
      <h1 id="landing-hub-title">{hubCopy.h1[i]}</h1>
      <p className="landing-summary">{hubCopy.lead[i]}</p>
      <p><a className="landing-button landing-button-quiet" href={toolsHubHome(lang)} rel="noopener">{tr(ui.toolsHub, lang)} <ArrowUpRight size={16} aria-hidden="true" /></a></p>
    </header>
    <ul className="landing-cards">
      {landings.map(app => <li key={app.slug} className="landing-card">
        <p className="landing-eyebrow">{app.category[i]}</p>
        <h2><Link href={appPath(lang, app.slug)}>{app.name[i]}</Link></h2>
        <p>{app.summary[i]}</p>
        <Badges app={app} lang={lang} />
        <p className="landing-status">{tr(statusText[app.status], lang)}</p>
        <p className="landing-card-links">
          <Link href={appPath(lang, app.slug)}>{tr(ui.details, lang)}</Link>
          <Link href={policyHref(pl, app.slug, "support")}>{tr(ui.support, lang)}</Link>
          {app.tool && <a href={toolUrl(lang, app.tool.slug)} rel="noopener">{app.tool.name[i]}</a>}
        </p>
      </li>)}
    </ul>
    {children}
  </section>;
}
