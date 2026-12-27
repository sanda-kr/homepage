/**
 * Complete bilingual (KO + EN) Terms of Use generator for all 60 SANDA apps.
 * Every app owns a dedicated, source-verified TermsProfile (zero copy-paste boilerplate).
 * Complies with Korean Act on the Regulation of Terms and Conditions (약관규제법),
 * E-Commerce Consumer Protection Act (전자상거래법 제17조), Apple App Store & Google Play rules.
 */
import { byApp, policyHref, TERMS_EFFECTIVE, type Bi, type PolicyLang } from "@/lib/app-policy-registry";
import {
  COMPANY_ADDRESS_EN,
  COMPANY_ADDRESS_KO,
  COMPANY_BUSINESS_REG_NO,
  COMPANY_CORP_REG_NO,
  COMPANY_LEGAL_NAME,
  COMPANY_NAME,
  COMPANY_OPENING_DATE_EN,
  COMPANY_OPENING_DATE_KO,
  COMPANY_REPRESENTATIVE_EN,
  COMPANY_REPRESENTATIVE_KO,
  CONTACT_EMAIL,
} from "@/lib/site";
import { TERMS_PROFILES_GROUP_1 } from "@/lib/app-terms-data-1";
import { TERMS_PROFILES_GROUP_2 } from "@/lib/app-terms-data-2";

export type TermsDomain = "finance" | "health" | "media" | "social" | "security" | "utility";

export type BillingModel =
  | "one_time_ad_free"
  | "connect_plus_ad_free"
  | "pro_lifetime"
  | "desktop_license_planned"
  | "free_no_iap"
  | "social_membership_planned";

export type TermsRevision = {
  version: string;
  date: Bi;
  summary: Bi;
};

export type TermsProfile = {
  slug: string;
  domain: TermsDomain;
  version: "v1.0.0" | "v1.1.0";
  revisions: TermsRevision[];
  releaseStatus: Bi;
  billingModel: BillingModel;
  productId?: string;
  entitlement?: string;
  npaOnly: boolean;
  bannerPlacement?: Bi;
  protectedScreens?: Bi;
  purpose: Bi;
  keyTerms: Bi;
  liveFeatures: Bi;
  plannedFeatures: Bi;
  userDuties: Bi;
  prohibitedConduct: Bi;
  ugcRule: Bi;
  storageEngine: Bi;
  domainSpecialTitle: Bi;
  domainSpecialClauses: Bi[];
  thirdPartySpecific?: Bi;
  ipAttribution?: Bi;
  supportEmailExtra?: string;
  isAdultOnly?: boolean;
};

export type TermsLink = { label: string; href: string; external?: boolean };

export type TermsArticle = {
  number: number;
  title: string;
  paragraphs: string[];
  bullets?: string[];
  links?: TermsLink[];
};

export type TermsDocument = {
  slug: string;
  appName: string;
  category: string;
  version: string;
  effective: string;
  domain: TermsDomain;
  domainSpecialTitle: string;
  domainSpecialClauses: string[];
  articles: TermsArticle[];
  revisions: { version: string; date: string; summary: string }[];
  supportEmailExtra?: string;
};

export const TERMS_PROFILES: Record<string, TermsProfile> = {
  ...TERMS_PROFILES_GROUP_1,
  ...TERMS_PROFILES_GROUP_2,
};

export function termsProfile(slug: string): TermsProfile | undefined {
  return TERMS_PROFILES[slug];
}

