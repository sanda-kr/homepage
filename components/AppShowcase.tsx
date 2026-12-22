import { existsSync } from "node:fs";
import { join } from "node:path";
import Link from "next/link";
import { showcase } from "@/lib/app-showcase";
import { assetPath } from "@/lib/site";
import "./app-showcase.css";
import { PolicyLinks } from "@/components/AppPolicy";
import { byApp, policies } from "@/lib/app-policy-registry";

/** embedded: shown under an app hub that already has the page heading and language switch. */
export default function AppShowcase({ lang, embedded = false }: { lang: "ko" | "en"; embedded?: boolean }) {
  const Heading = embedded ? "h2" : "h1";
  const en = lang === "en";
  const i = en ? 1 : 0;
  return <section className="app-showcase" aria-labelledby="app-showcase-title" lang={lang}>
    <header className="app-showcase-header">
      <div><Heading id="app-showcase-title">{embedded ? (en ? "App screens" : "앱 화면 둘러보기") : en ? "SANDA mobile apps" : "산다 모바일 앱"}</Heading>
        <p>{en ? "Explore each app with sample screens. Check the caption to see whether you’re looking at a design or a working build."
          : "어떤 일을 할 수 있는지 앱별 화면으로 살펴보세요. 실제 실행 화면과 디자인 시안을 구분해 두었어요."}</p></div>
      {!embedded && <Link href={en ? "/apps/" : "/apps/en/"} hrefLang={en ? "ko" : "en"} lang={en ? "ko" : "en"} className="app-showcase-language">
        {en ? "한국어" : "English"}
      </Link>}
    </header>
    <ul className="app-showcase-index" aria-label={en ? "Apps on this page" : "앱 바로가기"}>
      {showcase.map(app => <li key={app.slug}><a href={"#showcase-" + app.slug}>{app.name[i]}</a></li>)}
    </ul>
    <ul className="app-showcase-entries">
      {showcase.map(app => {
        const path = "apps-art/showcase/" + app.slug + ".webp";
        const hasCapture = existsSync(join(process.cwd(), "public", path));
        return <li key={app.slug}>
          <article id={"showcase-" + app.slug} aria-labelledby={"title-" + app.slug} className="app-showcase-entry">
            <div className="app-showcase-copy">
              <p className="app-showcase-category">{app.category[i]}</p>
              <h2 id={"title-" + app.slug}>{app.name[i]}</h2>
              <p>{app.intro[i]}</p>
              <p className="app-showcase-state">{app.state[i]}</p>
              {app.more && <Link href={app.more.href}>{app.more.label[i]}</Link>}
              {byApp(app.slug) && <PolicyLinks lang={lang} slug={app.slug}/>}
            </div>
            {hasCapture ? <figure>
              <a href={assetPath(path)} aria-label={en ? "View " + app.name[i] + " image in full" : app.name[i] + " 화면 크게 보기"}>
                <img src={assetPath(path)} alt={app.alt[i]} loading="lazy" decoding="async" />
              </a>
              <figcaption>{app.evidence[i]}</figcaption>
            </figure> : <p className="app-showcase-missing">{en ? "No screen image available here yet." : "아직 보여드릴 화면 이미지가 없어요."}</p>}
          </article>
        </li>;
      })}
    </ul>
    <aside className="policy-extra-index" aria-labelledby="more-app-policy-title">
      <h2 id="more-app-policy-title">{en ? "Support and policies for more apps" : "그 밖의 앱 지원과 정책"}</h2>
      {policies.filter(app => !showcase.some(card => card.slug === app.slug)).map(app => <div key={app.slug}>
        <h3>{app.name[i]} <small>{app.category[i]}</small></h3><PolicyLinks lang={lang} slug={app.slug}/>
      </div>)}
    </aside>
  </section>;
}
