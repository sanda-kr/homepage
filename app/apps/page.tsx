import Link from "next/link";
import { assetPath } from "@/lib/site";
import { appMetadata, mobileApps } from "@/lib/mobile-apps";

export const metadata = appMetadata("/apps/", "모바일 앱", "산다 모바일 앱의 기능, 이용약관, 개인정보 처리방침과 지원 안내입니다.");
export default function AppsPage() {
  return <><h1>산다 모바일 앱</h1><div className="mobile-cards">{mobileApps.map(app =>
    <Link className="mobile-card" key={app.slug} href={'/apps/'+app.slug+'/'}>
      <img src={assetPath('/apps-art/'+app.slug+'.jpg')} alt={app.image} width="720" height="340"/>
      <div><span>{app.category}</span><h2>{app.name}</h2><p>{app.intro}</p></div>
    </Link>)}</div></>;
}
