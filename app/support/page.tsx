import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import SupportForm from "@/components/SupportForm";
import { appMetadata } from "@/lib/mobile-apps";
import { CONTACT_EMAIL } from "@/lib/site";
import { supportApps } from "@/lib/support";
import "../apps/mobile.css";
import "./support.css";

export const metadata = appMetadata("/support/", "고객센터", "산다 앱의 도움말, 이용약관과 개인정보 처리방침을 찾고 버그나 문의를 보내세요.");

const faq = [
  { q: "신고하면 답변을 받을 수 있나요?", a: "신고 양식은 이름이나 연락처를 받지 않아 개별 답변을 드리기 어려워요. 답변이 필요하면 접수 후 보이는 접수번호와 함께 " + CONTACT_EMAIL + "로 메일을 보내 주세요." },
  { q: "제 앱 기록도 함께 전송되나요?", a: "전송되지 않아요. 이 양식에 직접 적은 내용만 회사로 전달됩니다. 앱이 어떤 정보를 어디에 저장하는지는 각 앱의 개인정보 처리방침에서 확인할 수 있어요." },
  { q: "앱에 저장된 기록을 지워 달라고 요청할 수 있나요?", a: "기기에만 저장하는 앱의 기록은 회사가 볼 수도, 대신 지울 수도 없어요. 앱 안의 삭제 기능을 쓰거나 앱을 삭제해 주세요. 방법은 앱별 개인정보 처리방침에 있어요." },
  { q: "보낸 신고 내용을 지우고 싶어요.", a: "접수번호와 함께 " + CONTACT_EMAIL + "로 요청해 주세요. 확인 후 삭제합니다." },
  { q: "앱 버전은 어디서 확인하나요?", a: "Android는 기기 설정의 애플리케이션 메뉴에서 앱 이름을 누르면 아래쪽에 버전이 보여요. 찾기 어려우면 비워 두셔도 돼요." },
];

export default function SupportPage() {
  const withPages = supportApps.filter(a => a.pages);
  return <>
    <SiteHeader />
    <main className="mobile-pages support-page" id="main-content"><div className="shell">
      <header className="support-hero">
        <h1>고객센터</h1>
        <p>앱을 쓰다 막히거나 오류가 생기면 알려 주세요. 보내 주신 내용은 담당자에게 바로 전달됩니다.</p>
        <nav aria-label="고객센터 바로가기" className="support-jump"><a href="#report">문제 신고하기</a><a href="#apps">앱별 안내와 정책</a><a href="#faq">자주 묻는 질문</a></nav>
      </header>

      <section id="report" className="support-section" aria-labelledby="report-title">
        <h2 id="report-title">문제 신고와 문의</h2>
        <SupportForm apps={supportApps} />
      </section>

      <section id="apps" className="support-section" aria-labelledby="apps-title">
        <h2 id="apps-title">앱별 안내와 정책</h2>
        <ul className="support-apps">{withPages.map(a => <li key={a.slug}>
          <Link className="support-app-name" href={"/apps/" + a.slug + "/"}>{a.name}</Link>
          <span className="support-app-links"><Link href={"/apps/" + a.slug + "/terms/"}>이용약관</Link><Link href={"/apps/" + a.slug + "/privacy/"}>개인정보 처리방침</Link></span>
        </li>)}</ul>
        <p className="support-hint">개발 중인 다른 앱은 <Link href="/apps/">모바일 앱</Link>에서 소개를 볼 수 있어요. 공개 설치본이 생기면 정책 페이지를 함께 게시합니다.</p>
      </section>

      <section id="faq" className="support-section policy-app-faq" aria-labelledby="faq-title">
        <h2 id="faq-title">자주 묻는 질문</h2>
        {faq.map(f => <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>)}
      </section>

      <section className="support-section support-privacy" aria-labelledby="privacy-title">
        <h2 id="privacy-title">신고 내용의 처리</h2>
        <p>받는 항목은 고른 앱, 신고 유형, 제목, 내용, 재현 방법, 앱 버전, 기기와 OS입니다. 오류를 확인하고 앱을 고치는 데에만 사용합니다.</p>
        <p>내용은 Vercel Inc.가 운영하는 중계 서버를 거쳐 회사 내부 업무용 Discord(Discord Inc.) 채널로 전달됩니다. 두 회사의 서버는 미국 등 국외에 있을 수 있습니다. 보내기 전에 이메일·전화번호·주민등록번호·카드번호 형태의 글자와 링크의 쿼리 문자열을 가리며, 중계 서버는 신고 내용을 따로 저장하지 않습니다.</p>
        <p>중계 서버는 반복 전송을 막으려고 IP 주소를 잠시 사용하며, 서버 운영사의 접속 기록에는 IP 주소 같은 통신 정보가 남을 수 있습니다. 신고 내용은 처리에 필요한 동안 보관하며, 접수번호로 삭제를 요청할 수 있습니다.</p>
      </section>
    </div></main>
    <SiteFooter />
  </>;
}
