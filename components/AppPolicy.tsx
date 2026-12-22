import Link from "next/link";
import type { Metadata } from "next";
import { COMPANY_LEGAL_NAME, CONTACT_EMAIL, absoluteUrl } from "@/lib/site";
import {
  POLICY_EFFECTIVE, byApp, commerceText, policyHref, policyKinds, policyLabels, thirdPartyLinks,
  type PolicyKind, type PolicyLang,
} from "@/lib/app-policy-registry";
import { appPath, landing } from "@/lib/app-landing";
import { supportApps } from "@/lib/support";
import "./app-policy.css";

const descriptions: Record<PolicyKind, readonly [string, string]> = {
  privacy: ["의 개인정보 처리방침입니다. 기기에 저장하는 정보, 광고·결제와 외부 서비스, 권한을 안내합니다.",
    " privacy policy: what is stored on your device, ads and purchases, third-party services and permissions."],
  support: ["의 고객지원 안내입니다. 문의 전에 확인할 내용과 문의 방법을 안내합니다.",
    " support: what to check first and how to contact us."],
  "data-deletion": ["의 데이터 삭제 안내입니다. 앱 안의 기록과 사본을 지우는 방법을 안내합니다.",
    " data deletion: how to remove records in the app and any copies."],
};

/** Indexable like the existing policy pages, so store and consent crawlers can read them. */
export function policyMetadata(lang: PolicyLang, slug: string, kind: PolicyKind): Metadata {
  const app = byApp(slug);
  if (!app) return {};
  const i = lang === "en" ? 1 : 0;
  const title = app.name[i] + " " + policyLabels[kind][i];
  const description = app.name[i] + descriptions[kind][i];
  const url = absoluteUrl(policyHref(lang, slug, kind));
  return {
    title, description,
    alternates: {
      canonical: url,
      languages: { ko: absoluteUrl(policyHref("ko", slug, kind)), en: absoluteUrl(policyHref("en", slug, kind)) },
    },
    openGraph: {
      title: title + " | SANDA INC", description, url, locale: lang === "en" ? "en_US" : "ko_KR",
      images: [{ url: absoluteUrl("/opengraph-image/sanda-inc.png"), width: 1200, height: 630, alt: "SANDA INC · 주식회사 산다" }],
    },
  };
}

export function PolicyLinks({ lang, slug, current }: { lang: PolicyLang; slug: string; current?: PolicyKind }) {
  const en = lang === "en";
  return <nav className="policy-card-links" aria-label={en ? "App support and policies" : "앱 지원 및 정책"}>{policyKinds.map(kind =>
    <Link aria-current={kind === current ? "page" : undefined} href={policyHref(lang, slug, kind)} key={kind}>{policyLabels[kind][en ? 1 : 0]}</Link>,
  )}</nav>;
}

