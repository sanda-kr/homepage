import Link from "next/link";
import type { Metadata } from "next";
import { COMPANY_LEGAL_NAME, COMPANY_NAME, CONTACT_EMAIL, absoluteUrl } from "@/lib/site";
import {
  POLICY_EFFECTIVE, byApp, commerceText, policyHref, policyKinds, policyLabels, thirdPartyLinks,
  type PolicyKind, type PolicyLang,
} from "@/lib/app-policy-registry";
import { buildTermsDocument, termsProfile } from "@/lib/app-terms";
import { appPath, landing } from "@/lib/app-landing";
import { supportApps } from "@/lib/support";
import "./app-policy.css";

const descriptions: Record<PolicyKind, readonly [string, string]> = {
  terms: ["의 공식 이용약관입니다. 서비스 범위, 광고·결제 및 환불 조건, 데이터 저장, 도메인별 고지와 이용자 권리를 안내합니다.",
    " Terms of Use cover service scope, ads and purchase/refund conditions, local data handling, domain notices, and user rights."],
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
  const profile = kind === "terms" ? termsProfile(slug) : undefined;
  const description = profile
    ? (lang === "en" ? profile.purpose[1] : profile.purpose[0])
    : app.name[i] + descriptions[kind][i];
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
  return <nav className="policy-card-links" aria-label={en ? "App support and policies" : "앱 지원 및 정책"}>{policyKinds(slug).map(kind =>
    <Link aria-current={kind === current ? "page" : undefined} href={policyHref(lang, slug, kind)} key={kind}>{policyLabels[kind][en ? 1 : 0]}</Link>,
  )}</nav>;
}