export function buildTermsDocument(slug: string, lang: PolicyLang): TermsDocument | null {
  const app = byApp(slug);
  const profile = TERMS_PROFILES[slug];
  if (!app || !profile) return null;

  const en = lang === "en";
  const i = en ? 1 : 0;
  const appName = app.name[i];
  const category = app.category[i];
  const isHighland = slug === "highland";
  const isConnect = profile.billingModel === "connect_plus_ad_free";
  const hasStoreIap =
    profile.billingModel === "one_time_ad_free" ||
    profile.billingModel === "connect_plus_ad_free" ||
    profile.billingModel === "pro_lifetime";

  const appleSupport = "https://support.apple.com/" + (en ? "en-us" : "ko-kr");
  const googleCancel = "https://support.google.com/googleplay/answer/7018481?hl=" + lang;
  const googleRefund = "https://support.google.com/googleplay/answer/2479637?hl=" + lang;
  const privacyPath = policyHref(lang, slug, "privacy");
  const deletionPath = policyHref(lang, slug, "data-deletion");

  const articles: TermsArticle[] = [
    {
      number: 1,
      title: en ? "Article 1 (Purpose)" : "제1조 (목적)",
      paragraphs: [
        profile.purpose[i],
        en
          ? `These Terms govern the rights, obligations, responsibilities, and conditions of use between ${COMPANY_NAME} (${COMPANY_LEGAL_NAME}, "SANDA" or the "Company") and users of ${appName} (the "Service").`
          : `본 약관은 ${COMPANY_LEGAL_NAME}(${COMPANY_NAME}, 이하 "회사")가 제공하는 ${appName}(이하 "서비스")의 이용과 관련하여 회사와 이용자 간의 권리·의무, 책임 사항 및 기타 필요한 사항을 규정함을 목적으로 합니다.`,
      ],
    },
    {
      number: 2,
      title: en ? "Article 2 (Definitions)" : "제2조 (용어의 정의)",
      paragraphs: [profile.keyTerms[i]],
      bullets: en
        ? [
            `"Company" means ${COMPANY_NAME} (${COMPANY_LEGAL_NAME}), the operator of ${appName}.`,
            `"User" means any person who installs, accesses, or uses ${appName} in accordance with these Terms.`,
            `"App Store Provider" means Apple Inc. (App Store), Google LLC (Google Play), or another official distribution platform where the app or paid features may be distributed.`,
            `Terms not defined in this Article follow applicable laws and general commercial practice.`,
          ]
        : [
            `"회사"란 ${appName} 서비스를 기획·개발 및 운영하는 ${COMPANY_LEGAL_NAME}(${COMPANY_NAME})를 말합니다.`,
            `"이용자"란 본 약관에 따라 ${appName}을 설치·접속하여 이용하는 모든 개인을 말합니다.`,
            `"스토어 사업자"란 Apple Inc.(App Store), Google LLC(Google Play) 등 앱 배포·결제·환불을 중개하는 공식 플랫폼 사업자를 말합니다.`,
            `본 약관에서 정의하지 않은 용어는 관계 법령 및 일반 거래 관행에 따릅니다.`,
          ],
    },
    {
      number: 3,
      title: en ? "Article 3 (Effect and Amendment of Terms)" : "제3조 (약관의 효력 및 변경)",
      paragraphs: en
        ? [
            `These Terms are posted on the official ${appName} policy page and take effect when made accessible to users.`,
            `The Company may amend these Terms within the scope permitted by applicable laws (including Korea's Act on the Regulation of Terms and Conditions). The Company will give at least 7 days' advance notice on this policy page (and in-app where applicable) before ordinary changes take effect, and at least 30 days' advance notice for material changes or changes unfavorable to users.`,
            `If you do not agree to amended Terms, you may stop using ${appName} (and uninstall the app or withdraw/delete your application or account) before the effective date. Continued use after the effective date after proper notice constitutes acceptance of the revised Terms to the extent permitted by law.`,
          ]
        : [
            `본 약관은 ${appName} 공식 약관 페이지에 게시함으로써 효력이 발생하며, 이용자가 언제든 열람할 수 있도록 제공합니다.`,
            `회사는 「약관의 규제에 관한 법률」, 「전자상거래 등에서의 소비자보호에 관한 법률」 등 관계 법령을 위배하지 않는 범위에서 본 약관을 개정할 수 있습니다. 약관을 변경하는 경우 적용일자 및 변경사유를 명시하여 효력 발생일 최소 7일 전부터, 이용자에게 불리하거나 중대한 사항의 변경은 최소 30일 전부터 본 약관 페이지(및 필요한 경우 앱 내 안내)에 공지합니다.`,
            `이용자가 개정 약관에 동의하지 않는 경우 효력 발생일 전까지 서비스 이용을 중단(앱 삭제 또는 신청 철회·회원 탈퇴)할 수 있습니다. 공지 기간 중 별도의 거부 의사를 표시하지 않고 효력 발생일 이후 계속 이용하는 경우 법령이 허용하는 범위 내에서 변경 약관에 동의한 것으로 봅니다.`,
          ],
    },
    {
      number: 4,
      title: en ? "Article 4 (Scope of Service and Release Status)" : "제4조 (서비스의 제공 및 이용 범위)",
      paragraphs: [
        en
          ? `Current release status of ${appName}: ${profile.releaseStatus[1]}`
          : `${appName}의 현재 제공 상태: ${profile.releaseStatus[0]}`,
        en
          ? `Currently implemented features: ${profile.liveFeatures[1]}`
          : `현재 구현·제공되는 기능: ${profile.liveFeatures[0]}`,
        en
          ? `Planned or unreleased features: ${profile.plannedFeatures[1]}`
          : `출시 예정 또는 개발 중인 기능: ${profile.plannedFeatures[0]}`,
        en
          ? `No external generative AI API: ${appName} does not currently call external generative AI APIs or transmit user records to third-party AI model providers.`
          : `외부 생성형 AI 미사용 확인: ${appName}은 현재 외부 생성형 AI API를 호출하지 않으며, 이용자의 기록을 외부 AI 모델 사업자에게 전송하지 않습니다.`,
      ],
    },
    {
      number: 5,
      title: en
        ? isHighland
          ? "Article 5 (Pre-Registration, Account & Admission Review)"
          : "Article 5 (Formation of Service Agreement & No Account Requirement)"
        : isHighland
          ? "제5조 (이용계약, 사전 가입 신청 및 심사)"
          : "제5조 (이용계약의 성립 및 회원가입 없음)",
      paragraphs: isHighland
        ? en
          ? [
              `Highland requires email verification, profile submission, personal photos, and optional verification badge documents. Application submission, admission approval, and official service launch are distinct stages.`,
              `Submitting an application or verifying an email does not guarantee admission. Operators review identity, age (19+), profile accuracy, and at least one verified badge under published criteria. Invite codes or planned memberships do not waive screening or guarantee approval.`,
              `During the current free pre-registration stage, approved applicants remain on the waitlist until official launch; browsing, likes, matching, messaging, and paid subscriptions are not active yet.`,
            ]
          : [
              `하이랜드는 이메일 인증, 프로필 작성, 본인 사진 및 선택 증빙 자료 제출과 운영진 심사를 거쳐 이용계약이 진행됩니다. 사전 가입 신청, 심사 승인, 정식 서비스 개방은 서로 다른 단계입니다.`,
              `이메일 인증이나 신청서 제출만으로 가입 승인이 확정되지 않습니다. 운영진은 본인 여부, 만 19세 이상 연령 및 신청한 가입 배지 1개 이상의 실제 인증 여부를 심사하며, 초대 코드나 예정 유료 멤버십은 심사 면제나 승인 보장이 아닙니다.`,
              `현재 무료 사전 신청 단계에서는 승인 후에도 정식 오픈 전까지 대기 상태가 유지되며, 프로필 탐색·호감·매칭·대화·유료 결제는 제공하지 않습니다.`,
            ]
        : en
          ? [
              `${appName} requires no membership sign-up, login, or SANDA user account. The service agreement is formed when you install, open, or use ${appName} on your device or browser.`,
              `Because there is no central SANDA account, your records stay under your local control on the device (or browser) unless you explicitly export or share them.`,
            ]
          : [
              `${appName}은 별도의 회원가입, 로그인 또는 산다(SANDA) 계정을 요구하지 않습니다. 이용자가 기기 또는 브라우저에서 ${appName}을 설치·실행하여 이용을 시작함으로써 본 약관에 따른 이용계약이 성립합니다.`,
              `회사 서버에 계정이나 개인 기록을 보관하지 않으므로, 이용자가 직접 내보내거나 공유하지 않는 한 모든 이용 기록은 이용자의 기기(또는 브라우저)에서 직접 관리됩니다.`,
            ],
    },
    {
      number: 6,
      title: en ? "Article 6 (User Rights and Obligations)" : "제6조 (이용자의 권리와 의무)",
      paragraphs: [
        profile.userDuties[i],
        en
          ? `Users must keep their operating system, device lock, and exported backups secure, and verify any critical outputs (financial figures, schedules, health measurements, legal/tax documents, or file operations) independently before relying on them.`
          : `이용자는 기기 잠금·운영체제 보안 및 직접 내보낸 백업 파일의 보관을 스스로 관리해야 하며, 중요한 의사결정(금전 거래, 일정·복귀 시각, 건강 관리, 세무·청구, 파일 삭제 등)에 앞서 계산값과 원본 자료를 직접 확인해야 합니다.`,
      ],
    },
    {
      number: 7,
      title: en ? "Article 7 (Prohibited Conduct)" : "제7조 (금지 행위)",
      paragraphs: [profile.prohibitedConduct[i]],
      bullets: en
        ? [
            `Reverse engineering, decompiling, disassembling, or tampering with ${appName}, its licensing/purchase verification, or security controls, except as expressly permitted by mandatory law.`,
            `Using ${appName} in violation of applicable laws, third-party intellectual property, portrait, privacy, or confidentiality rights.`,
            `Redistributing, reselling, or misrepresenting ${appName} or SANDA trademarks as your own product without prior written permission.`,
          ]
        : [
            `법령상 허용된 범위를 벗어나 ${appName}의 소스코드·바이너리를 역설계·디컴파일·변조하거나 결제·보안 검증을 우회하는 행위`,
            `관계 법령을 위반하거나 타인의 지식재산권, 초상권, 개인정보, 영업비밀 또는 보안 정보를 침해하는 목적으로 서비스를 이용하는 행위`,
            `회사의 사전 서면 동의 없이 ${appName} 또는 회사의 상표·디자인을 무단 복제·재배포·재판매하거나 공식 서비스로 사칭하는 행위`,
          ],
    },
    {
      number: 8,
      title: en ? "Article 8 (Service Changes and Suspension)" : "제8조 (서비스 변경 및 중단)",
      paragraphs: en
        ? [
            `The Company may improve, update, or modify features of ${appName} for operational, security, or OS-compatibility reasons. Material changes that affect existing user rights or paid entitlements will be announced in advance on this page.`,
            isHighland
              ? `If server maintenance or outages interrupt Highland, the Company will take reasonable recovery steps and post confirmed status notices. The Company does not use service-change clauses to waive statutory liability.`
              : `Because ${appName}'s core functions run locally on your device without SANDA servers, temporary website maintenance does not stop installed offline features. If the Company discontinues distribution or updates, advance notice will be posted and statutory consumer protections remain unaffected.`,
          ]
        : [
            `회사는 기능 개선, 보안 패치, 운영체제 호환성 유지 또는 경영상 필요에 따라 ${appName}의 일부 기능을 변경하거나 업데이트할 수 있습니다. 이용자의 권리나 유료 권한에 중대한 영향을 미치는 변경은 사전에 본 안내 페이지에 공지합니다.`,
            isHighland
              ? `서버 점검이나 장애로 하이랜드 이용이 제한되는 경우 회사는 신속한 복구 조치를 취하고 확인된 내용을 안내합니다. 회사는 서비스 변경·중단 조항을 근거로 법령상 책임을 부당하게 면제하지 않습니다.`
              : `${appName}의 핵심 기능은 회사 서버 없이 기기에서 동작하므로 홈페이지 점검이 설치된 오프라인 기능의 이용을 막지 않습니다. 향후 배포 중단 등 중대한 변경이 발생하는 경우 사전에 공지하며, 법령상 이용자의 권리는 그대로 보장됩니다.`,
          ],
    },
    {
      number: 9,
      title: en ? "Article 9 (Restrictions, Termination and Appeals)" : "제9조 (이용 제한, 계약 해지 및 이의제기)",
      paragraphs: isHighland
        ? en
          ? [
              `Applicants may withdraw their application at any time before approval on the application page, and approved members may request account termination and deletion via highland.official.kr@gmail.com or ${CONTACT_EMAIL}.`,
              `Upon receiving a report (or detecting via monitoring) of impersonation, photo theft, harassment, minor access, harmful UGC, or policy abuse, Highland commits as an operational safety standard to review the matter and remove violating content, revoke admission, or suspend/terminate the account within 24 hours of receipt of the report (supporting Apple Guideline 1.2 and Google Play Child Safety Standards).`,
              `Major sanctions and full account suspensions are reviewed independently by two administrators. Affected users are notified and may submit an appeal with supporting evidence within 30 days (target review window: 72 hours).`,
            ]
          : [
              `신청자는 승인 전 신청 페이지에서 언제든 사전 가입 신청을 철회할 수 있으며, 승인 후에는 highland.official.kr@gmail.com 또는 ${CONTACT_EMAIL}을 통해 회원 탈퇴 및 계정 삭제를 요청할 수 있습니다.`,
              `타인 사칭, 사진 도용, 괴롭힘, 미성년자 이용, 유해 콘텐츠(UGC) 게시 또는 운영 정책 악용에 관한 신고가 접수되거나 모니터링으로 탐지된 경우, 회사는 운영 안전 기준에 따라 신고 접수 시점으로부터 24시간 이내에 검토하고 위반이 확인된 콘텐츠의 삭제, 승인 취소, 이용 제한 또는 계정 정지 조치를 이행합니다(Apple 심사 지침 1.2 및 Google Play 아동 안전 기준 반영).`,
              `중대한 제재와 전체 계정 정지는 서로 다른 관리자 2명이 교차 검토합니다. 조치 결과는 통지하며, 이용자는 통지일로부터 30일 이내에 새 근거를 첨부하여 이의제기할 수 있습니다(검토 목표: 72시간).`,
            ]
        : en
          ? [
              `You may stop using ${appName} and terminate this agreement at any time by clearing local app data or uninstalling the app from your device (or clearing browser site data for web tools).`,
              `Uninstalling the app does not automatically cancel any active App Store or Google Play subscription (where applicable); subscriptions must be cancelled through your store account settings.`,
              `If a user engages in unlawful conduct or breaches Article 7, the Company may restrict access to connected features or support channels to the extent permitted by law, and will notify the user of the reason and how to submit an objection where contactable.`,
            ]
          : [
              `이용자는 언제든지 기기에서 ${appName}의 데이터를 초기화하거나 앱을 삭제(웹 서비스의 경우 브라우저 사이트 데이터 삭제 및 이용 중단)함으로써 이용계약을 해지할 수 있습니다.`,
              `정기구독 상품이 존재하는 앱의 경우 앱 삭제만으로 스토어 정기결제가 자동 해지되지 않으므로, 반드시 해당 스토어 구독 설정에서 직접 해지해야 합니다.`,
              `이용자가 제7조의 금지 행위나 법령 위반을 행한 경우 회사는 법령이 허용하는 범위에서 연결 기능 또는 고객지원 이용을 제한할 수 있으며, 연락 가능한 경우 사유와 이의제기 절차를 안내합니다.`,
            ],
    },
    {
      number: 10,
      title: en ? "Article 10 (Advertising, Third-Party Services & Optional Analytics)" : "제10조 (광고, 외부 서비스 및 선택적 분석 도구)",
      paragraphs: buildArticle10Paragraphs(profile, appName, en),
    },
    {
      number: 11,
      title: en ? "Article 11 (Paid Services and In-App Purchases)" : "제11조 (유료 서비스와 인앱결제)",
      paragraphs: buildArticle11Paragraphs(profile, appName, en),
    },
    {
      number: 12,
      title: en ? "Article 12 (Subscriptions, Auto-Renewal and Cancellation)" : "제12조 (정기구독, 자동 갱신 및 해지)",
      paragraphs: buildArticle12Paragraphs(profile, appName, en, isConnect, isHighland),
      links: isConnect
        ? [
            { label: en ? "Apple App Store — Cancel a subscription" : "Apple App Store — 구독 해지 안내", href: `${appleSupport}/118428`, external: true },
            { label: en ? "Google Play — Cancel a subscription" : "Google Play — 구독 해지 안내", href: googleCancel, external: true },
          ]
        : undefined,
    },
    {
      number: 13,
      title: en ? "Article 13 (Right of Withdrawal and Refunds)" : "제13조 (청약철회 및 환불)",
      paragraphs: buildArticle13Paragraphs(profile, appName, en, hasStoreIap),
      links:
        hasStoreIap || isHighland
          ? [
              { label: en ? "Apple App Store — Request a refund" : "Apple App Store — 환불 신청 안내", href: `${appleSupport}/118223`, external: true },
              { label: en ? "Google Play — Refund policy" : "Google Play — 환불 정책 안내", href: googleRefund, external: true },
            ]
          : undefined,
    },
    {
      number: 14,
      title: en ? "Article 14 (Intellectual Property Rights)" : "제14조 (지식재산권)",
      paragraphs: [
        en
          ? `All intellectual property rights in ${appName}'s software code, interface design, graphics, sound synthesis assets, layouts, and SANDA trademarks belong to ${COMPANY_NAME} or its licensors. Nothing in these Terms transfers ownership to users; you receive a limited, non-exclusive, revocable license to use ${appName} for lawful personal or authorized internal use.`
          : `${appName}의 소프트웨어, 화면 디자인, 그래픽·프레임, 합성 음향, 문서 및 상표에 관한 저작권과 지식재산권은 회사 또는 정당한 권리자에게 귀속됩니다. 본 약관은 이용자에게 적법한 이용 범위 내에서의 비독점적 사용 권한만을 부여하며 지식재산권을 양도하지 않습니다.`,
        ...(profile.ipAttribution ? [profile.ipAttribution[i]] : []),
      ],
    },
    {
      number: 15,
      title: en ? "Article 15 (User-Generated Content and Records)" : "제15조 (사용자 생성 콘텐츠의 권리)",
      paragraphs: [profile.ugcRule[i]],
    },
    {
      number: 16,
      title: en ? "Article 16 (Data Storage, Backup and Recovery)" : "제16조 (사용자 데이터 저장, 백업 및 복구)",
      paragraphs: [
        profile.storageEngine[i],
        en
          ? `For step-by-step instructions on removing in-app records, exported copies, or support emails, please see the ${appName} Data Deletion guide.`
          : `앱 내 기록·내보낸 사본·문의 내역 삭제에 관한 상세 방법은 ${appName} 데이터 삭제 안내 페이지에서 확인할 수 있습니다.`,
      ],
      links: [{ label: en ? `${appName} Data Deletion Guide` : `${appName} 데이터 삭제 안내`, href: deletionPath }],
    },
    {
      number: 17,
      title: en ? "Article 17 (Privacy and Personal Data Protection)" : "제17조 (개인정보 보호)",
      paragraphs: en
        ? [
            `The Company processes personal information in compliance with the Personal Information Protection Act of Korea and applicable global privacy laws. Full details on what ${appName} handles, device permissions, third-party SDK boundaries, and user rights are set out in the ${appName} Privacy Policy.`,
            isHighland
              ? `Submitted pre-registration data, photos, and verification documents are processed strictly within the disclosed scope and retention period in the Highland Privacy Policy.`
              : `Your personal records entered inside ${appName} (${app.commerce.kind === "store" ? app.commerce.records[1] : "local app records"}) are never transmitted to advertising or purchase SDKs.`,
          ]
        : [
            `회사는 「개인정보 보호법」 등 관계 법령을 준수하여 이용자의 개인정보를 보호합니다. ${appName}이 다루는 항목, 기기 권한, 외부 SDK 처리 범위 및 이용자 권리의 상세 내용은 ${appName} 개인정보 처리방침에서 확인할 수 있습니다.`,
            isHighland
              ? `사전 가입 신청 정보, 사진 및 증빙 자료는 하이랜드 개인정보 처리방침에 고지된 목적과 보유 기간 내에서만 처리합니다.`
              : `${appName}에 입력한 이용자의 개인 기록(${app.commerce.kind === "store" ? app.commerce.records[0] : "기기 내 저장 기록"})은 광고·결제 SDK로 전송하지 않습니다.`,
          ],
      links: [{ label: en ? `${appName} Privacy Policy` : `${appName} 개인정보 처리방침`, href: privacyPath }],
    },
    {
      number: 18,
      title: en ? "Article 18 (Domain Notices, Damages and Limitation of Liability)" : "제18조 (서비스 특성별 고지 및 손해배상·책임의 범위)",
      paragraphs: [
        ...profile.domainSpecialClauses.map(c => c[i]),
        en
          ? `Liability boundary (fairness compliance): Nothing in these Terms excludes or limits the Company's statutory liability for damages caused by the Company's willful misconduct or gross negligence, or any liability that cannot be excluded under mandatory law.`
          : `손해배상 및 면책 한계(약관규제법 제7조 준수): 본 약관의 어떠한 내용도 회사의 고의 또는 중대한 과실로 인하여 이용자에게 발생한 손해에 대한 법령상 책임을 면제하거나 제한하지 않습니다.`,
        en
          ? `Subject to the foregoing, the Company is not liable for interruptions or data loss caused by force majeure, OS battery/permission restrictions, user device malfunction, third-party network/store outages, or user failure to back up local data or verify manual entries in free features.`
          : `전항의 범위 내에서 회사는 천재지변, 불가항력, 운영체제의 절전·권한 정책, 이용자 기기 고장, 제3자 네트워크·스토어 장애, 이용자의 입력 오류 또는 로컬 백업 미실시로 인해 발생한 손해에 대하여 법령상 회사의 귀책사유가 없는 한 책임을 부담하지 않습니다.`,
      ],
    },
    {
      number: 19,
      title: en ? "Article 19 (Minors and Age Restrictions)" : "제19조 (미성년자 이용 관련 사항)",
      paragraphs: profile.isAdultOnly
        ? en
          ? [
              `Strict 19+ adult-only service: Highland is strictly restricted to adults aged 19 and older. Minors are prohibited from applying, creating an account, or using Highland.`,
              `If age falsification or minor access is detected during screening or operation, the Company immediately blocks access, rejects or terminates the account, and deletes submitted materials in accordance with applicable child-safety and privacy rules.`,
            ]
          : [
              `만 19세 이상 성인 전용: 하이랜드는 만 19세 이상 성인만 이용할 수 있으며, 미성년자의 사전 가입 신청, 계정 생성 및 일체의 서비스 이용을 엄격히 금지합니다.`,
              `심사 또는 운영 중 연령 허위 기재나 미성년자 접근이 확인되는 경우 회사는 즉시 이용을 차단·승인 취소·계정 삭제 조치하고, 관련 법령 및 아동 안전 기준에 따라 필요한 조치를 이행합니다.`,
            ]
        : en
          ? [
              `${appName} is not directed at children under 14 in Korea (or under 13 outside Korea) and does not knowingly collect personal information from children.`,
              `Where optional paid purchases are offered in store builds, a minor must obtain consent from a legal guardian (parent) before completing a paid transaction. Under Korean Civil Act and e-commerce consumer laws, a minor or legal guardian may cancel a paid purchase made without guardian consent, unless the minor used deceptive means to misrepresent adulthood or guardian consent.`,
            ]
          : [
              `${appName}은 대한민국 기준 만 14세 미만(해외 기준 만 13세 미만) 아동을 대상으로 하지 않으며 아동의 개인정보를 알면서 수집하지 않습니다.`,
              `스토어 버전에서 유료 인앱결제가 제공되는 경우 미성년자는 법정대리인의 동의를 얻어 결제해야 합니다. 법정대리인의 동의 없이 체결된 미성년자의 유료 결제 계약은 「민법」 등 관계 법령에 따라 미성년자 본인 또는 법정대리인이 취소할 수 있습니다(다만, 미성년자가 속임수로 성년자 또는 법정대리인의 동의가 있는 것으로 믿게 한 경우 등 법정 예외는 제외).`,
            ],
    },
    {
      number: 20,
      title: en ? "Article 20 (Dispute Resolution, Governing Law & Store Terms)" : "제20조 (분쟁 해결, 준거법 및 스토어 약관과의 관계)",
      paragraphs: en
        ? [
            `Governing law and jurisdiction: These Terms are governed by the laws of the Republic of Korea. Any lawsuit arising between the Company and a user shall be brought before the competent court determined under the Civil Procedure Act of the Republic of Korea (no unfair exclusive single-court clause).`,
            `Consumer dispute resolution & international mandatory law: Users in Korea may seek mediation through the Korea Consumer Agency (1372) or the Electronic Commerce Mediation Committee. For users residing outside Korea, mandatory consumer-protection laws and data-protection rules (such as the GDPR in the EEA/UK) of your country of residence apply to the extent required by law.`,
            `Relationship with App Store / Google Play terms: If you download ${appName} from the Apple App Store or Google Play, your use is also subject to the Apple Media Services Terms / Standard EULA or Google Play Terms of Service. Apple and Google are not parties to these Terms and have no maintenance or support obligation for ${appName}, except for payment/refund processing handled by the store under its policies.`,
          ]
        : [
            `준거법 및 관할 법원: 본 약관의 해석 및 회사와 이용자 간의 분쟁에는 대한민국 법령을 적용합니다. 서비스 이용과 관련하여 소송이 제기되는 경우 관할 법원은 「민사소송법」 등 관계 법령에 따른 법원으로 합니다.`,
            `분쟁 조정 및 해외 거주 이용자 보호: 이용자는 서비스 또는 결제와 관련한 불만이 있을 경우 한국소비자원(국번 없이 1372) 또는 전자거래분쟁조정위원회에 분쟁 조정을 신청할 수 있습니다. 대한민국 외 거주 이용자에게는 해당 거주국의 강행 소비자보호법령 및 개인정보보호법령(EU/영국 GDPR 등)이 우선 적용되는 범위에서 존중됩니다.`,
            `스토어 약관과의 관계: App Store 또는 Google Play를 통해 ${appName}을 내려받아 이용하는 경우 각 스토어의 이용약관(Apple 표준 EULA, Google Play 서비스 약관 등)이 함께 적용됩니다. 스토어 사업자는 본 약관의 당사자가 아니며, 각 스토어 정책에 따른 결제·환불 절차를 제외하고 앱의 유지보수·지원 의무를 부담하지 않습니다.`,
          ],
    },
    {
      number: 21,
      title: en ? "Article 21 (Business Information and Customer Support)" : "제21조 (사업자 정보 및 고객지원)",
      paragraphs: en
        ? [
            `Legal entity: ${COMPANY_NAME} (${COMPANY_LEGAL_NAME}, corporate business operator; opening date: ${COMPANY_OPENING_DATE_EN}).`,
            `Representative: ${COMPANY_REPRESENTATIVE_EN} (${COMPANY_REPRESENTATIVE_KO}).`,
            `Business registration number: ${COMPANY_BUSINESS_REG_NO} · Corporate registration number: ${COMPANY_CORP_REG_NO}.`,
            `Registered business address: ${COMPANY_ADDRESS_EN} (${COMPANY_ADDRESS_KO}).`,
            profile.supportEmailExtra
              ? `Official support emails: ${CONTACT_EMAIL} (SANDA INC general support) and ${profile.supportEmailExtra} (Highland dedicated support).`
              : `Official support email: ${CONTACT_EMAIL}.`,
            `Pending statutory e-commerce disclosures: Mail-order business registration number (Pending registration — will be published upon filing) and customer-support telephone number (Pending confirmation — will be published prior to commercial paid launch).`,
          ]
        : [
            `상호(법인명): ${COMPANY_LEGAL_NAME} (${COMPANY_NAME}, 법인사업자 · 개업연월일: ${COMPANY_OPENING_DATE_KO}).`,
            `대표자: ${COMPANY_REPRESENTATIVE_KO}.`,
            `사업자등록번호: ${COMPANY_BUSINESS_REG_NO} · 법인등록번호: ${COMPANY_CORP_REG_NO}.`,
            `사업장(본점) 소재지: ${COMPANY_ADDRESS_KO}.`,
            profile.supportEmailExtra
              ? `공식 고객지원 이메일: ${CONTACT_EMAIL} (주식회사 산다 통합 고객지원) · ${profile.supportEmailExtra} (하이랜드 전용 문의).`
              : `공식 고객지원 이메일: ${CONTACT_EMAIL}.`,
            `확정 후 게시 예정 항목: 통신판매업 신고번호(신고 진행 중, 확정 후 게시) 및 고객센터 대표 전화번호(확정 후 유료 상용 판매 개시 전 게시).`,
          ],
    },
    {
      number: 22,
      title: en ? "Article 22 (Effective Date and Revision History)" : "제22조 (시행일 및 개정 이력)",
      paragraphs: en
        ? [
            `Terms version: ${profile.version} · Effective date: ${TERMS_EFFECTIVE[1]}.`,
            `Previous versions and revision summaries for ${appName} are recorded below.`,
          ]
        : [
            `약관 버전: ${profile.version} · 시행일: ${TERMS_EFFECTIVE[0]}.`,
            `${appName} 이용약관의 제·개정 이력은 아래 표와 같습니다.`,
          ],
    },
  ];

  return {
    slug,
    appName,
    category,
    version: profile.version,
    effective: TERMS_EFFECTIVE[i],
    domain: profile.domain,
    domainSpecialTitle: profile.domainSpecialTitle[i],
    domainSpecialClauses: profile.domainSpecialClauses.map(c => c[i]),
    articles,
    revisions: profile.revisions.map(r => ({
      version: r.version,
      date: r.date[i],
      summary: r.summary[i],
    })),
    supportEmailExtra: profile.supportEmailExtra,
  };
}

