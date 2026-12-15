import Link from "next/link";
import { notFound } from "next/navigation";
import { COMPANY_LEGAL_NAME, CONTACT_EMAIL } from "@/lib/site";
import { appMetadata, mobileApp, mobileApps } from "@/lib/mobile-apps";

const names = {terms:"이용약관", privacy:"개인정보 처리방침"} as const;
type Props = {params:Promise<{slug:string;policy:string}>};
export function generateStaticParams() { return mobileApps.flatMap(({slug}) => Object.keys(names).map(policy => ({slug,policy}))); }
export const dynamicParams = false;
async function details(params:Props["params"]) {
  const {slug,policy} = await params; const app=mobileApp(slug);
  if (!app || (policy !== 'terms' && policy !== 'privacy')) notFound();
  return {app, policy, title:names[policy], path:'/apps/'+slug+'/'};
}
export async function generateMetadata({params}:Props) {
  const {app,policy,title,path}=await details(params);return appMetadata(path+policy+'/',app.name+' '+title,app.name+' '+title+'입니다.');
}
export default async function Policy({params}:Props) {
  const {app,policy,title,path}=await details(params);
  return <article className="mobile-policy"><Link className="mobile-back" href={path}>← {app.name}</Link>
    <h1>{title}</h1><p>{app.name} {'download' in app ? app.version : '비공개 개발판'} · 2026년 12월 15일 시행</p>
    {policy==='privacy' ? <>
      <h2>기기에 저장하는 정보</h2><p>사용자의 기기에 저장하는 항목은 {app.records}입니다. 이 버전은 회원가입을 요구하지 않으며, 입력한 기록을 산다 서버로 전송하지 않습니다. 지원이나 문의를 이용할 때 보내는 내용은 별도로 처리합니다.</p>
      <h2>광고·결제와 외부 서비스</h2><p>이 버전에서는 광고 요청과 스토어 결제를 실행하지 않습니다. 앱 안내 링크를 누르면 기기의 브라우저가 회사 홈페이지를 엽니다.</p>
      {'download' in app && <><h2>직접 내보낸 장부</h2><p>장부를 내보내면 계좌와 거래가 포함됩니다. 공유 대상은 직접 선택하며, 사본은 선택한 앱이나 서비스에서 관리합니다.</p></>}
      <h2>기록 삭제와 기기 변경</h2><p>기기의 앱 데이터 삭제 또는 앱 제거로 앱의 로컬 저장소를 지울 수 있습니다. 운영체제가 보관하는 기기 백업과 직접 내보낸 사본은 해당 기기 또는 보관 서비스에서 별도로 관리해 주세요.</p>
      <h2>문의와 개인정보 요청</h2><p>이메일로 문의하면 회신 주소와 직접 작성한 내용을 문의 처리에 사용합니다. 실제 지출 내역, 참여자 이름 등 개인 기록은 보내지 않아도 됩니다. 보관된 문의의 열람·정정·삭제를 요청할 수 있습니다.</p>
    </> : <>
      <h2>제공 서비스</h2><p>{COMPANY_LEGAL_NAME}가 제공하는 {app.name}은 {app.category}에 사용하는 모바일 앱입니다. {'download' in app ? 'Android '+app.version+'을 무료로 사용할 수 있습니다.' : '현재 비공개 개발판은 무료로 사용할 수 있습니다.'}</p>
      <h2>사용과 기록 관리</h2><p>{app.limitation} 입력한 기록을 공유할 때는 함께 포함된 다른 사람의 정보를 확인해 주세요.</p>
      <h2>업데이트</h2><p>새 버전의 설치 안내는 앱 안내 페이지에서 확인할 수 있습니다. 기기 변경이나 앱 삭제 전에 필요한 기록을 별도로 보관해 주세요. 약관과 배포 상태의 변경은 앱 안내 페이지에 게시합니다.</p>
    </>}
    <h2>운영자 연락처</h2><p>{COMPANY_LEGAL_NAME} · <a href={'mailto:'+CONTACT_EMAIL}>{CONTACT_EMAIL}</a></p>
  </article>;
}