export function AppPolicy({ lang, slug, kind }: { lang: PolicyLang; slug: string; kind: PolicyKind }) {
  const app = byApp(slug);
  if (!app) return null;
  const en = lang === "en";
  const i = en ? 1 : 0;
  const other = en ? "ko" : "en";
  const P = ({ items }: { items: readonly (readonly [string, string])[] }) => <>{items.map(t => <p key={t[i]}>{t[i]}</p>)}</>;
  return <article className="policy-sheet" lang={lang}>
    <div className="policy-sheet-top">
      <Link href={en ? "/en/apps/" : "/apps/"}>{en ? "← All SANDA apps" : "← 산다 앱 전체"}</Link>
      {landing(slug) && <Link href={appPath(lang, slug)}>{en ? "About " + app.name[1] : app.name[0] + " 소개"}</Link>}
      <Link href={policyHref(other, slug, kind)} hrefLang={other} lang={other}>{other === "en" ? "English" : "한국어"}</Link>
    </div>
    <header className="policy-sheet-head">
      <div className="policy-sheet-name">{app.name[i]} · {app.category[i]}</div>
      <h1>{policyLabels[kind][i]}</h1>
      <p>{en ? "Effective " + POLICY_EFFECTIVE[1] : POLICY_EFFECTIVE[0] + " 시행"} · {COMPANY_LEGAL_NAME}{en ? " (SANDA INC)" : ""}</p>
    </header>
    <PolicyLinks lang={lang} slug={slug} current={kind} />
    <section className="policy-sheet-body">
      {kind === "privacy" ? <>
        <h2>{en ? "Information the app handles" : "앱이 다루는 정보"}</h2><P items={app.data} />
        <h2>{en ? "Permissions and network" : "권한과 네트워크"}</h2><P items={app.permissions} />
        <h2>{en ? "Advertising, purchases and third-party services" : "광고·결제와 외부 서비스"}</h2><P items={commerceText(app)} />
        {app.commerce.kind === "store" && <ul>{thirdPartyLinks.map(link =>
          <li key={link.href}><a href={link.href} rel="noopener">{link.label[i]}</a></li>)}</ul>}
        <h2>{en ? "Deleting your data" : "기록 삭제"}</h2><P items={app.deletion} />
        <h2>{en ? "Children" : "아동의 개인정보"}</h2>
        <p>{app.children?.[i] ?? (en ? "The app is not directed at children under 13 and does not knowingly collect their personal information."
          : "이 앱은 만 14세 미만 아동을 대상으로 하지 않으며 아동의 개인정보를 알면서 수집하지 않습니다.")}</p>
        <h2>{en ? "Changes and your rights" : "변경과 이용자의 권리"}</h2>
        <p>{en ? "We post changes to this policy on this page. You can ask to access, correct or delete any support messages we hold by emailing us."
          : "방침이 바뀌면 이 페이지에 게시합니다. 회사가 보관한 문의 내용의 열람·정정·삭제는 이메일로 요청할 수 있습니다."}</p>
      </> : kind === "support" ? <>
        <h2>{en ? "Before contacting support" : "문의하기 전에"}</h2><P items={app.support} />
        <h2>{en ? "What to include" : "문의에 포함할 정보"}</h2>
        <p>{en ? "Tell us your app version, device model, OS version and what happened. Do not include passwords, ID documents, private records or original files."
          : "앱 버전, 기기 모델, OS 버전, 문제 상황을 적어 주세요. 비밀번호나 신분증, 사적인 기록, 원본 파일은 보내지 마세요."}</p>
        {app.commerce.kind === "store" && <><h2>{en ? "Purchases and restore" : "구매와 복원"}</h2>
          <p>{en ? "Where purchases are available, use Restore purchases in the app after reinstalling or changing devices with the same store account. Refunds follow the App Store or Google Play refund process."
            : "구매를 제공하는 빌드에서는 앱을 다시 설치하거나 기기를 바꾼 뒤 같은 스토어 계정으로 앱의 ‘구매 복원’을 눌러 주세요. 환불은 App Store 또는 Google Play의 환불 절차를 따릅니다."}</p></>}
        {supportApps.some(item => item.slug === slug) &&
          <p><Link href={"/support/?app=" + slug + "#report"}>{en ? "Report a problem (Korean form)" : "문제 신고하기"}</Link></p>}
      </> : <>
        <h2>{en ? "Remove data in this app" : "이 앱에서 사용한 데이터 지우기"}</h2><P items={app.deletion} />
        <h2>{en ? "Copies and support messages" : "사본과 문의 내용"}</h2>
        <p>{en ? "Clearing app storage does not remove copies you saved or shared elsewhere. SANDA does not keep your in-app records on a server, so there is no account to delete. To delete a support message you sent us, email us."
          : "앱 저장소를 지워도 따로 저장하거나 공유한 사본은 남을 수 있습니다. 회사는 앱 안의 기록을 서버에 보관하지 않으므로 삭제할 계정이 없습니다. 이전에 보낸 문의 내용의 삭제는 이메일로 요청해 주세요."}</p>
        {app.commerce.kind === "store" && <p>{en ? "Purchase records are kept by the App Store, Google Play and RevenueCat under their own policies; deleting app data does not cancel a purchase."
          : "구매 기록은 App Store, Google Play, RevenueCat이 각자의 정책에 따라 보관하며, 앱 데이터를 지워도 구매가 취소되지 않습니다."}</p>}
      </>}
      {app.notice && <><h2>{en ? "Notices" : "고지"}</h2><P items={app.notice} /></>}
      <h2>{en ? "Contact" : "연락처"}</h2>
      <p>{en ? "We use your reply address and the content you choose to send only to handle your request." : "회신 주소와 직접 보낸 내용은 문의를 처리하는 데에만 사용합니다."}</p>
      <p>{COMPANY_LEGAL_NAME} · <a href={"mailto:" + CONTACT_EMAIL + "?subject=" + encodeURIComponent(app.name[i] + " " + policyLabels[kind][i])}>{CONTACT_EMAIL}</a></p>
    </section>
  </article>;
}
