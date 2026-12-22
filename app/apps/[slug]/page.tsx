import Link from "next/link";
import { notFound } from "next/navigation";
import { assetPath, CONTACT_EMAIL } from "@/lib/site";
import { appMetadata, mobileApp, mobileApps, type MobileApp } from "@/lib/mobile-apps";
import { policyApp, policyApps, type PolicyApp } from "@/lib/app-policies";
import { landing, landings } from "@/lib/app-landing";
import { AppLandingPage, appLandingMetadata } from "@/components/AppLanding";

type Props = { params: Promise<{slug:string}> };
export function generateStaticParams() {
  return [...new Set([...landings, ...mobileApps, ...policyApps].map(({slug}) => slug))].map(slug => ({slug}));
}
export const dynamicParams = false;
export async function generateMetadata({params}:Props) {
  const slug = (await params).slug;
  if (landing(slug)) return appLandingMetadata("ko", slug);
  const app = mobileApp(slug); if (!app) notFound();
  return appMetadata('/apps/'+app.slug+'/',app.name,app.intro);
}

/** Screens and older Korean terms that predate the landing pages. */
function MobileExtras({app}:{app:MobileApp}) {
  const path = '/apps/'+app.slug+'/';
  return <section className="landing-legacy" aria-labelledby="legacy-title">
    <h2 id="legacy-title">앱 화면과 배포 안내</h2>
    {'download' in app
      ? <p>무료 · 버전 {app.version}. Android 7.0 이상 ARM 기기에서 APK 파일을 다운로드한 뒤 열어 설치하세요.</p>
      : <p>Android {app.version}은 사내 테스트판입니다. 공개 스토어 버전이 준비되면 이 페이지에서 안내합니다.</p>}
    {'gallery' in app ? <div aria-label="앱 실행 화면" className="native-gallery">
      {app.gallery.map(({ file, title, alt }) => <figure key={file}>
        <figcaption>{title}</figcaption>
        <a href={assetPath('/apps-art/'+file+'.webp')} aria-label={title+' 화면 크게 보기'}>
          <img src={assetPath('/apps-art/'+file+'.webp')} alt={alt} width="390" height="844" loading="lazy"/>
        </a>
      </figure>)}
    </div> : <figure className="mobile-example">
      <img src={assetPath('/apps-art/'+app.slug+'-screen.webp')} alt={app.screen} width="660" height="1174" loading="lazy"/>
      <figcaption>Android 실행 화면 · 앱에 포함된 예시 데이터</figcaption>
    </figure>}
    <nav className="mobile-links" aria-label={app.name+' 약관'}><Link href={path+'terms/'}>이용약관</Link><Link href={path+'privacy/'}>개인정보 처리방침(이전 문서)</Link><Link href={'/support/?app='+app.slug+'#report'}>문제 신고하기</Link></nav>
  </section>;
}

function PolicyExtras({app}:{app:PolicyApp}) {
  const path = "/apps/" + app.slug + "/";
  return <section className="landing-legacy" aria-labelledby="legacy-title">
    <h2 id="legacy-title">앱 화면과 추가 질문</h2>
    <p className="policy-app-status">{app.status}, 버전 {app.version}</p>
    <figure className="mobile-example">
      <img src={assetPath(app.hero.file)} alt={app.hero.alt} width="589" height="1280" loading="lazy"/>
      <figcaption>{app.hero.caption}</figcaption>
    </figure>
    <div className="landing-faq">{app.faq.map(f => <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>)}</div>
    <nav className="mobile-links" aria-label={app.name + " 약관"}><Link href={path + "terms/"}>이용약관</Link><Link href={'/support/?app='+app.slug+'#report'}>문제 신고하기</Link></nav>
  </section>;
}

/** sanda-fourcut is Posecut's earlier internal name; its page stays for existing links. */
function LegacyOnly({app}:{app:MobileApp}) {
  const path = '/apps/'+app.slug+'/';
  return <><Link className="mobile-back" href="/apps/">← 모바일 앱</Link>
    <div className="mobile-intro"><div><span>{app.category}</span><h1>{app.name}</h1><p>{app.intro}</p>
      <p>산다네컷은 <Link href="/apps/posecut/">포즈컷</Link>의 이전 이름입니다.</p></div>
      <img src={assetPath('/apps-art/'+app.slug+'.jpg')} alt={app.image} width="720" height="420"/></div>
    <div className="mobile-detail"><section><h2>주요 기능</h2><ul>{app.actions.map(action=><li key={action}>{action}</li>)}</ul></section>
    <section id="support"><h2>배포 및 지원</h2><p>Android {app.version}은 사내 테스트판입니다.</p>
    <p><Link href={'/support/?app='+app.slug+'#report'}>문제 신고하기</Link></p>
    <p><a href={'mailto:'+CONTACT_EMAIL+'?subject='+encodeURIComponent(app.name+' 문의')}>{CONTACT_EMAIL}</a></p></section></div>
    <nav className="mobile-links" aria-label={app.name+' 정책'}><Link href={path+'terms/'}>이용약관</Link><Link href={path+'privacy/'}>개인정보 처리방침</Link><Link href="/support/">고객센터</Link></nav>
    {'gallery' in app && <MobileExtras app={app}/>}</>;
}

export default async function AppPage({params}:Props) {
  const slug = (await params).slug;
  const mobile = mobileApp(slug); const extra = policyApp(slug);
  if (landing(slug)) return <AppLandingPage lang="ko" slug={slug}>
    {mobile ? <MobileExtras app={mobile}/> : extra ? <PolicyExtras app={extra}/> : null}
  </AppLandingPage>;
  if (!mobile) notFound();
  return <LegacyOnly app={mobile}/>;
}
