import Link from "next/link";
import type { Metadata } from "next";
import { COMPANY_LEGAL_NAME, CONTACT_EMAIL, absoluteUrl } from "@/lib/site";
import {
  POLICY_EFFECTIVE, byApp, commerceText, policyHref, policyKinds, policyLabels, thirdPartyLinks,
  type PolicyEntry, type PolicyKind, type PolicyLang,
} from "@/lib/app-policy-registry";
import { appPath, landing } from "@/lib/app-landing";
import { supportApps } from "@/lib/support";
import "./app-policy.css";

const descriptions: Record<PolicyKind, readonly [string, string]> = {
  terms: ["의 이용약관입니다. 무료 기능, 평생 광고 제거, Connect 구독과 체험, 해지 및 환불 조건을 안내합니다.",
    " Terms of Use cover free features, lifetime ad removal, Connect subscriptions, trials, cancellation and refunds."],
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
  return <nav className="policy-card-links" aria-label={en ? "App support and policies" : "앱 지원 및 정책"}>{policyKinds(slug).map(kind =>
    <Link aria-current={kind === current ? "page" : undefined} href={policyHref(lang, slug, kind)} key={kind}>{policyLabels[kind][en ? 1 : 0]}</Link>,
  )}</nav>;
}

function ConnectTerms({ lang, terms }: { lang: PolicyLang; terms: NonNullable<PolicyEntry["connect"]> }) {
  const en = lang === "en";
  const i = en ? 1 : 0;
  const appleSupport = "https://support.apple.com/" + (en ? "en-us" : "ko-kr");
  return <>
    <h2>{en ? "Free offline use" : "무료 오프라인 이용"}</h2>
    <p>{en ? "Core features are free offline, without a purchase or subscription." : "구매나 구독 없이 오프라인에서 핵심 기능을 무료로 이용할 수 있습니다."} {terms.offline[i]}</p>
    <p>{terms.limitation[i]}</p>
    <h2>{en ? "Ads and purchases" : "광고와 구매"}</h2>
    <p>{en ? "Development builds have ads and purchases turned off by default. In store versions with ads, lifetime ad removal is a one-time, non-consumable purchase. It does not renew or include Connect."
      : "기본 개발판에서는 광고와 결제가 꺼져 있습니다. 광고가 있는 스토어 버전에서 평생 광고 제거(평생소장)는 한 번 결제하는 비소모성 상품입니다. 자동 갱신되지 않으며 Connect는 별도입니다."}</p>
    <h2>{en ? "Optional Connect subscription" : "선택형 Connect 구독"}</h2>
    <p>{en ? "Connect is not yet on sale. Sales will begin only after sharing is ready and announced. The following terms will apply at launch."
      : "Connect는 현재 판매하지 않습니다. 공유 기능을 준비하고 출시를 안내한 뒤에만 판매하며, 아래 조건은 출시 후 적용됩니다."}</p>
    <p>{terms.sharing[i]} {en ? "Sharing requires an internet connection. The subscription includes ad removal while active. Any lifetime ad removal you bought separately remains after Connect expires."
      : "공유에는 인터넷 연결이 필요합니다. 구독 기간에는 광고가 제거됩니다. 별도로 구매한 평생소장은 구독이 끝나도 유지됩니다."}</p>
    <h2>{en ? "Billing and automatic renewal" : "결제와 자동 갱신"}</h2>
    <p>{en ? "Choose a monthly (one month) or yearly (one year) plan. Before confirming, check the total price, billing period, first charge date and renewal price shown by the store. Unless you cancel, the store charges your account and automatically renews the subscription for the same period."
      : "월간(1개월) 또는 연간(1년) 요금제를 선택합니다. 결제 전에 스토어에 표시된 총액, 결제 주기, 첫 결제일과 갱신 가격을 확인해 주세요. 해지하지 않으면 같은 기간 단위로 자동 갱신되며 스토어 계정으로 요금이 청구됩니다."}</p>
    <h2>{en ? "Trial and lifetime purchase credit" : "도입 체험과 평생소장 차감 혜택"}</h2>
    <p>{en ? "Eligible new subscribers may receive a 14-day free trial. Verified lifetime owners may instead redeem a one-time credit covering the first 3 months of the monthly plan. These offers cannot be combined. The credit requires a separate offer and is not applied automatically."
      : "대상 신규 구독자는 14일 무료 체험을 이용할 수 있습니다. 평생소장 구매가 확인된 대상자는 월간 구독 첫 3개월 요금을 한 번 차감받을 수 있습니다. 두 혜택은 중복되지 않습니다. 차감은 별도 오퍼를 통해서만 적용되며 일반 결제에 자동 적용되지 않습니다."}</p>
    <p>{en ? "Check that the offer appears before you confirm. Unless you cancel by the store’s deadline, paid billing starts at the displayed rate when the trial or credit ends."
      : "결제 전 혜택이 표시되는지 확인해 주세요. 스토어가 안내한 기한까지 해지하지 않으면 체험 또는 차감 기간이 끝난 뒤 표시된 가격으로 유료 결제가 시작됩니다."}</p>
    <h2>{en ? "Cancellation, refunds and restoration" : "해지·환불·구매 복원"}</h2>
    <p>{en ? "You can cancel at any time in the subscription settings of the store you used. On Apple devices, go to Settings → your name → Subscriptions (Apple App Store). On Google Play, go to your profile → Payments & subscriptions → Subscriptions. Select the app and cancel. For an Apple trial, cancel at least 24 hours before it ends to avoid renewal."
      : "결제한 스토어의 구독 설정에서 언제든 해지할 수 있습니다. Apple App Store는 기기 설정 → 사용자 이름 → 구독에서, Google Play는 프로필 → 결제 및 정기 결제 → 정기 결제에서 앱을 선택하고 구독을 취소하세요. Apple 무료 체험은 종료 최소 24시간 전에 해지해야 갱신을 피할 수 있습니다."}</p>
    <p>{en ? "Deleting the app does not cancel a subscription. After cancellation, access continues through the paid period. Request refunds from the store where you paid, under its refund policy. To restore purchases, sign in with the same store account and select Restore purchases in the app."
      : "앱 삭제만으로 구독이 해지되지 않습니다. 해지 후에도 이미 결제한 기간까지 이용할 수 있습니다. 환불은 결제한 스토어에 신청하며 해당 스토어의 환불 정책을 따릅니다. 같은 스토어 계정으로 로그인해 앱에서 ‘구매 복원’을 선택하면 구매 내역을 복원할 수 있습니다."}</p>
    <ul>
      <li>Apple App Store · <a href={appleSupport + "/118428"}>{en ? "Cancel a subscription" : "구독 해지 안내"}</a> · <a href={appleSupport + "/118223"}>{en ? "Request a refund" : "환불 신청 안내"}</a></li>
      <li>Google Play · <a href={"https://support.google.com/googleplay/answer/7018481?hl=" + lang}>{en ? "Cancel a subscription" : "구독 해지 안내"}</a> · <a href={"https://support.google.com/googleplay/answer/2479637?hl=" + lang}>{en ? "Refund policy" : "환불 정책"}</a></li>
    </ul>
    <h2>{en ? "Your records and updates" : "기록 관리와 변경 안내"}</h2>
    <p>{en ? "Back up any records you need before changing devices or deleting the app. Check what you share and with whom. We post changes to these terms and release updates on the app’s website."
      : "기기 변경이나 앱 삭제 전에 필요한 기록을 별도로 보관하세요. 공유 전에는 기록에 포함된 정보와 공유 대상을 확인해 주세요. 약관 변경과 배포 소식은 앱 안내 페이지에 게시합니다."}</p>
  </>;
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
      {kind === "terms" ? app.connect && <ConnectTerms lang={lang} terms={app.connect} /> : kind === "privacy" ? <>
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
