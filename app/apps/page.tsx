import Link from "next/link";
import AppShowcase from "@/components/AppShowcase";
import { assetPath } from "@/lib/site";
import { appMetadata, mobileApps } from "@/lib/mobile-apps";

export const metadata = appMetadata("/apps/", "모바일 앱", "산다에서 만든 모바일 앱의 소개, 화면과 제공 상태를 확인하세요.");

export default function AppsPage() {
  return <>
    <AppShowcase lang="ko" />
    <section className="app-showcase-existing" aria-labelledby="mobile-app-support">
      <h2 id="mobile-app-support">기존 앱 이용 및 지원</h2>
      <div className="mobile-cards">{mobileApps.map(app =>
        <Link className="mobile-card" key={app.slug} href={'/apps/'+app.slug+'/'}>
          <img src={assetPath('/apps-art/'+app.slug+'.jpg')} alt={app.image} width="720" height="340" loading="lazy"/>
          <div><span>{app.category}</span><h3>{app.name}</h3><p>{app.intro}</p></div>
        </Link>)}</div>
    </section>
  </>;
}