function buildArticle10Paragraphs(profile: TermsProfile, appName: string, en: boolean): string[] {
  const out: string[] = [];
  if (
    profile.billingModel === "one_time_ad_free" ||
    profile.billingModel === "connect_plus_ad_free" ||
    profile.billingModel === "pro_lifetime"
  ) {
    if (en) {
      out.push(
        `Ads and purchases are turned off by default in development builds of ${appName}. In store release builds, Google AdMob (${profile.npaOnly ? "with Google UMP consent, non-personalized ads only" : "with Google UMP consent"}) and RevenueCat (for purchase verification and restoration) may be enabled.`,
      );
      if (profile.bannerPlacement) {
        out.push(
          `Ad placement boundaries: ${profile.bannerPlacement[1]}${profile.protectedScreens ? " " + profile.protectedScreens[1] : ""}`,
        );
      }
      out.push(
        `Personal records you enter inside ${appName} are never sent to Google AdMob or RevenueCat. Users in the EEA, UK, Switzerland, and similar regions can review or change ad consent choices via the app's privacy options.`,
      );
    } else {
      out.push(
        `${appName}의 기본 개발 빌드에서는 광고와 결제가 꺼져 있습니다(off). 스토어 출시 빌드에서는 Google AdMob 광고(Google UMP 동의 절차 적용${profile.npaOnly ? ", 비개인화 광고 전용" : ""}) 및 RevenueCat(인앱결제 검증·복원)이 활성화될 수 있습니다.`,
      );
      if (profile.bannerPlacement) {
        out.push(
          `광고 노출 위치 제한: ${profile.bannerPlacement[0]}${profile.protectedScreens ? " " + profile.protectedScreens[0] : ""}`,
        );
      }
      out.push(
        `${appName} 안에 입력한 이용자의 개인 기록은 Google AdMob이나 RevenueCat 등 광고·결제 SDK로 전송하지 않습니다. 유럽경제지역(EEA)·영국·스위스 등에서는 동의 화면이 표시되며 앱의 개인정보 선택 메뉴에서 언제든 변경할 수 있습니다.`,
      );
    }
  } else if (profile.billingModel === "desktop_license_planned") {
    out.push(
      en
        ? `${appName} displays no advertisements and includes no advertising, tracking, or crash-reporting SDKs.`
        : `${appName}은 광고를 표시하지 않으며 광고·추적·오류 수집 SDK를 포함하지 않습니다.`,
    );
  } else if (profile.billingModel === "social_membership_planned") {
    out.push(
      en
        ? `${appName} displays no third-party advertisements and includes no advertising SDKs. Any third-party hosting, email delivery, or future store billing services are disclosed in the Privacy Policy.`
        : `${appName}은 제3자 광고를 표시하지 않으며 광고 SDK를 포함하지 않습니다. 이메일 발송·호스팅 및 향후 스토어 결제 연동에 관한 외부 처리 사항은 개인정보 처리방침에 고지합니다.`,
    );
  } else {
    out.push(
      en
        ? `${appName} includes no in-app advertising SDKs or ad-targeting integrations inside the core tool.`
        : `${appName}의 핵심 도구 화면에는 인앱 광고 SDK나 맞춤 광고 연동이 없습니다.`,
    );
  }

  if (profile.thirdPartySpecific) {
    out.push(profile.thirdPartySpecific[en ? 1 : 0]);
  }

  out.push(
    en
      ? `Separate explicit consent for optional analytics/diagnostics: If optional analytics or crash-diagnostic tools (such as Firebase Analytics or Crashlytics) are introduced in a future update, the Company will obtain separate, explicit opt-in consent. Consent to optional analytics or diagnostics is never bundled into acceptance of these Terms.`
      : `선택적 분석·오류 진단 도구 별도 동의 원칙: 향후 업데이트에서 선택적 분석 또는 오류 진단 도구(예: Firebase 등)를 도입하는 경우, 회사는 사전에 목적과 항목을 안내하고 이용자의 별도 명시적 동의를 받습니다. 이러한 선택적 분석·진단 도구 동의는 본 이용약관 동의에 일괄 포함되지 않습니다.`,
  );
  return out;
}