function TermsDocumentBody({ lang, slug }: { lang: PolicyLang; slug: string }) {
  const doc = buildTermsDocument(slug, lang);
  if (!doc) return null;
  const en = lang === "en";
  return <>
    <aside className="terms-special-notice" aria-labelledby="terms-domain-notice">
      <h2 id="terms-domain-notice">{doc.domainSpecialTitle}</h2>
      {doc.domainSpecialClauses.map(clause => <p key={clause}>{clause}</p>)}
    </aside>

    {doc.articles.map(article => (
      <section className="terms-article" id={`article-${article.number}`} key={article.number}>
        <h2>{article.title}</h2>
        {article.paragraphs.map(text => <p key={text}>{text}</p>)}
        {article.bullets && <ul>{article.bullets.map(item => <li key={item}>{item}</li>)}</ul>}
        {article.links && <ul className="terms-links">
          {article.links.map(link => (
            <li key={link.href}>
              {link.external
                ? <a href={link.href} rel="noopener">{link.label}</a>
                : <Link href={link.href}>{link.label}</Link>}
            </li>
          ))}
        </ul>}
        {article.number === 22 && (
          <div className="terms-revision-wrap">
            <table className="terms-revision-table">
              <thead>
                <tr>
                  <th scope="col">{en ? "Version" : "버전"}</th>
                  <th scope="col">{en ? "Date" : "일자"}</th>
                  <th scope="col">{en ? "Summary of Changes" : "주요 제·개정 내용"}</th>
                </tr>
              </thead>
              <tbody>
                {doc.revisions.map(rev => (
                  <tr key={rev.version + rev.date}>
                    <td>{rev.version}</td>
                    <td>{rev.date}</td>
                    <td>{rev.summary}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    ))}
  </>;
}

export type PolicyAliasNotice = {
  name: string;
  targetHref: string;
  targetName: string;
};

export function AppPolicy({
  lang,
  slug,
  kind,
  alias,
}: {
  lang: PolicyLang;
  slug: string;
  kind: PolicyKind;
  alias?: PolicyAliasNotice;
}) {
  const app = byApp(slug);
  if (!app) return null;
  const en = lang === "en";
  const i = en ? 1 : 0;
  const other = en ? "ko" : "en";
  const termsDoc = kind === "terms" ? buildTermsDocument(slug, lang) : null;
  const backHref = landing(slug) ? appPath(lang, slug) : slug === "highland" ? "/projects/highland/" : null;
  const backLabel = slug === "highland"
    ? (en ? "About Highland" : "하이랜드 소개")
    : (en ? "About " + app.name[1] : app.name[0] + " 소개");
  const P = ({ items }: { items: readonly (readonly [string, string])[] }) => <>{items.map(t => <p key={t[i]}>{t[i]}</p>)}</>;
  return <article className="policy-sheet" lang={lang}>
    <div className="policy-sheet-top">
      <Link href={en ? "/en/apps/" : "/apps/"}>{en ? "← All SANDA apps" : "← 산다 앱 전체"}</Link>
      {backHref && <Link href={backHref}>{backLabel}</Link>}
      <Link href={policyHref(other, slug, kind)} hrefLang={other} lang={other}>{other === "en" ? "English" : "한국어"}</Link>
    </div>
    {alias && (
      <p className="terms-alias-banner">
        {alias.name}은 <Link href={alias.targetHref}>{alias.targetName}</Link>의 이전 내부 이름(동일 번들)이며, 본 약관은 {alias.targetName} 이용약관과 동일하게 적용됩니다.
      </p>
    )}
    <header className="policy-sheet-head">
      <div className="policy-sheet-name">{app.name[i]} · {app.category[i]}</div>
      <h1>{kind === "terms" ? `${app.name[i]} ${policyLabels[kind][i]}` : policyLabels[kind][i]}</h1>
      {termsDoc
        ? <p>{termsDoc.version} · {termsDoc.effective} · {COMPANY_LEGAL_NAME} ({COMPANY_NAME})</p>
        : <p>{en ? "Effective " + POLICY_EFFECTIVE[1] : POLICY_EFFECTIVE[0] + " 시행"} · {COMPANY_LEGAL_NAME}{en ? ` (${COMPANY_NAME})` : ""}</p>}
    </header>
    <PolicyLinks lang={lang} slug={slug} current={kind} />
    <section className="policy-sheet-body">
      {kind === "terms" ? <TermsDocumentBody lang={lang} slug={slug} /> : kind === "privacy" ? <>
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
        {slug === "highland" ? (
          <p>{en
            ? "Pre-registration applications can be withdrawn on the application page before approval. After approval, email highland.official.kr@gmail.com or official.sanda.kr@gmail.com to request full account and submission deletion."
            : "승인 전 사전 가입 신청은 신청 페이지에서 직접 철회할 수 있으며, 승인 후 계정 및 제출 자료 전체 삭제는 highland.official.kr@gmail.com 또는 official.sanda.kr@gmail.com으로 요청해 주세요."}</p>
        ) : (
          <p>{en ? "Clearing app storage does not remove copies you saved or shared elsewhere. SANDA does not keep your in-app records on a server, so there is no account to delete. To delete a support message you sent us, email us."
            : "앱 저장소를 지워도 따로 저장하거나 공유한 사본은 남을 수 있습니다. 회사는 앱 안의 기록을 서버에 보관하지 않으므로 삭제할 계정이 없습니다. 이전에 보낸 문의 내용의 삭제는 이메일로 요청해 주세요."}</p>
        )}
        {app.commerce.kind === "store" && <p>{en ? "Purchase records are kept by the App Store, Google Play and RevenueCat under their own policies; deleting app data does not cancel a purchase."
          : "구매 기록은 App Store, Google Play, RevenueCat이 각자의 정책에 따라 보관하며, 앱 데이터를 지워도 구매가 취소되지 않습니다."}</p>}
      </>}
      {app.notice && <><h2>{en ? "Notices" : "고지"}</h2><P items={app.notice} /></>}
      <h2>{en ? "Contact" : "연락처"}</h2>
      <p>{en ? "We use your reply address and the content you choose to send only to handle your request." : "회신 주소와 직접 보낸 내용은 문의를 처리하는 데에만 사용합니다."}</p>
      <p>
        {COMPANY_LEGAL_NAME} ({COMPANY_NAME}) ·{" "}
        <a href={"mailto:" + CONTACT_EMAIL + "?subject=" + encodeURIComponent(app.name[i] + " " + policyLabels[kind][i])}>{CONTACT_EMAIL}</a>
        {slug === "highland" && (
          <>
            {" "}·{" "}
            <a href={"mailto:highland.official.kr@gmail.com?subject=" + encodeURIComponent(app.name[i] + " " + policyLabels[kind][i])}>
              highland.official.kr@gmail.com
            </a>
          </>
        )}
      </p>
    </section>
  </article>;
}
