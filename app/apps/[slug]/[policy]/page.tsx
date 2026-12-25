import Link from "next/link";
import { notFound } from "next/navigation";
import { COMPANY_LEGAL_NAME, CONTACT_EMAIL, absoluteUrl } from "@/lib/site";
import { appMetadata, mobileApp, mobileApps } from "@/lib/mobile-apps";
import { policyApp, policyApps, storeCommerce, STORE_TERMS } from "@/lib/app-policies";
import { PolicyAppDocument } from "@/components/PolicyAppViews";
import { AppPolicy, PolicyLinks, policyMetadata } from "@/components/AppPolicy";
import { byApp, isPolicy, policies, policyHref, policyKinds, thirdPartyLinks } from "@/lib/app-policy-registry";

const names = {terms:"이용약관", privacy:"개인정보 처리방침"} as const;
type Props = {params:Promise<{slug:string;policy:string}>};
export function generateStaticParams() {
  const legacy = [...mobileApps, ...policyApps].flatMap(({slug}) => Object.keys(names).map(policy => ({slug,policy})));
  const bilingual = policies.flatMap(({slug}) => policyKinds(slug).map(policy => ({slug,policy})));
  return [...new Map([...legacy, ...bilingual].map(route => [route.slug+"/"+route.policy, route])).values()];
}
export const dynamicParams = false;
/** Connect terms, support and deletion pages, and privacy for apps without an older Korean document, come from the bilingual registry. */
function registryRoute(slug:string, policy:string) {
  if (!byApp(slug) || !isPolicy(slug, policy)) return null;
  if (policy === "privacy" && (policyApp(slug) || mobileApp(slug))) return null;
  return policy;
}
async function details(params:Props["params"]) {
  const {slug,policy} = await params; const app=mobileApp(slug);
  if (!app || (policy !== 'terms' && policy !== 'privacy')) notFound();
  return {app, policy, title:names[policy], path:'/apps/'+slug+'/'};
}
function withEnglish<T extends {alternates?: unknown}>(meta:T, slug:string, policy:string):T {
  if (policy !== "privacy" || !byApp(slug)) return meta;
  return {...meta, alternates:{canonical:absoluteUrl('/apps/'+slug+'/privacy/'), languages:{ko:absoluteUrl(policyHref("ko",slug,"privacy")), en:absoluteUrl(policyHref("en",slug,"privacy"))}}};
}
export async function generateMetadata({params}:Props) {
  const raw = await params; const kind = registryRoute(raw.slug, raw.policy);
  if (kind) return policyMetadata("ko", raw.slug, kind);
  const extra = policyApp(raw.slug);
  if (extra && (raw.policy === 'terms' || raw.policy === 'privacy')) return withEnglish(appMetadata('/apps/'+extra.slug+'/'+raw.policy+'/',extra.name+' '+names[raw.policy],extra.name+' '+names[raw.policy]+'입니다.'), raw.slug, raw.policy);
  const {app,policy,title,path}=await details(params);return withEnglish(appMetadata(path+policy+'/',app.name+' '+title,app.name+' '+title+'입니다.'), app.slug, policy);
}
export default async function Policy({params}:Props) {
  const raw = await params; const kind = registryRoute(raw.slug, raw.policy);
  if (kind) return <AppPolicy lang="ko" slug={raw.slug} kind={kind}/>;
  const extra = policyApp(raw.slug);
  if (extra && (raw.policy === 'terms' || raw.policy === 'privacy')) return <PolicyAppDocument app={extra} policy={raw.policy}/>;
  const {app,policy,title,path}=await details(params);
  if (app.slug === 'sanda-fourcut' && policy === 'terms') {
    return <AppPolicy lang="ko" slug="posecut" kind="terms" alias={{ name: "산다네컷", targetHref: "/apps/posecut/terms/", targetName: "포즈컷" }} />;
  }
  const bilingual = policy === 'privacy' && Boolean(byApp(app.slug));
  // sanda-fourcut is the earlier internal name of Posecut (same bundle kr.sanda.fourcut).
  const commerce = storeCommerce(app.slug === 'sanda-fourcut' ? 'posecut' : app.slug);
  const thirdParty = <ul>{thirdPartyLinks.map(link => <li key={link.href}><a href={link.href} rel="noopener">{link.label[0]}</a></li>)}</ul>;
  return <article className="mobile-policy"><Link className="mobile-back" href={path}>← {app.name}</Link>
    <h1>{title}</h1>{bilingual ? <><Link href={policyHref('en',app.slug,'privacy')} hrefLang="en" lang="en">English</Link><PolicyLinks lang="ko" slug={app.slug} current="privacy"/></> : app.slug === 'sanda-fourcut' && <nav className="policy-card-links" aria-label="산다네컷 정책"><Link href="/apps/sanda-fourcut/terms/">이용약관</Link><Link aria-current="page" href="/apps/sanda-fourcut/privacy/">개인정보 처리방침</Link><Link href="/apps/posecut/terms/">포즈컷 이용약관</Link><Link href="/apps/posecut/support/">고객지원</Link><Link href="/apps/posecut/data-deletion/">데이터 삭제 안내</Link></nav>}<p>{app.name} {'download' in app ? app.version : '비공개 개발판'} · 2026년 12월 22일 시행</p>
    {app.slug === 'sanda-fourcut' && policy === 'privacy' ? <>
      <h2>사진 촬영과 편집</h2><p>카메라 권한을 허용하면 네컷에 사용할 사진을 촬영합니다. 기기의 사진 선택기를 통해 직접 고른 사진도 사용할 수 있습니다. 촬영본과 편집용 사본, 밝기·색감 처리는 기기 안에서 관리합니다. 회사 서버로 사진을 전송하거나 얼굴 인식 프로필을 만들지 않습니다.</p>
      <h2>사진 저장과 공유</h2><p>저장을 선택하면 완성한 JPEG가 기기의 사진 보관함에 추가됩니다. 공유를 선택하면 기기의 공유 메뉴에서 직접 고른 앱에 완성 사진을 전달합니다. 기기의 사진 백업·동기화 설정과 공유 대상 서비스의 정책이 각 사본에 적용됩니다.</p>
      <h2>권한과 삭제</h2><p>카메라·사진 권한은 기기 설정에서 변경할 수 있습니다. 앱의 로컬 데이터는 기기에서 앱과 데이터를 삭제해 지울 수 있습니다. 사진 보관함에 저장했거나 공유한 사본은 해당 보관함이나 앱에서 별도로 삭제해 주세요.</p>
      <h2>광고·결제와 외부 서비스</h2><p>사내 테스트판은 회원 가입, 광고, 스토어 결제를 사용하지 않습니다.</p>{commerce.map(t => <p key={t}>{t}</p>)}{thirdParty}
      <h2>문의</h2><p>이메일 문의 시 회신 주소와 직접 보낸 내용을 답변에 사용합니다. 사진 첨부 없이 문의할 수 있으며, 보관된 문의의 삭제를 요청할 수 있습니다.</p>
    </> : app.slug === 'sanda-pocket' && policy === 'privacy' ? <>
      <h2>기기에 보관하는 자료</h2><p>묶음 이름, 파일 주소와 출처, 파일 이름, 전송 상태와 받은 파일을 기기에 저장합니다. 회원가입 없이 사용할 수 있습니다.</p>
      <h2>주소를 열거나 파일을 받을 때</h2><p>기기에서 입력한 주소의 서버에 직접 연결합니다. 해당 사이트와 그 페이지가 불러오는 외부 서비스는 IP 주소, 요청한 경로, 접속 시각 등 통신에 필요한 정보를 받을 수 있습니다. 예제 페이지와 예제 파일은 회사의 GitHub Pages에서 제공합니다.</p>
      <h2>외부 공유와 삭제</h2><p>공유 메뉴에서 선택한 앱으로 해당 파일이 전달됩니다. 보관함에서 파일을 삭제하거나 기기에서 앱과 데이터를 삭제할 수 있습니다. 다른 앱으로 공유한 사본은 그 앱에서 관리해 주세요.</p>
      <h2>광고·결제와 외부 서비스</h2>{commerce.map(t => <p key={t}>{t}</p>)}{thirdParty}
      <h2>문의</h2><p>이메일 문의 시 보내신 회신 주소와 내용은 문의 처리에 사용합니다. 보관된 문의의 열람·정정·삭제를 요청할 수 있습니다.</p>
    </> : policy==='privacy' ? <>
      <h2>기기에 저장하는 정보</h2><p>사용자의 기기에 저장하는 항목은 {app.records}입니다. 이 버전은 회원가입을 요구하지 않으며, 입력한 기록을 산다 서버로 전송하지 않습니다. 지원이나 문의를 이용할 때 보내는 내용은 별도로 처리합니다.</p>
      <h2>광고·결제와 외부 서비스</h2>{commerce.map(t => <p key={t}>{t}</p>)}{thirdParty}<p>앱 안내 링크를 누르면 기기의 브라우저가 회사 홈페이지를 엽니다.</p>
      {'download' in app && <><h2>직접 내보낸 장부</h2><p>장부를 내보내면 계좌와 거래가 포함됩니다. 공유 대상은 직접 선택하며, 사본은 선택한 앱이나 서비스에서 관리합니다.</p></>}
      <h2>기록 삭제와 기기 변경</h2><p>기기의 앱 데이터 삭제 또는 앱 제거로 앱의 로컬 저장소를 지울 수 있습니다. 운영체제가 보관하는 기기 백업과 직접 내보낸 사본은 해당 기기 또는 보관 서비스에서 별도로 관리해 주세요.</p>
      <h2>문의와 개인정보 요청</h2><p>이메일로 문의하면 회신 주소와 직접 작성한 내용을 문의 처리에 사용합니다. 실제 지출 내역, 참여자 이름 등 개인 기록은 보내지 않아도 됩니다. 보관된 문의의 열람·정정·삭제를 요청할 수 있습니다.</p>
    </> : <>
      <h2>제공 서비스</h2><p>{COMPANY_LEGAL_NAME}가 제공하는 {app.name}은 {app.category}에 사용하는 모바일 앱입니다. {'download' in app ? 'Android '+app.version+'을 무료로 사용할 수 있습니다.' : '현재 비공개 개발판은 무료로 사용할 수 있습니다.'}</p>
      <h2>사용과 기록 관리</h2><p>{app.limitation} {app.slug === 'sanda-fourcut' ? '완성 사진을 보관할 때에는 기기의 사진첩에서 저장 여부를 확인해 주세요.' : app.slug === 'sanda-pocket' ? '공유하기 전에 배포자의 이용 조건과 파일에 담긴 개인정보를 확인해 주세요.' : '입력한 기록을 공유할 때는 함께 포함된 다른 사람의 정보를 확인해 주세요.'}</p>
      <h2>{STORE_TERMS.h}</h2>{STORE_TERMS.p.map(t => <p key={t}>{t}</p>)}
      <h2>업데이트</h2><p>새 버전의 설치 안내는 앱 안내 페이지에서 확인할 수 있습니다. 기기 변경이나 앱 삭제 전에 필요한 기록을 별도로 보관해 주세요. 약관과 배포 상태의 변경은 앱 안내 페이지에 게시합니다.</p>
    </>}
    <h2>운영자 연락처</h2><p>{COMPANY_LEGAL_NAME} · <a href={'mailto:'+CONTACT_EMAIL}>{CONTACT_EMAIL}</a></p>
  </article>;
}