function buildArticle11Paragraphs(profile: TermsProfile, appName: string, en: boolean): string[] {
  if (profile.billingModel === "free_no_iap") {
    return en
      ? [
          `${appName} is provided free of charge with no in-app purchases or paid features in its current version.`,
          `If paid features are ever introduced in a future version, total pricing, scope, and withdrawal/refund terms will be clearly disclosed in advance before any charge.`,
        ]
      : [
          `${appName}은 현재 버전에서 무료로 제공되며 유료 인앱결제 상품이 없습니다.`,
          `향후 유료 기능이 새롭게 도입되는 경우 판매 개시 전 총 결제 금액, 제공 범위, 청약철회 및 환불 조건을 사전에 명확히 고지합니다.`,
        ];
  }
  if (profile.billingModel === "desktop_license_planned") {
    return en
      ? [
          `${appName} is planned as a one-time lifetime macOS desktop license and is NOT currently on sale. There are no recurring subscriptions.`,
          `Final pricing, supported macOS versions, authorized sales channels, and license transfer/restoration rules will be published before commercial sales begin.`,
        ]
      : [
          `${appName}은 macOS용 1회 구매 평생 라이선스로 출시할 예정이며, 현재는 판매하지 않습니다. 정기구독 상품은 없습니다.`,
          `최종 판매 가격, 지원 macOS 버전, 공식 판매 경로 및 라이선스 복원 기준은 실제 판매 개시 전에 명확히 고지합니다.`,
        ];
  }
  if (profile.billingModel === "social_membership_planned") {
    return en
      ? [
          `Pre-registration and admission review for ${appName} are completely free. No payment is collected, no subscription period is consumed, and no tokens are charged during the pre-registration stage.`,
          `Planned launch tiers are Free (KRW 0/month), Club (KRW 49,000/month), and Select (KRW 129,000/month), together with optional token items. Before commercial sales start, final prices, benefits, renewal, cancellation, and statutory withdrawal terms will be separately disclosed.`,
          `Founding 100 note: The first 100 actually approved members receive a permanent Founding Member badge and priority invitation eligibility for the first private gathering. Priority invitation does not guarantee attendance or free admission, and does not include a free Club plan or bonus tokens. Gathering fees, capacity, safety, and cancellation terms are announced per event.`,
        ]
      : [
          `${appName}의 사전 가입 신청과 심사는 무료입니다. 현재 단계에서는 결제를 받거나 구독 기간을 소진하거나 유료 토큰을 청구하지 않습니다.`,
          `출시 예정 요금제는 Free(월 0원), Club(월 49,000원), Select(월 129,000원) 및 선택 토큰 상품입니다. 실제 유료 판매를 개시하기 전에 최종 총 결제 금액, 제공 혜택, 갱신·해지 및 청약철회 조건을 별도로 고지합니다.`,
          `Founding 100 안내: 최초로 실제 승인된 100명에게는 영구 Founding Member 배지와 첫 프라이빗 모임 우선 초청 자격을 부여합니다(이메일 대기 등록 순 기준 아님). 우선 초청은 참석·무료 참가 보장이 아니며 무료 Club 이용권이나 별도 토큰은 기본 혜택에 포함되지 않습니다. 모임별 참가비·정원·안전 및 취소 조건은 행사마다 별도 안내합니다.`,
        ];
  }
  if (profile.billingModel === "pro_lifetime") {
    return en
      ? [
          `Core features of ${appName} remain usable without purchase. In store builds where in-app purchases are enabled, optional Pro lifetime unlock (${profile.entitlement ?? "pro_lifetime"}) is a one-time, non-consumable purchase, not a subscription.`,
          `Payments are processed exclusively through the Apple App Store or Google Play at the price displayed prior to confirmation. You can restore your non-consumable purchase on devices signed in to the same store account using “Restore purchases” in ${appName}.`,
        ]
      : [
          `${appName}의 기본 기능은 구매 없이 무료로 이용할 수 있습니다. 결제가 활성화된 스토어 빌드에서 선택 구매하는 Pro 평생소장(${profile.entitlement ?? "pro_lifetime"})은 한 번 결제하는 비소모성 상품이며 정기구독이 아닙니다.`,
          `결제는 Apple App Store 또는 Google Play를 통해 결제 확인 직전 화면에 표시된 금액으로 진행됩니다. 기기를 변경하거나 앱을 재설치한 경우 같은 스토어 계정으로 로그인해 앱 내 ‘구매 복원’으로 권한을 복원할 수 있습니다.`,
        ];
  }
  const prodLabel = profile.productId
    ? `${profile.productId} → ${profile.entitlement ?? "ad_free"}`
    : profile.entitlement ?? "ad_free";
  return en
    ? [
        `Core offline features of ${appName} are free to use without any purchase. In store builds with ads enabled, lifetime ad removal (${prodLabel}) is a one-time, non-consumable purchase — NOT a recurring subscription.${profile.billingModel === "connect_plus_ad_free" ? " Lifetime ad removal does not auto-renew and is separate from the planned Connect sharing subscription." : ""}`,
        `All store prices are displayed clearly before payment confirmation and processed by the Apple App Store or Google Play. You can restore your purchase on the same store account at any time via “Restore purchases” in ${appName}. Purchasing ad removal does not back up or sync local app records.`,
      ]
    : [
        `${appName}의 핵심 오프라인 기능은 구매 없이 무료로 이용할 수 있습니다. 광고가 켜진 스토어 빌드에서 제공하는 평생 광고 제거(${prodLabel})는 한 번 결제하는 비소모성 1회 구매 상품이며 정기구독이 아닙니다.${profile.billingModel === "connect_plus_ad_free" ? " 평생소장은 자동 갱신되지 않으며 향후 출시 예정인 Connect 공유 구독과 별개입니다." : ""}`,
        `상품 가격은 결제 확인 전 스토어 화면에 표시된 총액을 따르며 결제는 Apple App Store 또는 Google Play가 처리합니다. 기기 변경 또는 재설치 후에는 같은 스토어 계정으로 앱 내 ‘구매 복원’을 눌러 구매 권한을 복원할 수 있습니다. 다만 구매 복원은 결제 권한만 복원하며 기기 내 로컬 기록을 복구하지는 않습니다.`,
      ];
}

