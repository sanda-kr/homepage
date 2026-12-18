import Link from "next/link";
import { notFound } from "next/navigation";
import { assetPath, CONTACT_EMAIL } from "@/lib/site";
import { appMetadata, mobileApp, mobileApps } from "@/lib/mobile-apps";
import { policyApp, policyApps } from "@/lib/app-policies";
import { PolicyAppInfo } from "@/components/PolicyAppViews";

type Props = { params: Promise<{slug:string}> };
export function generateStaticParams() { return [...mobileApps, ...policyApps].map(({slug})=>({slug})); }
export const dynamicParams = false;
export async function generateMetadata({params}:Props) {
  const slug = (await params).slug; const extra = policyApp(slug);
  if (extra) return appMetadata('/apps/'+slug+'/',extra.name,extra.intro);
  const app = mobileApp(slug); if (!app) notFound();
  return appMetadata('/apps/'+app.slug+'/',app.name,app.intro);
}
export default async function AppPage({params}:Props) {
  const slug = (await params).slug; const extra = policyApp(slug);
  if (extra) return <PolicyAppInfo app={extra}/>;
  const app = mobileApp(slug); if (!app) notFound();
  const path = '/apps/'+app.slug+'/';
  return <><Link className="mobile-back" href="/apps/">← 모바일 앱</Link>
    <div className="mobile-intro"><div><span>{app.category}</span><h1>{app.name}</h1><p>{app.intro}</p>{'download' in app && <a className="mobile-download" href={app.download}>Android 앱 다운로드</a>}</div>
      <img src={assetPath('/apps-art/'+app.slug+'.jpg')} alt={app.image} width="720" height="420"/></div>
    <div className="mobile-detail"><section><h2>주요 기능</h2><ul>{app.actions.map(action=><li key={action}>{action}</li>)}</ul></section>
    <section id="support"><h2>배포 및 지원</h2>{'download' in app
      ? <p>무료 · 버전 {app.version}. Android 7.0 이상 ARM 기기에서 APK 파일을 다운로드한 뒤 열어 설치하세요.</p>
      : <p>Android {app.version}은 사내 테스트판입니다. 공개 스토어 버전이 준비되면 이 페이지에서 안내합니다.</p>}
    {(app.slug === 'sanda-pocket' || app.slug === 'sanda-fourcut') && <p>iPhone용 앱을 로컬 시뮬레이터에서 실행했습니다. App Store 배포 일정은 이 페이지에서 안내합니다.</p>}
    <p><Link href={'/support/?app='+app.slug+'#report'}>문제 신고하기</Link></p>
    <p><a href={'mailto:'+CONTACT_EMAIL+'?subject='+encodeURIComponent(app.name+' 문의')}>{CONTACT_EMAIL}</a></p></section></div>
    <nav className="mobile-links" aria-label={app.name+' 정책'}><Link href={path+'terms/'}>이용약관</Link><Link href={path+'privacy/'}>개인정보 처리방침</Link><Link href="/support/">고객센터</Link></nav>
    {'gallery' in app ? <section aria-label="앱 실행 화면" className="native-gallery">
      {app.gallery.map(({ file, title, alt }) => <figure key={file}>
        <figcaption>{title}</figcaption>
        <a href={assetPath('/apps-art/'+file+'.webp')} aria-label={title+' 화면 크게 보기'}>
          <img src={assetPath('/apps-art/'+file+'.webp')} alt={alt} width="390" height="844" loading="lazy"/>
        </a>
      </figure>)}
    </section> : <figure className="mobile-example">
      <img src={assetPath('/apps-art/'+app.slug+'-screen.webp')} alt={app.screen} width="660" height="1174" loading="lazy"/>
      <figcaption>Android 실행 화면 · 앱에 포함된 예시 데이터</figcaption>
    </figure>}</>;
}