function buildArticle12Paragraphs(
  profile: TermsProfile,
  appName: string,
  en: boolean,
  isConnect: boolean,
  isHighland: boolean,
): string[] {
  if (isConnect) {
    return en
      ? [
          `Optional Connect subscription status: Connect is not yet on sale. Sales will begin only after cross-device sharing is ready and formally announced; the following subscription terms apply upon launch.`,
          `Plans and automatic renewal: When launched, Connect will offer monthly (1 month) and yearly (1 year) auto-renewing plans. Connect includes ad removal while active, and any separately purchased lifetime ad removal remains permanently even after Connect expires. Before confirming, check the total price, billing period, first charge date, and renewal price shown by the store. Unless cancelled, the store automatically renews the subscription for the same period and bills your store account.`,
          `Trial and lifetime-owner credit: Eligible new subscribers may receive a 14-day free trial. Verified lifetime ad-removal owners may instead redeem a one-time credit covering the first 3 months of the monthly plan. These offers cannot be combined; the credit requires a separate offer and is not applied automatically. Unless cancelled before the deadline, paid billing starts at the displayed rate when the trial or credit ends.`,
          `How to cancel: You can cancel at any time in your store subscription settings — on Apple App Store (Settings → your name → Subscriptions; cancel at least 24 hours before a trial or billing period ends to prevent renewal) or Google Play (Profile → Payments & subscriptions → Subscriptions). Deleting ${appName} does NOT cancel a subscription. After cancellation, access continues through the end of the already-paid period.`,
        ]
      : [
          `선택형 Connect 구독 판매 상태: Connect는 현재 판매하지 않습니다. 기기 간 공유 기능을 준비하고 출시를 공식 안내한 뒤에만 판매하며, 아래 조건은 출시 후 적용됩니다.`,
          `요금제 및 자동 갱신: 출시 후 Connect는 월간(1개월) 또는 연간(1년) 자동 갱신 구독으로 제공됩니다. 구독 기간 중에는 광고가 제거되며, 별도로 구매한 평생소장은 Connect 구독이 끝나도 영구 유지됩니다. 결제 전 스토어에 표시된 총액, 결제 주기, 첫 결제일과 갱신 가격을 확인해 주세요. 해지하지 않으면 같은 기간 단위로 자동 갱신되어 스토어 계정으로 청구됩니다.`,
          `도입 체험 및 평생소장 차감 혜택: 대상 신규 구독자는 14일 무료 체험을 이용할 수 있으며, 평생소장 구매가 확인된 대상자는 월간 구독 첫 3개월 요금을 1회 차감받을 수 있습니다. 두 혜택은 중복되지 않으며, 차감 혜택은 별도 오퍼를 통해서만 적용되고 일반 결제에 자동 적용되지 않습니다. 스토어 안내 기한까지 해지하지 않으면 체험·차감 기간 종료 후 표시된 요금으로 유료 결제가 시작됩니다.`,
          `구독 해지 방법: 결제한 스토어의 구독 설정에서 언제든 해지할 수 있습니다. Apple App Store는 기기 설정 → 사용자 이름 → 구독에서(무료 체험·갱신 종료 최소 24시간 전 해지 필요), Google Play는 프로필 → 결제 및 정기 결제 → 정기 결제에서 ${appName}을 선택해 해지합니다. 앱 삭제만으로 구독이 해지되지 않으며, 해지 후에도 이미 결제한 기간 끝까지 이용할 수 있습니다.`,
        ];
  }
  if (isHighland) {
    return en
      ? [
          `No active billing during pre-registration: Highland currently does NOT charge recurring subscription fees. Planned monthly memberships (Club KRW 49,000/month, Select KRW 129,000/month) are not active until official commercial launch.`,
          `When paid memberships launch, billing cycles, automatic renewal notices, pre-renewal cancellation deadlines (including Apple's 24-hour rule and Google Play subscription controls), and pro-rata/statutory withdrawal rules will be disclosed and separately agreed prior to purchase.`,
        ]
      : [
          `현재 정기결제 미실시: 하이랜드는 무료 사전 가입 신청 단계로서 현재 어떠한 정기구독 요금도 청구하지 않습니다. 출시 예정 월간 멤버십(Club 월 49,000원, Select 월 129,000원)은 정식 유료 출시 전까지 과금되지 않습니다.`,
          `향후 유료 멤버십 출시 시 결제 주기, 자동 갱신 고지, 갱신 전 해지 기한(Apple 24시간 전 해지 및 Google Play 정기결제 관리 포함) 및 법정 청약철회·중도해지 환불 기준을 구매 전 명확히 고지하고 별도 동의를 받습니다.`,
        ];
  }
  if (profile.billingModel === "free_no_iap") {
    return en
      ? [`No recurring subscriptions: ${appName} offers no paid subscriptions or auto-renewing billing plans.`]
      : [`정기구독 없음: ${appName}은 유료 결제 및 정기구독(자동 갱신) 상품을 제공하지 않는 무료 서비스입니다.`];
  }
  return en
    ? [
        `No recurring subscriptions (one-time purchase only): ${appName} does NOT offer auto-renewing or recurring subscriptions. Paid entitlements${profile.productId ? ` (${profile.productId})` : ""} are strictly one-time non-consumable purchases with no automatic renewal.`,
      ]
    : [
        `정기구독 없음(비소모성 1회 구매만 해당): ${appName}은 자동 갱신되는 정기구독 상품을 제공하지 않습니다. 스토어에서 제공하는 유료 상품${profile.productId ? `(${profile.productId})` : ""}은 비소모성 1회 구매만 해당하며 추가 자동 결제가 발생하지 않습니다.`,
      ];
}

function buildArticle13Paragraphs(
  profile: TermsProfile,
  appName: string,
  en: boolean,
  hasStoreIap: boolean,
): string[] {
  if (profile.billingModel === "free_no_iap") {
    return en
      ? [
          `${appName} currently has no paid purchases, so withdrawal and refund procedures for paid digital content do not apply. If paid items are introduced later, statutory consumer withdrawal rights under Article 17 of Korea's E-Commerce Act (7-day withdrawal right and statutory exceptions) will be disclosed beforehand.`,
        ]
      : [
          `${appName}은 현재 유료 상품이 없는 무료 서비스이므로 결제 청약철회 및 환불 사유가 발생하지 않습니다. 향후 유료 상품이 도입되는 경우 「전자상거래 등에서의 소비자보호에 관한 법률」 제17조에 따른 7일 이내 청약철회권 및 법정 예외 사항을 판매 전 명확히 고지합니다.`,
        ];
  }
  return en
    ? [
        `Statutory 7-day right of withdrawal: Under Article 17(1) of Korea's Act on the Consumer Protection in Electronic Commerce (전자상거래법 제17조 제1항), a user who purchases paid digital content or an in-app item may withdraw the order within 7 days from the date of receiving the written contract confirmation (or from the date the content is supplied or its provision commences, if later).`,
        `Statutory digital-content exception (cumulative requirements): Under Article 17(2)(5), the proviso to Article 17(6), and Article 21-2 of the Enforcement Decree of the same Act, withdrawal may be restricted solely for the portion of digital content whose provision has already commenced only where the Company both (i) clearly discloses the withdrawal restriction in advance where consumers can readily see it and (ii) takes statutory measures so withdrawal rights are not impeded (such as providing free-tier/preview use, partial/temporary access, or required pre-purchase information) with the user's prior notice and confirmation. For divisible digital content, withdrawal remains available for any portion whose provision has not yet commenced. Where the content differs from its display or advertisement, is performed differently from the contract (Article 17(3)), or fails to operate due to defects attributable to the Company, statutory withdrawal and refund rights apply — never a blanket “no refunds under any circumstances” rule.`,
        hasStoreIap
          ? `Store refund channel & restoration: Because store purchases for ${appName} are billed by the Apple App Store or Google Play, refund requests are submitted through the store where you paid in accordance with that store's refund process and applicable consumer law. If a duplicate charge or technical defect prevents entitlement activation, contact ${CONTACT_EMAIL} with your purchase date and store receipt reference (never send full card numbers).`
          : `Planned paid launch refunds: No charges are collected today. Once paid sales begin for ${appName}, refunds and statutory withdrawals will be processed transparently in accordance with Article 17 of Korea's E-Commerce Act and the official payment channel's refund procedures.`,
      ]
    : [
        `7일 이내 청약철회권 보장: 이용자는 「전자상거래 등에서의 소비자보호에 관한 법률」 제17조 제1항에 따라 계약내용에 관한 서면을 받은 날(그 서면을 받은 때보다 재화 등의 공급이 늦게 이루어진 경우에는 공급받거나 공급이 시작된 날)로부터 7일 이내에 유료 디지털콘텐츠 또는 인앱 상품의 청약철회(환불)를 요청할 수 있습니다.`,
        `디지털콘텐츠 제공 개시 시 청약철회 제한 요건(법정 결합 요건 준수): 같은 법 제17조 제2항 제5호, 제17조 제6항 단서 및 같은 법 시행령 제21조의2에 따라, 회사가 결제 전 소비자가 쉽게 알 수 있는 곳에 청약철회 제한 사실을 사전에 명확히 고지하고(필수) 시험 사용(무료 기능·미리보기) 제공, 한시적·일부 이용 제공 또는 상품·거래조건 정보 제공 등 법정 조치를 함께 이행하여 이용자의 사전 확인·동의를 받은 상태에서 디지털콘텐츠의 제공이 개시된 경우에 한하여 이미 제공이 개시된 부분의 청약철회가 제한될 수 있습니다. 가분적 디지털콘텐츠로 구성된 계약의 경우 제공이 개시되지 않은 부분에 대해서는 청약철회가 가능하며, 상품 내용이 표시·광고와 다르거나 계약 내용과 다르게 이행된 경우(제17조 제3항) 또는 회사의 귀책사유로 정상 제공되지 않은 경우에는 법정 기간 내에 청약철회 및 환불이 가능합니다. 회사는 법정 권리를 배제하는 ‘무조건 환불 불가’ 정책을 적용하지 않습니다.`,
        hasStoreIap
          ? `스토어 환불 절차 및 지원: ${appName}의 인앱결제는 Apple App Store 또는 Google Play를 통해 결제되므로 환불 신청은 결제한 스토어의 공식 환불 절차 및 관계 법령에 따라 처리됩니다. 중복 결제나 구매 권한 미적용 등 기술적 오류가 발생한 경우 결제일과 주문번호(카드 번호 제외)를 적어 ${CONTACT_EMAIL}로 문의해 주세요.`
          : `상용 출시 전 안내: 현재 ${appName}은 유료 결제를 받지 않습니다. 향후 유료 판매 개시 시 「전자상거래법」 제17조와 공식 결제 수단의 환불 절차에 따라 투명하게 청약철회 및 환불을 지원합니다.`,
      ];
}
