import type { TermsProfile, TermsRevision } from "@/lib/app-terms";

const REV_NEW: TermsRevision[] = [
  {
    version: "v1.0.0",
    date: ["2026-12-25 (초안·검토 후 시행)", "2026-12-25 (Draft pending review)"],
    summary: [
      "앱별 맞춤형 국문·영문 이용약관 최초 제정 (22개 표준 조항 및 도메인 특화 고지 반영)",
      "Initial app-specific Korean & English Terms of Use (22 standard articles & domain notices)",
    ],
  },
];

function upgradedRevisions(priorDateKo: string, priorDateEn: string, priorNoteKo: string, priorNoteEn: string): TermsRevision[] {
  return [
    {
      version: "v1.0.0",
      date: [priorDateKo, priorDateEn],
      summary: [priorNoteKo, priorNoteEn],
    },
    {
      version: "v1.1.0",
      date: ["2026-12-25 (초안·검토 후 시행)", "2026-12-25 (Draft pending review)"],
      summary: [
        "국문·영문 통합 22개 조항 전면 정비, 전자상거래법 청약철회·약관규제법 면책 한계·선택적 분석 도구 별도 동의·도메인 특화 고지 반영",
        "Full bilingual upgrade to 22 articles covering statutory withdrawal, fairness liability boundaries, separate optional analytics consent, and domain notices",
      ],
    },
  ];
}

/**
 * Group 1 (30 apps):
 * - Finance / Ledger / Billing (9)
 * - Health / Medical / Sleep / Baby / Pet (15)
 * - Camera / Photo / Video / Audio (5)
 * - Social / Matching (1: highland)
 */
export const TERMS_PROFILES_GROUP_1: Record<string, TermsProfile> = {
  // ─── FINANCE / LEDGER / BILLING (9) ───
  "sanda-ledger": {
    slug: "sanda-ledger",
    domain: "finance",
    version: "v1.1.0",
    revisions: upgradedRevisions("2026-12-22", "2026-12-22", "초기 한국어 이용약관 및 Connect 구독 약관 게시", "Initial Korean terms and Connect subscription terms published"),
    releaseStatus: [
      "홈페이지에서 Android 1.1.0 APK를 무료(무광고·무결제)로 직접 배포 중이며, App Store 및 Google Play 스토어 출시와 선택형 Connect 가족 공유 기능을 준비 중입니다.",
      "Android 1.1.0 APK (ad-free, no IAP) is distributed directly on this website; App Store / Google Play store release and optional Connect family sharing are in preparation.",
    ],
    billingModel: "connect_plus_ad_free",
    productId: "sanda_ledger_remove_ads",
    entitlement: "ad_free",
    npaOnly: false,
    purpose: [
      "이 약관은 산다가계부(SANDA Ledger)에서 수입·지출, 계좌 잔액, 월 예산, 거래 내역을 기록·정산하고 향후 Connect 공유 장부를 이용하는 조건을 정합니다.",
      "These Terms govern recording income, expenses, account balances, monthly budgets, and optional future Connect shared ledgers in SANDA Ledger.",
    ],
    keyTerms: [
      "본 약관에서 ‘로컬 장부’란 이용자 기기의 SQLite 데이터베이스에 저장되는 계좌·거래·예산·메모 기록을, ‘평생소장(ad_free)’이란 1회 비소모성 광고 제거 상품을, ‘Connect 구독’이란 출시 후 제공 예정인 가족·기기 간 공유 장부 정기구독을 말합니다.",
      "In these Terms, “Local Ledger” means accounts, transactions, budgets, and notes stored in on-device SQLite; “Lifetime Ad Removal (ad_free)” means the one-time non-consumable purchase; “Connect Subscription” means the planned cross-device shared-ledger subscription.",
    ],
    liveFeatures: [
      "계좌별 시작 잔액과 수입·지출·이체 기록, 달력·분류별 지출 통계, 월 예산 관리, 거래처·메모 검색, 장부 내보내기·백업(Android 1.1.0 APK 및 개발 빌드 기준).",
      "Per-account starting balances, income/expense/transfer entries, calendar and category statistics, monthly budgets, transaction search, and manual ledger export/backup.",
    ],
    plannedFeatures: [
      "App Store·Google Play 스토어 배포(AdMob/UMP·RevenueCat 평생소장 선택 구매), 가족과 함께 쓰는 Connect 공유 장부 및 기기 간 동기화(현재 미판매·미개시).",
      "App Store / Google Play distribution (optional AdMob/UMP and RevenueCat lifetime ad removal) and Connect shared family ledger sync (not yet sold or launched).",
    ],
    userDuties: [
      "이용자는 계좌 시작 잔액, 거래 금액, 분류, 이체 내역을 정확히 입력하고 실제 금융기관 잔액과 주기적으로 대조할 책임이 있습니다. 장부를 타인과 공유하거나 내보낼 때 포함된 개인·금융 메모를 사전에 확인해야 합니다.",
      "You are responsible for entering accurate starting balances, amounts, categories, and transfers, reconciling them against actual bank statements, and checking private notes before exporting or sharing a ledger.",
    ],
    prohibitedConduct: [
      "산다가계부를 불법 자금 세탁·허위 회계 증빙 위조에 이용하거나, 향후 Connect 공유 장부에 타인의 금융·개인정보를 무단으로 게시하는 행위를 금지합니다.",
      "Using SANDA Ledger for unlawful accounting falsification or posting another person's private financial information to a future shared ledger without consent is prohibited.",
    ],
    ugcRule: [
      "이용자가 입력한 거래 메모, 분류명, 영수증 첨부 이미지 및 내보낸 장부 파일의 권리와 관리 책임은 이용자에게 있습니다. 회사는 로컬 장부 내용을 서버에 수집·이용하지 않습니다.",
      "You retain all rights and responsibility for transaction notes, custom categories, receipt photos, and exported ledger files. SANDA does not collect or use local ledger contents on its servers.",
    ],
    storageEngine: [
      "계좌·거래·예산 데이터는 기기 내부 SQLite 데이터베이스에 저장됩니다. 직접 내보낸 백업·장부 파일은 선택한 공유 위치의 정책을 따릅니다. 기기 분실·초기화·앱 삭제 시 회사는 로컬 장부를 복구할 수 없으므로 사전에 백업해 주세요.",
      "Accounts, transactions, and budgets are stored in an on-device SQLite database. Exported files follow the destination you choose. SANDA cannot recover lost local ledgers after device loss or app removal; please back up beforehand.",
    ],
    domainSpecialTitle: ["금융·가계부 서비스 고지 (비투자자문·참고 계산)", "Financial & Ledger Notice (No Investment Advice)"],
    domainSpecialClauses: [
      ["비금융기관·비투자자문: 산다가계부는 실제 계좌 이체·송금·결제를 실행하지 않으며, 재무 진단, 세무·회계 자문 또는 금융상품·투자 추천을 제공하지 않습니다.",
        "Not a financial institution or advisor: SANDA Ledger does not execute transfers or payments and provides no financial, tax, accounting, or investment advice or product recommendations."],
      ["계산 참고값 및 자동입력·알림 한계: 잔액·예산·통계는 사용자가 입력한 기록을 바탕으로 계산한 참고값입니다. 영수증 촬영·알림 파싱 등 보조 입력을 사용하는 경우 오인식·누락이 발생할 수 있으므로 실제 금융기관 명세서와 세율·환율을 이용자가 최종 확인해야 합니다.",
        "Reference calculations & input limits: Balances and statistics are estimates based on your entries. Any receipt or notification-assisted entry may misread or miss items; always verify figures, exchange rates, and tax obligations against official bank statements."],
      ["백업 및 삭제 위험: 앱 삭제 또는 로컬 데이터 초기화 시 기기 내 장부가 영구 삭제되며, 내보낸 평문 백업 파일은 타인에게 노출되지 않도록 안전하게 보관해야 합니다.",
        "Backup and deletion risk: Uninstalling or clearing app data permanently erases the local ledger. Keep exported files secure to prevent unintended disclosure."],
    ],
  },
  hakgisallim: {
    slug: "hakgisallim",
    domain: "finance",
    version: "v1.1.0",
    revisions: upgradedRevisions("2026-12-22", "2026-12-22", "초기 한국어 이용약관 게시", "Initial Korean terms published"),
    releaseStatus: [
      "비공개 개발판(버전 0.2.0)이며 스토어 출시를 준비 중입니다. 기본 개발 빌드에는 광고와 결제가 꺼져 있습니다.",
      "Private development build (v0.2.0) preparing for store release; ads and purchases are off by default.",
    ],
    billingModel: "one_time_ad_free",
    productId: "hakgisallim_remove_ads",
    entitlement: "ad_free",
    npaOnly: false,
    purpose: [
      "이 약관은 학기살림(Hakgisallim)을 이용하여 학기 예산, 원화·달러 지출, 기숙사비 등 예정지출과 일일 가용 생활비를 관리하는 조건을 정합니다.",
      "These Terms govern managing semester budgets, KRW/USD expenses, planned costs such as housing, and daily allowance estimates in Hakgisallim.",
    ],
    keyTerms: [
      "‘학기 예산 기록’이란 이용자가 직접 입력한 기간별 예산, 원화·달러 거래, 사용자 설정 환율 및 예정지출 항목을 말합니다.",
      "“Semester Budget Records” means period budgets, KRW/USD transactions, user-entered exchange rates, and planned expense entries saved on your device.",
    ],
    liveFeatures: [
      "원화·달러 지출 기록 및 거래 당시 환율 보관, 예정지출 분리 차감, 일일 가용 생활비 계산, 월별 달력 조회 및 지난 거래 재기록.",
      "KRW/USD expense logging with saved transaction exchange rates, planned-expense separation, daily allowance calculation, monthly calendar view, and repeat entry.",
    ],
    plannedFeatures: [
      "App Store·Google Play 출시, 스토어 빌드 내 선택적 광고(AdMob/UMP) 및 1회 평생 광고 제거(hakgisallim_remove_ads → ad_free).",
      "App Store / Google Play release with optional store ads (AdMob/UMP) and one-time ad removal (hakgisallim_remove_ads → ad_free).",
    ],
    userDuties: [
      "이용자는 예산 기간, 원화·달러 금액, 환율, 예정지출 항목을 정확히 입력하고 실제 은행 잔액 및 카드 청구 환율과 직접 대조해야 합니다.",
      "You must enter accurate budget dates, KRW/USD amounts, exchange rates, and planned costs, and compare them against actual bank balances and card-issuer exchange rates.",
    ],
    prohibitedConduct: [
      "앱의 계산 결과를 공식 세무·장학금 정산 증빙으로 위조하거나 앱의 광고·결제 검증 로직을 우회·변조하는 행위를 금지합니다.",
      "Falsifying app calculations as official financial/tax statements or bypassing app ad/purchase verification is prohibited.",
    ],
    ugcRule: [
      "이용자가 입력한 거래 메모와 예산 항목의 권리는 이용자에게 귀속되며 회사 서버로 전송되지 않습니다.",
      "You own all transaction notes and budget items you enter; nothing is uploaded to SANDA servers.",
    ],
    storageEngine: [
      "모든 예산·환율·거래 데이터는 기기 내 SQLite 데이터베이스에 저장됩니다. Android 자동 백업에서 제외되며 iPhone은 iCloud/컴퓨터 백업 설정에 따릅니다. 기기 변경이나 앱 삭제 시 로컬 기록은 복구할 수 없습니다.",
      "All budgets, exchange rates, and transactions are stored in an on-device SQLite database (excluded from Android auto-backup; iPhone follows iCloud/computer settings). Local data cannot be recovered by SANDA if deleted.",
    ],
    domainSpecialTitle: ["생활비·환율 계산 고지 (비금융·참고값)", "Budget & Currency Notice (Reference Only)"],
    domainSpecialClauses: [
      ["비투자자문·비금융상품추천: 학기살림은 개인 생활비 기록 도구이며 금융·투자·세무 자문이나 금융상품 추천을 제공하지 않습니다.",
        "No financial advice: Hakgisallim is a personal budgeting log and provides no financial, investment, tax advice, or product recommendations."],
      ["환율·잔액 사용자 확인 책임: 원화·달러 환산과 일일 생활비 계산은 이용자가 직접 입력한 환율과 기간을 기준으로 한 참고값입니다. 실제 은행 잔액, 카드 해외결제 수수료 및 적용 환율은 이용 중인 금융기관에서 직접 확인해야 합니다.",
        "Exchange rate and balance verification: KRW/USD conversions and daily allowances are reference estimates based on your inputs. Always confirm real balances, FX spreads, and bank fees with your financial institution."],
    ],
  },
  moimsettle: {
    slug: "moimsettle",
    domain: "finance",
    version: "v1.1.0",
    revisions: upgradedRevisions("2026-12-22", "2026-12-22", "초기 한국어 이용약관 게시", "Initial Korean terms published"),
    releaseStatus: [
      "비공개 개발판(버전 0.1.0)이며 스토어 출시를 준비 중입니다. 기본 개발 빌드에는 광고와 결제가 꺼져 있습니다.",
      "Private development build (v0.1.0) preparing for store release; ads and purchases are off by default.",
    ],
    billingModel: "one_time_ad_free",
    productId: "moimsettle_remove_ads",
    entitlement: "ad_free",
    npaOnly: false,
    purpose: [
      "이 약관은 모임정산(Moimsettle)에서 여행·모임의 공동 경비를 참여자별로 분배 계산하고 상환 이력을 기록하는 이용 조건을 정합니다.",
      "These Terms govern splitting shared group expenses among participants and logging repayments offline in Moimsettle.",
    ],
    keyTerms: [
      "‘모임 정산 기록’이란 이용자가 직접 입력한 모임명, 참여자 이름, 지출 금액, 결제자, 분배 내역 및 상환 완료 표시를 말합니다.",
      "“Settlement Records” means group names, participant names, expense amounts, payers, split shares, and manual repayment marks entered on the device.",
    ],
    liveFeatures: [
      "모임별 참여자·결제자 등록, 항목별 참여자 선택 원 단위 분배, 최소 송금 정산 금액 계산, 상환 완료 수동 기록.",
      "Group participant/payer setup, per-expense participant selection and KRW rounding splits, net settlement calculation, and manual repayment tracking.",
    ],
    plannedFeatures: [
      "App Store·Google Play 출시, 스토어 빌드 내 선택적 광고(AdMob/UMP) 및 1회 평생 광고 제거(moimsettle_remove_ads → ad_free).",
      "App Store / Google Play release with optional store ads (AdMob/UMP) and one-time ad removal (moimsettle_remove_ads → ad_free).",
    ],
    userDuties: [
      "이용자는 참여자별 지출 분담 비율과 금액을 모임 구성원과 확인해야 하며, 실제 송금은 이용 중인 은행·간편송금 수단에서 직접 실행해야 합니다.",
      "You are responsible for confirming split amounts with group members and executing actual money transfers through your own bank or payment service.",
    ],
    prohibitedConduct: [
      "타인의 실명·연락처·정산 내역을 동의 없이 외부에 공개하거나, 모임정산의 상환 기록을 실제 금융 이체 확인증으로 기망하는 행위를 금지합니다.",
      "Publishing participants' personal data without consent or misrepresenting manual repayment marks as official bank transfer receipts is prohibited.",
    ],
    ugcRule: [
      "이용자가 입력한 모임명, 참여자 별칭, 지출 메모는 이용자 기기에만 보관되며 회사가 이를 수집·활용하지 않습니다.",
      "Group names, participant labels, and expense notes remain on your device and are not collected or used by SANDA.",
    ],
    storageEngine: [
      "모임·지출·상환 기록은 기기 내 SQLite 데이터베이스에 저장됩니다. 모임을 삭제하거나 앱을 삭제하면 로컬 정산 내역이 지워지며 회사는 이를 복구할 수 없습니다.",
      "Groups, expenses, and repayment records are stored in an on-device SQLite database. Deleting a group or uninstalling the app erases local data permanently.",
    ],
    domainSpecialTitle: ["공동 경비 정산 고지 (실제 송금 기능 없음)", "Expense Splitting Notice (No Money Transfers)"],
    domainSpecialClauses: [
      ["비송금·비금융중개: 모임정산은 정산 금액을 계산하는 오프라인 도구이며 실제 송금·결제·에스크로 기능을 제공하지 않습니다. 앱 내 ‘상환 완료’는 이용자가 남기는 개인 메모에 불과합니다.",
        "No transfers or financial intermediation: Moimsettle calculates split amounts offline and never transfers funds. Marking a repayment complete is solely a personal note."],
      ["단수 처리 및 정산 분쟁: 원 단위 반올림·나눗셈 단수 차이와 참여자 간 금전 정산 책임은 당사자 간 합의에 따르며, 회사는 모임 구성원 간의 금전 분쟁에 개입하지 않습니다.",
        "Rounding and member disputes: Rounding differences and settlement obligations are solely between participants; SANDA is not a party to member payment disputes."],
    ],
  },
  subradar: {
    slug: "subradar",
    domain: "finance",
    version: "v1.0.0",
    revisions: REV_NEW,
    releaseStatus: [
      "출시 준비 중(버전 1.0.0)이며 App Store 및 Google Play 출시를 준비하고 있습니다. 기본 개발 빌드는 광고·결제가 꺼져 있습니다.",
      "Preparing for release (v1.0.0) on the App Store and Google Play; ads and purchases are off by default.",
    ],
    billingModel: "one_time_ad_free",
    productId: "subradar_remove_ads",
    entitlement: "ad_free",
    npaOnly: true,
    bannerPlacement: [
      "스토어 버전에서 광고를 켜면 분석 화면 하단(analytics-footer-banner)에만 비개인화 배너를 표시합니다.",
      "If ads are enabled in store builds, a single non-personalized banner appears only at the bottom of Analytics (analytics-footer-banner).",
    ],
    purpose: [
      "이 약관은 SubRadar에서 정기구독 목록, 요금 변동 이력, 무료 체험 종료일 및 사전 갱신 알림을 오프라인으로 관리하는 조건을 정합니다.",
      "These Terms govern tracking recurring subscriptions, price history, free-trial end dates, and local renewal reminders in SubRadar.",
    ],
    keyTerms: [
      "‘구독 추적 기록’이란 이용자가 직접 입력한 외부 서비스명, 결제 금액·통화, 결제 주기, 체험 종료일 및 알림 설정을 말합니다.",
      "“Subscription Tracking Records” means manually entered service names, prices, currencies, billing cycles, trial end dates, and local reminder schedules.",
    ],
    liveFeatures: [
      "구독·무료 체험 목록 및 요금 변동 기록, 월간·연간 합계 분석, 사용자 설정 환율 환산, 기기 로컬 갱신 사전 알림.",
      "Subscription and trial tracking, price change history, monthly/yearly totals, custom currency conversion, and local renewal reminders.",
    ],
    plannedFeatures: [
      "App Store·Google Play 출시, 분석 화면 하단 비개인화 배너 및 1회 평생 광고 제거(subradar_remove_ads → ad_free).",
      "App Store / Google Play release with non-personalized Analytics footer banner and one-time ad removal (subradar_remove_ads → ad_free).",
    ],
    userDuties: [
      "이용자는 외부 구독 서비스의 실제 결제일·금액·해지 조건을 해당 서비스 사업자에서 직접 확인하고, 해지 시 반드시 해당 서비스 또는 스토어에서 직접 해지 절차를 밟아야 합니다.",
      "You must verify billing dates, amounts, and cancellation deadlines directly with each subscription provider and cancel unwanted subscriptions directly with them.",
    ],
    prohibitedConduct: [
      "SubRadar를 통해 타인의 결제 내역을 무단 수집하거나, SubRadar의 항목 삭제만으로 외부 정기결제가 해지된다고 오인하게 하는 허위 안내를 유포하는 행위를 금지합니다.",
      "Misusing SubRadar to compile unauthorized third-party billing data or misrepresenting entry deletion as actual subscription cancellation is prohibited.",
    ],
    ugcRule: [
      "이용자가 입력한 구독 메모, 분류 및 내보낸 파일의 권리는 이용자에게 있으며 회사 서버로 전송되지 않습니다.",
      "Subscription entries, notes, and exports belong to you and are never uploaded to SANDA servers.",
    ],
    storageEngine: [
      "구독 목록과 요금 변동 이력은 기기 내 SQLite 데이터베이스에 저장됩니다. 은행·카드사 계정에 연결하지 않으며, 앱 삭제 또는 데이터 초기화 시 로컬 기록이 지워집니다(외부 서비스의 실제 구독은 유지됨).",
      "Subscriptions and price history are stored in on-device SQLite with no bank/card login. Clearing app data erases local entries without cancelling actual external subscriptions.",
    ],
    domainSpecialTitle: ["구독 관리 고지 (자동 해지 불가·알림 한계)", "Subscription Tracker Notice (No Auto-Cancel & Alert Limits)"],
    domainSpecialClauses: [
      ["외부 구독 해지 불가·비금융자문: SubRadar는 은행·카드사에 연동되지 않으며, 앱에서 구독 항목을 삭제해도 실제 외부 서비스의 정기결제는 해지되지 않습니다. 투자·재무 자문을 제공하지 않습니다.",
        "No external cancellation or financial advice: SubRadar does not connect to banks or cancel third-party subscriptions. Deleting an entry never stops external billing, and no financial advice is provided."],
      ["알림 지연·누락 및 환율 참고값: 갱신·무료 체험 종료 알림은 기기 절전·방해금지·권한 설정에 따라 지연되거나 울리지 않을 수 있으며, 환율 환산 금액은 참고값입니다. 중요한 갱신·해지 마감은 직접 관리해야 합니다.",
        "Notification limits & FX estimates: Renewal and trial reminders may be delayed or suppressed by OS power-saving or Do Not Disturb settings, and FX totals are estimates. Always track critical deadlines directly."],
    ],
  },
  shiftflow: {
    slug: "shiftflow",
    domain: "finance",
    version: "v1.0.0",
    revisions: REV_NEW,
    releaseStatus: [
      "출시 준비 중(버전 1.0.0)이며 App Store 및 Google Play 출시를 준비하고 있습니다. 기본 개발 빌드는 광고·결제가 꺼져 있습니다.",
      "Preparing for release (v1.0.0) on the App Store and Google Play; ads and purchases are off by default.",
    ],
    billingModel: "one_time_ad_free",
    productId: "shiftflow_remove_ads",
    entitlement: "ad_free",
    npaOnly: true,
    bannerPlacement: [
      "스토어 버전에서 광고를 켜면 급여 요약 화면 하단(pay-summary-footer-banner)에만 비개인화 배너를 표시합니다.",
      "If ads are enabled in store builds, a non-personalized banner appears only at the bottom of Pay summary (pay-summary-footer-banner).",
    ],
    protectedScreens: [
      "근무표 입력·패턴 편집 화면에는 광고가 없습니다.",
      "No ads appear on schedule and pattern editors.",
    ],
    purpose: [
      "이 약관은 ShiftFlow에서 교대 근무표 패턴을 작성하고 시급·수당 설정에 따른 예상 급여를 오프라인으로 계산하며 ICS 일정으로 내보내는 조건을 정합니다.",
      "These Terms govern creating shift rotations, estimating pay from hourly rates and allowances, and exporting ICS schedules offline in ShiftFlow.",
    ],
    keyTerms: [
      "‘근무·급여 추정 기록’이란 이용자가 직접 입력한 근무 유형, 교대 패턴, 근무·휴게 시간, 시급, 야간·연장·휴일 수당 설정 및 산출된 예상 급여를 말합니다.",
      "“Shift & Pay Estimates” means user-entered shift types, rotations, work/break hours, hourly rates, allowance rules, and estimated pay calculations.",
    ],
    liveFeatures: [
      "교대 근무 유형·반복 패턴 편집, 자정 초과 근무 및 휴게 시간 반영 예상 급여 계산, 캘린더용 ICS 파일 내보내기.",
      "Shift type and rotation editing, overnight/break-aware pay estimation, and ICS calendar export.",
    ],
    plannedFeatures: [
      "App Store·Google Play 출시, 급여 요약 하단 비개인화 배너 및 1회 평생 광고 제거(shiftflow_remove_ads → ad_free).",
      "App Store / Google Play release with Pay summary non-personalized banner and one-time ad removal (shiftflow_remove_ads → ad_free).",
    ],
    userDuties: [
      "이용자는 본인의 근로계약서·취업규칙·법정 근로기준에 맞게 시급·휴게시간·가산수당을 직접 설정하고, 실제 급여는 회사의 공식 급여명세서와 대조해야 합니다. ICS 내보내기 전 공유 캘린더의 공개 범위를 확인해야 합니다.",
      "You must configure hourly rates, breaks, and overtime rules to match your employment contract, verify final wages against your official payslip, and review calendar visibility before importing ICS exports.",
    ],
    prohibitedConduct: [
      "ShiftFlow의 예상 급여 추정치를 공식 원천징수영수증이나 급여명세서로 위조하거나 타인의 근무표를 무단 유포하는 행위를 금지합니다.",
      "Falsifying ShiftFlow estimates as official payslips or tax statements, or sharing another person's work schedule without consent, is prohibited.",
    ],
    ugcRule: [
      "이용자가 작성한 근무표, 패턴, ICS 파일의 권리와 관리 책임은 이용자에게 있습니다.",
      "You retain ownership and responsibility for your shift schedules, patterns, and exported ICS files.",
    ],
    storageEngine: [
      "근무표와 급여 설정은 기기 내 SQLite 데이터베이스에 저장됩니다. 외부 캘린더로 가져간 ICS 일정은 해당 캘린더 앱에서 별도로 삭제·관리해야 합니다.",
      "Schedules and pay settings are stored in on-device SQLite. ICS events imported into external calendars must be managed or deleted in those calendar apps.",
    ],
    domainSpecialTitle: ["예상 급여 계산 고지 (노무·세무 자문 아님)", "Estimated Pay Notice (Not Payroll or Tax Advice)"],
    domainSpecialClauses: [
      ["비노무·비세무자문: ShiftFlow의 급여 계산은 입력값에 따른 참고용 추정치이며, 근로기준법·세법·4대보험 공제·취업규칙 해석을 대신하지 않습니다.",
        "Not payroll, legal, or tax advice: ShiftFlow pay figures are illustrative estimates from your inputs and do not replace labor-law, payroll, social-insurance, or tax calculations."],
      ["공식 급여명세서 우선: 실제 지급액, 세금, 수당 산정 기준은 반드시 소속 사업장의 급여명세서와 근로계약서를 기준으로 확인해야 합니다.",
        "Official payslip controls: Always rely on your employer's official payslip and employment contract for binding wages, taxes, and allowances."],
    ],
  },
  billcraft: {
    slug: "billcraft",
    domain: "finance",
    version: "v1.0.0",
    revisions: REV_NEW,
    releaseStatus: [
      "출시 준비 중(버전 1.0.0)이며 App Store 및 Google Play 출시를 준비하고 있습니다. 기본 개발 빌드는 광고·결제가 꺼져 있습니다.",
      "Preparing for release (v1.0.0) on the App Store and Google Play; ads and purchases are off by default.",
    ],
    billingModel: "one_time_ad_free",
    productId: "billcraft_remove_ads",
    entitlement: "ad_free",
    npaOnly: true,
    bannerPlacement: [
      "스토어 버전에서 광고를 켜면 보관함 문서 목록 하단(archive-footer-banner)에만 비개인화 배너를 표시합니다.",
      "If ads are enabled in store builds, a non-personalized banner appears only at the bottom of the Documents list (archive-footer-banner).",
    ],
    protectedScreens: [
      "문서 작성·인쇄 화면에는 광고가 없습니다.",
      "No ads appear on the editor or print screen.",
    ],
    purpose: [
      "이 약관은 BillCraft에서 프리랜서·개인사업자의 견적서·청구서를 작성하고 미수금 및 부분 입금 내역을 오프라인으로 관리하는 조건을 정합니다.",
      "These Terms govern drafting quotes and invoices and tracking receivables and partial payments offline in BillCraft.",
    ],
    keyTerms: [
      "‘청구·거래 문서’란 이용자가 직접 입력한 상호, 사업자번호, 계좌 정보, 고객사, 품목·단가, 세율, 할인, 견적서·청구서 및 입금 기록을 말합니다.",
      "“Billing Documents” means business details, tax IDs, bank details, clients, line items, tax rates, discounts, quotes, invoices, and payment entries saved locally.",
    ],
    liveFeatures: [
      "견적서·청구서 작성 및 인쇄·공유, 통화·할인·세율 계산, 부분 입금 및 미수금 잔액 추적, 오프라인 로컬 보관.",
      "Quote and invoice authoring, printable/shareable export, currency/discount/tax totals, partial payment and receivables tracking, and offline local storage.",
    ],
    plannedFeatures: [
      "App Store·Google Play 출시, 보관함 문서 목록 하단 비개인화 배너 및 1회 평생 광고 제거(billcraft_remove_ads → ad_free).",
      "App Store / Google Play release with Documents footer non-personalized banner and one-time ad removal (billcraft_remove_ads → ad_free).",
    ],
    userDuties: [
      "이용자는 견적서·청구서의 세율, 부가가치세, 통화, 사업자 정보, 계좌번호와 수신처를 발송 전에 직접 검증해야 하며, 법정 전자세금계산서 발행 의무는 국세청 등 공식 시스템에서 별도로 이행해야 합니다.",
      "You must verify tax rates, VAT, currencies, business/bank details, and recipients before sending any document, and fulfill statutory electronic tax-invoice filing through official tax systems.",
    ],
    prohibitedConduct: [
      "허위 청구서·세금계산서 작성, 타인 상호·사업자번호 도용, 불법 추심 또는 사기적 청구 목적으로 BillCraft를 사용하는 행위를 금지합니다.",
      "Creating fraudulent invoices, impersonating another business or tax ID, or using BillCraft for deceptive billing is prohibited.",
    ],
    ugcRule: [
      "이용자가 작성한 견적서·청구서·고객 정보 및 내보낸 문서의 권리와 보관·발송 책임은 전적으로 이용자에게 있습니다.",
      "You retain full ownership and responsibility for quotes, invoices, client data, and exported documents.",
    ],
    storageEngine: [
      "사업자·고객·계좌·문서·입금 내역은 기기 내 SQLite 데이터베이스에만 저장됩니다. 앱 저장공간 삭제 시 모든 문서가 지워지며 이미 외부로 발송한 문서나 실제 거래에는 영향을 주지 않습니다.",
      "Business, client, bank, document, and payment records stay in on-device SQLite. Clearing app storage erases local documents without affecting already-sent documents or real payments.",
    ],
    domainSpecialTitle: ["청구서·세율 고지 (전자세금계산서·결제 대행 아님)", "Invoicing & Tax Notice (Not Official Tax Filing or Payment Processing)"],
    domainSpecialClauses: [
      ["비세무·비결제대행: BillCraft는 오프라인 문서 작성 도구이며 자금 이체·결제 대행·국세청 전자세금계산서 발행을 수행하지 않습니다. 세무·회계·법률 자문을 제공하지 않습니다.",
        "No payment processing or tax filing: BillCraft is an offline drafting tool and does not transfer funds, process payments, file official tax invoices, or provide tax/accounting/legal advice."],
      ["세율·기재사항 검증 책임: 각 국가·거래별 부가가치세·원천징수·필수 기재사항의 정확성과 법적 효력은 이용자가 직접 확인하고 책임집니다.",
        "Tax and compliance verification: You are solely responsible for verifying applicable VAT, withholding taxes, exchange rates, and statutory invoice requirements."],
    ],
  },
  debtsnow: {
    slug: "debtsnow",
    domain: "finance",
    version: "v1.0.0",
    revisions: REV_NEW,
    releaseStatus: [
      "출시 준비 중(버전 1.0.0)이며 App Store 및 Google Play 출시를 준비하고 있습니다. 기본 개발 빌드는 광고·결제가 꺼져 있습니다.",
      "Preparing for release (v1.0.0) on the App Store and Google Play; ads and purchases are off by default.",
    ],
    billingModel: "one_time_ad_free",
    productId: "debtsnow_remove_ads",
    entitlement: "ad_free",
    npaOnly: true,
    bannerPlacement: [
      "스토어 버전에서 광고를 켜면 전략 탭 하단(plan-footer-banner)에만 비개인화 배너를 표시합니다.",
      "If ads are enabled in store builds, a non-personalized banner appears only at the bottom of the Plan tab (plan-footer-banner).",
    ],
    purpose: [
      "이 약관은 DebtSnow에서 대출·카드 부채 잔액과 연이율(APR)을 입력해 눈덩이(Snowball)·눈사태(Avalanche) 상환 전략을 오프라인으로 시뮬레이션하는 조건을 정합니다.",
      "These Terms govern entering debt balances and APRs to simulate Snowball and Avalanche payoff schedules offline in DebtSnow.",
    ],
    keyTerms: [
      "‘부채 시뮬레이션 기록’이란 이용자가 직접 입력한 부채명, 잔액, 연이율(APR), 최소 납입액, 추가·일시 상환 계획 및 월별 체크인 기록을 말합니다.",
      "“Debt Simulation Records” means user-entered debt names, balances, APRs, minimum payments, extra/lump-sum plans, and monthly check-ins.",
    ],
    liveFeatures: [
      "다중 부채·금리·통화 등록, 눈덩이·눈사태 상환 일정 및 이자 절감 비교 시뮬레이션, 월별 납입 체크, 백업 내보내기.",
      "Multi-debt balance/APR/currency tracking, Snowball vs. Avalanche payoff and interest comparisons, monthly check-ins, and manual backup export.",
    ],
    plannedFeatures: [
      "App Store·Google Play 출시, 전략 탭 하단 비개인화 배너 및 1회 평생 광고 제거(debtsnow_remove_ads → ad_free).",
      "App Store / Google Play release with Plan tab non-personalized banner and one-time ad removal (debtsnow_remove_ads → ad_free).",
    ],
    userDuties: [
      "이용자는 대출 계약서와 청구서에 기재된 실제 이율, 중도상환수수료, 연체이자, 복리 계산 방식을 금융기관에서 직접 확인하고 상환 계획을 결정해야 합니다.",
      "You must verify actual interest rates, prepayment penalties, compounding rules, and due dates directly from your loan agreements and lender statements.",
    ],
    prohibitedConduct: [
      "DebtSnow의 시뮬레이션 결과를 금융기관의 공식 상환 스케줄표로 오용하거나 타인의 금융 부채 정보를 무단 입력·공유하는 행위를 금지합니다.",
      "Misrepresenting DebtSnow simulations as official lender amortization schedules or sharing another person's debt data without consent is prohibited.",
    ],
    ugcRule: [
      "이용자가 입력한 부채 내역과 내보낸 파일의 권리는 이용자에게 있으며 회사 서버로 전송되지 않습니다.",
      "You own all debt entries and exported files; nothing is uploaded to SANDA servers.",
    ],
    storageEngine: [
      "모든 부채·금리·납입 기록은 기기 내 SQLite 데이터베이스에만 저장되며 은행·카드사 로그인이나 계좌 연결이 없습니다. 앱 삭제 시 로컬 기록이 삭제되며 실제 대출 계약에는 영향을 주지 않습니다.",
      "All debt entries stay in on-device SQLite with no bank or card login. Removing the app erases local records without affecting actual loans.",
    ],
    domainSpecialTitle: ["부채 상환 시뮬레이션 고지 (비재무자문·비금융연동)", "Debt Simulation Notice (Not Financial Advice)"],
    domainSpecialClauses: [
      ["비재무자문·비금융상품추천: DebtSnow는 단순 수학적 참고 시뮬레이터이며, 전문 재무·신용·채무조정·법률 자문이나 대출·대환 상품 추천을 제공하지 않습니다.",
        "Not financial or credit advice: DebtSnow is a mathematical reference simulator and provides no financial, credit, debt-counseling, legal advice, or lending product recommendations."],
      ["이자·수수료 오차 가능성: 실제 대출의 일할 계산, 중도상환수수료, 변동금리, 세금·수수료에 따라 시뮬레이션 결과와 실제 상환액은 달라질 수 있습니다.",
        "Calculation variances: Actual interest accrual, variable rates, prepayment fees, and lender billing cycles may differ from illustrative simulations."],
    ],
  },
  timebill: {
    slug: "timebill",
    domain: "finance",
    version: "v1.0.0",
    revisions: REV_NEW,
    releaseStatus: [
      "출시 준비 중(버전 1.0.0)이며 App Store 및 Google Play 출시를 준비하고 있습니다. 기본 개발 빌드는 광고·결제가 꺼져 있습니다.",
      "Preparing for release (v1.0.0) on the App Store and Google Play; ads and purchases are off by default.",
    ],
    billingModel: "one_time_ad_free",
    productId: "timebill_remove_ads",
    entitlement: "ad_free",
    npaOnly: true,
    bannerPlacement: [
      "스토어 버전에서 광고를 켜면 리포트 화면 하단(reports-footer-banner)에만 비개인화 배너를 표시합니다.",
      "If ads are enabled in store builds, a non-personalized banner appears only at the bottom of Reports (reports-footer-banner).",
    ],
    protectedScreens: [
      "타이머 화면에는 광고가 없습니다.",
      "No ads appear on the timer screen.",
    ],
    purpose: [
      "이 약관은 TimeBill에서 프리랜서·컨설턴트가 프로젝트별 작업 시간을 측정하고 올림 규칙·시급·초과근무 배율을 적용해 타임시트를 산출·내보내는 조건을 정합니다.",
      "These Terms govern timing freelance project hours, applying rounding rules, hourly rates, and overtime multipliers, and exporting client timesheets offline in TimeBill.",
    ],
    keyTerms: [
      "‘타임시트 기록’이란 이용자가 입력한 프로젝트·고객사명, 시급·통화, 시간 올림 규칙(6분·15분 등), 초과근무 배율, 작업 시작·종료 시각 및 휴식 시간을 말합니다.",
      "“Timesheet Records” means project/client names, hourly rates, currencies, rounding increments (6/15 min, etc.), overtime multipliers, work timestamps, and breaks.",
    ],
    liveFeatures: [
      "앱 종료 후에도 시작 시각 기준으로 이어지는 작업 타이머, 올림 규칙·휴식 차감·초과근무 청구액 계산, HTML·CSV·JSON 타임시트 내보내기.",
      "Persistent-start work timer, rounding/break/overtime billable calculation, and HTML/CSV/JSON timesheet exports.",
    ],
    plannedFeatures: [
      "App Store·Google Play 출시, 리포트 화면 하단 비개인화 배너 및 1회 평생 광고 제거(timebill_remove_ads → ad_free).",
      "App Store / Google Play release with Reports footer non-personalized banner and one-time ad removal (timebill_remove_ads → ad_free).",
    ],
    userDuties: [
      "이용자는 고객과의 용역 계약에 맞는 시급·올림 규칙·휴식 차감 기준을 적용해야 하며, HTML·CSV·JSON 타임시트를 고객에게 전달하기 전에 금액·세금·수신처를 직접 검증해야 합니다.",
      "You must apply rates, rounding rules, and break deductions consistent with your client agreement, and verify amounts, taxes, and recipients before sending timesheets.",
    ],
    prohibitedConduct: [
      "허위 작업 시간 조작·과다 청구 또는 고객사의 비밀 프로젝트 정보를 무단 유출하는 목적으로 서비스를 사용하는 행위를 금지합니다.",
      "Fabricating billable hours or leaking confidential client project details through exported files is prohibited.",
    ],
    ugcRule: [
      "이용자가 생성한 프로젝트·작업 메모 및 내보낸 타임시트의 권리와 관리 책임은 이용자에게 있습니다.",
      "You own all project logs, work notes, and exported timesheets.",
    ],
    storageEngine: [
      "프로젝트·시급·작업 시간은 기기 내 SQLite 데이터베이스에 저장됩니다. 기기 시계를 임의로 변경하거나 앱 데이터를 삭제하면 타이머·기록이 손실될 수 있으므로 중요한 타임시트는 주기적으로 백업하세요.",
      "Projects, rates, and time entries stay in on-device SQLite. Changing the device clock or clearing app storage may affect timers or erase records; back up important timesheets regularly.",
    ],
    domainSpecialTitle: ["청구 시간·금액 계산 고지 (결제·세무 대행 아님)", "Billable Time Notice (Not Payment or Tax Advice)"],
    domainSpecialClauses: [
      ["참고용 계산·비세무자문: TimeBill은 작업 시간과 청구액을 산출하는 로컬 도구이며 실제 대금 수납·세금 신고·법률 자문을 제공하지 않습니다.",
        "Reference calculation only: TimeBill calculates hours and billable estimates locally and does not process payments or provide tax, accounting, or legal advice."],
      ["올림 규칙·기기 시계 유의: 타이머는 기기 시계를 기준으로 경과 시간을 계산하며, 계약상 합의된 올림 규칙·환율·세금 적용 여부는 이용자와 고객 간 계약에 따릅니다.",
        "Clock and contract accuracy: Timer intervals depend on the device clock; agreed rounding increments, exchange rates, and taxes are governed solely by your client contract."],
    ],
  },
  wealthdeck: {
    slug: "wealthdeck",
    domain: "finance",
    version: "v1.0.0",
    revisions: REV_NEW,
    releaseStatus: [
      "출시 준비 중(버전 1.0.0)이며 App Store 및 Google Play 출시를 준비하고 있습니다. 기본 개발 빌드는 광고·결제가 꺼져 있습니다.",
      "Preparing for release (v1.0.0) on the App Store and Google Play; ads and purchases are off by default.",
    ],
    billingModel: "one_time_ad_free",
    productId: "wealthdeck_remove_ads",
    entitlement: "ad_free",
    npaOnly: true,
    bannerPlacement: [
      "스토어 버전에서 광고를 켜면 플랜(리밸런싱·FIRE) 화면 하단(reports-footer-banner)에만 비개인화 배너를 표시합니다.",
      "If ads are enabled in store builds, a non-personalized banner appears only at the bottom of the Plan (rebalancing and FIRE) screen (reports-footer-banner).",
    ],
    protectedScreens: [
      "자산 입력·순자산 대시보드 화면에는 광고가 없습니다.",
      "No ads appear on asset entry or the net worth dashboard.",
    ],
    purpose: [
      "이 약관은 WealthDeck에서 다중 통화 자산·부채를 수동으로 기록하고 순자산 추이, 자산 배분 리밸런싱 및 FIRE 목표 시점을 오프라인으로 시뮬레이션하는 조건을 정합니다.",
      "These Terms govern manually tracking multi-currency assets and debts, net worth snapshots, allocation rebalancing, and FIRE simulations offline in WealthDeck.",
    ],
    keyTerms: [
      "‘자산·FIRE 기록’이란 이용자가 직접 입력한 자산·부채 항목, 통화(KRW·USD·JPY·EUR), 사용자 환율, 기대 수익률, 목표 비중, 월별 스냅샷 및 FIRE 설정을 말합니다.",
      "“Asset & FIRE Records” means manually entered assets, liabilities, currencies (KRW/USD/JPY/EUR), user exchange rates, expected yields, target weights, snapshots, and FIRE assumptions.",
    ],
    liveFeatures: [
      "다중 통화 자산·부채 수동 기록, 순자산 월별 스냅샷, 목표 배분 리밸런싱 계산, FIRE 도달 시점 시뮬레이션, 금액 가림 모드, JSON·CSV 백업.",
      "Manual multi-currency asset/debt logging, monthly net worth snapshots, rebalancing calculations, FIRE projections, amount masking, and JSON/CSV backups.",
    ],
    plannedFeatures: [
      "App Store·Google Play 출시, 플랜 화면 하단 비개인화 배너 및 1회 평생 광고 제거(wealthdeck_remove_ads → ad_free).",
      "App Store / Google Play release with Plan footer non-personalized banner and one-time ad removal (wealthdeck_remove_ads → ad_free).",
    ],
    userDuties: [
      "이용자는 모든 자산 평가액, 환율, 세금, 수수료, 기대 수익률 가정의 적정성을 직접 검토해야 하며, 실제 투자·매매·은퇴 의사결정은 본인의 판단과 책임하에 수행해야 합니다.",
      "You are responsible for verifying asset valuations, exchange rates, taxes, fees, and return assumptions, and all investment or retirement decisions remain solely your responsibility.",
    ],
    prohibitedConduct: [
      "WealthDeck의 리밸런싱·FIRE 시뮬레이션을 제3자에 대한 투자 권유·자문 자료로 무단 배포하거나 공식 자산 증명서로 위조하는 행위를 금지합니다.",
      "Using WealthDeck simulations to solicit third-party investments or falsifying official asset statements is prohibited.",
    ],
    ugcRule: [
      "이용자가 입력한 자산·부채 기록과 내보낸 JSON·CSV 백업의 권리와 보안 관리 책임은 이용자에게 있습니다.",
      "You retain all rights and security responsibility for your asset entries and exported JSON/CSV backups.",
    ],
    storageEngine: [
      "모든 자산·부채·스냅샷·FIRE 설정은 기기 내 wealthdeck.db(SQLite)에 저장되며 은행·증권사 계정에 로그인하거나 연결하지 않습니다. 내보낸 JSON·CSV에는 민감한 자산 정보가 평문으로 담기므로 보관 위치를 주의하고, 앱 삭제 전 필요한 데이터를 백업하세요.",
      "All records are stored locally in wealthdeck.db (SQLite) with zero bank or brokerage logins. JSON/CSV backups contain plaintext financial details; store them privately and back up before uninstalling.",
    ],
    domainSpecialTitle: ["순자산·FIRE 시뮬레이션 고지 (비투자자문·비금융상품추천)", "Net Worth & FIRE Notice (No Investment Advice)"],
    domainSpecialClauses: [
      ["비투자자문·비금융상품추천: WealthDeck은 자본시장법상 투자자문·투자일임 서비스가 아니며, 특정 금융상품 매수·매도 추천이나 수익률 보장을 제공하지 않습니다.",
        "Not investment advice: WealthDeck is not a licensed investment advisor or fiduciary and makes no recommendations to buy or sell financial products and guarantees no returns."],
      ["시뮬레이션 가정 및 시장 변동성: 리밸런싱 안내와 FIRE 도달 시점은 이용자가 입력한 기대 수익률·물가·환율 가정에 따른 단순 참고 시뮬레이션이며, 실제 시장 변동성, 세금, 거래 수수료, 인플레이션에 따라 큰 차이가 발생할 수 있습니다.",
        "Illustrative assumptions: Rebalancing and FIRE timelines are hypothetical models based on your inputs; actual market performance, taxes, fees, and inflation may differ substantially."],
    ],
  },

  // ─── HEALTH / MEDICAL / SLEEP / BABY / PET (15) ───
  rosemoon: {
    slug: "rosemoon",
    domain: "health",
    version: "v1.1.0",
    revisions: upgradedRevisions("2026-12-22", "2026-12-22", "초기 Connect 이용약관 게시", "Initial Connect terms published"),
    releaseStatus: [
      "개발 중(버전 0.1.0)이며 App Store·Google Play 출시와 선택형 Connect 파트너 공유 기능을 준비하고 있습니다.",
      "In development (v0.1.0); preparing for App Store / Google Play release and optional Connect partner sharing.",
    ],
    billingModel: "connect_plus_ad_free",
    productId: "rosemoon_remove_ads",
    entitlement: "ad_free",
    npaOnly: true,
    bannerPlacement: [
      "스토어 버전에서 광고를 켜면 비개인화 광고만 제한적으로 표시하며, 건강 정보와 메모는 광고 타기팅에 사용하지 않습니다.",
      "If ads are enabled in store builds, only non-personalized ads may be shown in limited non-core slots, and health data is never used for ad targeting.",
    ],
    protectedScreens: [
      "앱 잠금, 알림, PIN, 백업, 삭제, 기록, 달력, 공유 화면에는 광고를 표시하지 않습니다.",
      "Ads never appear on lock, reminder, PIN, backup, deletion, logging, calendar, or sharing screens.",
    ],
    purpose: [
      "이 약관은 로즈문(Rosemoon)에서 생리 주기·증상·기초체온을 오프라인으로 기록하고 향후 Connect 파트너 요약 공유를 이용하는 조건을 정합니다.",
      "These Terms govern logging menstrual cycles, symptoms, and basal body temperature offline and using optional future Connect partner summary sharing in Rosemoon.",
    ],
    keyTerms: [
      "‘생리 주기 기록’이란 이용자가 입력한 생리 시작·종료일, 출혈량, 증상, 기초체온 및 메모를, ‘Connect 파트너 공유’란 출시 후 제공 예정인 종단간 암호화 요약 공유 구독을 말합니다.",
      "“Cycle Records” means period dates, flow, symptoms, basal body temperature, and notes; “Connect Partner Sharing” means the planned end-to-end encrypted summary-sharing subscription.",
    ],
    liveFeatures: [
      "생리 시작·종료일·증상·출혈량·기초체온·메모 로컬 기록, 주기 예상일 계산, 예정일 기기 알림, PIN·생체인증 앱 잠금, 로컬 백업 내보내기 및 파트너 공유 기기 내 미리보기.",
      "On-device logging of periods, symptoms, flow, temperature, and notes; cycle estimates; local reminders; PIN/biometric app lock; manual backup export; and on-device partner-sharing preview.",
    ],
    plannedFeatures: [
      "App Store·Google Play 출시, 1회 평생 광고 제거(ad_free), 종단간 암호화 기반 Connect 파트너 공유 구독(현재 미판매·서버 전송 없음).",
      "App Store / Google Play release, one-time lifetime ad removal (ad_free), and end-to-end encrypted Connect partner-sharing subscription (not yet sold; zero server transmission today).",
    ],
    userDuties: [
      "이용자는 예정일 계산이 입력값에 기반한 단순 통계 참고치임을 이해하고, 앱 잠금·백업 파일 관리 및 향후 파트너 공유 시 공유 범위와 대상을 직접 확인해야 합니다.",
      "You understand that predictions are simple estimates from your entries and are responsible for managing app lock, exported backups, and who receives any future shared summaries.",
    ],
    prohibitedConduct: [
      "로즈문을 피임·임신 진단 등 의료적 판단 수단으로 타인에게 권장하거나, 타인의 생리·건강 기록을 동의 없이 입력·공유하는 행위를 금지합니다.",
      "Relying on or promoting Rosemoon for contraception or medical diagnosis, or entering/sharing another person's health records without consent, is prohibited.",
    ],
    ugcRule: [
      "이용자가 기록한 생리·증상·메모의 모든 권리는 이용자에게 있으며 회사는 현재 이를 서버로 수집하지 않습니다.",
      "You retain all rights to your cycle logs and notes; SANDA does not currently collect them on any server.",
    ],
    storageEngine: [
      "모든 주기·증상·기초체온 기록은 기기 내 SQLite 데이터베이스에 저장됩니다. 파트너 공유는 현재 기기 내 미리보기 단계로 서버 전송이 없습니다. PIN/생체 잠금 및 내보낸 백업 파일은 이용자가 직접 관리하며, 앱 삭제 전 필요한 기록을 백업하세요.",
      "All cycle records stay in on-device SQLite; partner sharing is currently a local preview with zero server uploads. Manage your app lock and backups carefully before uninstalling.",
    ],
    domainSpecialTitle: ["비의료기기·피임 금지 고지 (건강 참고 기록)", "Non-Medical & Non-Contraception Notice"],
    domainSpecialClauses: [
      ["비의료기기·비진단·피임 사용 금지: 로즈문은 의료기기가 아니며 의학적 진단·치료·처방 또는 피임 수단으로 사용할 수 없습니다. 주기 예상일은 입력 기록에 따른 참고값이며 실제 배란·임신 가능성과 다를 수 있습니다.",
        "Not a medical device or contraception: Rosemoon is not a medical device and must NOT be used for contraception, fertility control, medical diagnosis, or treatment. Predictions are estimates only."],
      ["알림 및 전문 상담: 예정일 알림은 OS 절전·방해금지 설정에 따라 지연될 수 있으며, 생리 불순·통증·임신 등 건강 문제는 반드시 산부인과 등 의료 전문가와 상담해야 합니다.",
        "Reminders & medical care: Reminders depend on OS settings; always consult a qualified healthcare professional for medical or reproductive health concerns."],
    ],
  },
  somnilo: {
    slug: "somnilo",
    domain: "health",
    version: "v1.1.0",
    revisions: upgradedRevisions("2026-12-22", "2026-12-22", "초기 한국어 이용약관 게시", "Initial Korean terms published"),
    releaseStatus: [
      "스토어 출시 전 버전(1.0.0)이며 App Store 및 Google Play 출시를 준비 중입니다. 기본 개발 빌드는 광고·결제가 꺼져 있습니다.",
      "Pre-release build (v1.0.0) preparing for App Store and Google Play; ads and purchases are off by default.",
    ],
    billingModel: "one_time_ad_free",
    productId: "somnilo_remove_ads",
    entitlement: "ad_free",
    npaOnly: false,
    bannerPlacement: [
      "스토어 버전에서 광고를 켜면 사운드 목록과 설정 화면에만 광고를 표시합니다.",
      "If ads are enabled in store builds, ads appear only on the sound list and settings screens.",
    ],
    protectedScreens: [
      "재생 중·알람·다시 알림 화면에는 광고를 표시하지 않습니다.",
      "No ads appear during playback or on alarm and snooze screens.",
    ],
    purpose: [
      "이 약관은 Somnilo에서 기기 합성 수면 사운드 30종을 믹스 재생하고 시스템 기상 알람과 취침 알림을 이용하는 조건을 정합니다.",
      "These Terms govern mixing 30 on-device synthesized sleep sounds and scheduling system wake alarms and bedtime reminders in Somnilo.",
    ],
    keyTerms: [
      "‘수면 사운드 및 알람 기록’이란 이용자가 저장한 사운드 프리셋, 시스템 기상 알람, 최근 재생 이력(최대 30건) 및 안전 볼륨 설정을 말합니다.",
      "“Sleep Sound & Alarm Data” means saved sound presets, system wake alarms, recent playback logs (up to 30 entries), and safe-volume preferences.",
    ],
    liveFeatures: [
      "기기 합성 수면 사운드 30종 믹스·프리셋 저장, 페이드아웃 타이머, 시스템 독립 기상 알람 등록, 취침 알림, 안전 볼륨(70% 이하) 제한, 최근 재생 이력(최대 30건).",
      "30 on-device synthesized sounds with custom presets, fade-out timer, independent OS wake alarms, bedtime reminders, safe-volume cap (≤70%), and recent playback history (up to 30 entries).",
    ],
    plannedFeatures: [
      "App Store·Google Play 출시, 사운드 목록·설정 화면 한정 광고(AdMob/UMP) 및 1회 평생 광고 제거(ad_free).",
      "App Store / Google Play release with sound-list/settings ads (AdMob/UMP) and one-time lifetime ad removal (ad_free).",
    ],
    userDuties: [
      "이용자는 청력 보호를 위해 안전한 볼륨으로 청취하고 스피커를 머리에서 떨어뜨려 두어야 하며, 중요한 일정에는 기기 기본 시계 알람을 함께 설정하고 권한 상태를 직접 확인해야 합니다.",
      "You should listen at safe volume away from your head, verify alarm permissions on the Alarms screen, and set a backup system clock alarm for critical wake-up times.",
    ],
    prohibitedConduct: [
      "Somnilo의 수면 사운드를 불면증·수면장애의 의학적 치료 수단으로 오인·홍보하거나 앱의 오디오 합성·결제 기능을 무단 변조하는 행위를 금지합니다.",
      "Misrepresenting Somnilo as a clinical sleep treatment or tampering with its audio engine or purchase checks is prohibited.",
    ],
    ugcRule: [
      "이용자가 저장한 프리셋 이름과 알람 라벨은 기기 안에만 보관되며 회사 서버로 전송되지 않습니다.",
      "Custom preset names and alarm labels stay on your device and are never uploaded to SANDA.",
    ],
    storageEngine: [
      "프리셋, 알람, 최근 재생 이력(최대 30건)과 설정은 기기 내 SQLite 데이터베이스(Android 재부팅 복원용 앱 전용 저장소 포함)에 보관합니다. 설정의 ‘모든 데이터 지우기’ 또는 앱 삭제로 전체 삭제됩니다.",
      "Presets, alarms, recent history (up to 30 entries), and settings are stored in on-device SQLite (plus local Android reboot-restore storage). Use “Erase all data” in Settings or uninstall to remove everything.",
    ],
    domainSpecialTitle: ["비의료기기·기상 알람 한계 및 청력 안전 고지", "Non-Medical, Alarm Limitation & Hearing Safety Notice"],
    domainSpecialClauses: [
      ["비의료기기·수면 미측정: Somnilo는 수면의 질을 측정하거나 불면증·수면무호흡증 등 질환을 진단·치료·처방하지 않습니다. 수면 건강 문제는 의료 전문가와 상담해야 합니다.",
        "Not a medical device: Somnilo does not measure sleep stages or diagnose, treat, or cure sleep disorders. Consult a healthcare professional for sleep concerns."],
      ["알람·OS 절전 한계 및 청력 보호: 기기 전원, 권한 거부, 방해금지, 무음 모드, 제조사 절전 정책에 따라 알람이 지연되거나 울리지 않을 수 있으므로 기상을 보장하지 않습니다. 안전 볼륨 기능을 켜고 적정 음량으로 이용해 주세요.",
        "Alarm & OS limits: Wake-up is not guaranteed because device power, permissions, Do Not Disturb, silent mode, or manufacturer battery optimization may delay or block alarms. Use safe volume levels."],
    ],
  },
  fastwell: {
    slug: "fastwell",
    domain: "health",
    version: "v1.0.0",
    revisions: REV_NEW,
    releaseStatus: [
      "출시 준비 중(버전 1.0.0)이며 App Store 및 Google Play 출시를 준비하고 있습니다. 기본 개발 빌드는 광고·결제가 꺼져 있습니다.",
      "Preparing for release (v1.0.0) on the App Store and Google Play; ads and purchases are off by default.",
    ],
    billingModel: "one_time_ad_free",
    productId: "fastwell_remove_ads",
    entitlement: "ad_free",
    npaOnly: false,
    bannerPlacement: [
      "스토어 버전에서 광고를 켜면 기록 탭 요약 하단(summary-footer) 한 곳에만 배너를 표시합니다.",
      "If ads are enabled in store builds, ads appear only below the summary on the History tab (summary-footer).",
    ],
    protectedScreens: [
      "타이머 조작 화면과 음료 기록 창에는 광고를 표시하지 않습니다.",
      "No ads appear on timer controls or the drink-logging sheet.",
    ],
    purpose: [
      "이 약관은 FastWell에서 간헐적 단식 시간, 수분 섭취량, 전해질 체크 및 체중을 오프라인으로 기록·관리하는 조건을 정합니다.",
      "These Terms govern logging intermittent fasting timers, hydration intake, electrolyte checks, and weight offline in FastWell.",
    ],
    keyTerms: [
      "‘단식·수분 기록’이란 이용자가 기기에 저장하는 단식 프로토콜, 시작·종료 시각, 음료 용량·수분 환산량, 전해질 체크 및 체중 정보를 말합니다.",
      "“Fasting & Hydration Records” means fasting protocols, start/end times, beverage volumes/hydration factors, electrolyte checks, and body weight stored locally.",
    ],
    liveFeatures: [
      "단식 프로토콜 타이머 및 과거 시각 수정, 음료별 수분 환산량·단식 해제 여부 기록, 일일 전해질 체크, 대사 단계 일반 참고 안내, 목표 도달 기기 알림, JSON·CSV 내보내기.",
      "Fasting timer with editable history, beverage hydration-factor and fast-breaking logs, daily electrolyte checks, general metabolic-stage reference info, goal notifications, and JSON/CSV export.",
    ],
    plannedFeatures: [
      "App Store·Google Play 출시, 기록 탭 요약 하단 배너 및 1회 평생 광고 제거(ad_free).",
      "App Store / Google Play release with History summary-footer banner and one-time ad removal (ad_free).",
    ],
    userDuties: [
      "이용자는 본인의 건강 상태에 무리가 없는 범위에서 단식을 수행해야 하며, 지병·당뇨·섭식장애·임신·수유 중이거나 약물을 복용 중인 경우 단식 전 반드시 의사와 상담해야 합니다.",
      "You must fast safely within your health limits and consult a physician before fasting if you have a medical condition, diabetes, eating disorder history, take medication, or are pregnant or breastfeeding.",
    ],
    prohibitedConduct: [
      "FastWell의 대사 단계 안내를 의학적 진단이나 임상 처방으로 오용하거나 미성년자에게 무리한 단식을 유도하는 행위를 금지합니다.",
      "Using FastWell's general metabolic descriptions as clinical prescriptions or promoting unsafe fasting to minors is prohibited.",
    ],
    ugcRule: [
      "이용자가 입력한 단식·수분 메모 및 내보낸 JSON·CSV 파일의 권리는 이용자에게 있습니다.",
      "You retain all rights to your fasting/hydration notes and exported JSON/CSV files.",
    ],
    storageEngine: [
      "모든 단식·수분·전해질·체중 기록은 기기 내 SQLite 데이터베이스(fastwell.db)에 저장됩니다. Android 자동 백업에서 제외되며 iPhone은 기기 백업 설정에 따릅니다. 내보낸 파일은 사적 건강 정보가 포함되므로 안전하게 관리하세요.",
      "All records stay in on-device SQLite (fastwell.db), excluded from Android auto-backup. Keep exported JSON/CSV health files private and back up before uninstalling.",
    ],
    domainSpecialTitle: ["비의료기기·단식 안전 및 알림 한계 고지", "Non-Medical, Fasting Safety & Alert Notice"],
    domainSpecialClauses: [
      ["비의료기기·비의학자문: FastWell은 개인 건강 습관 기록 앱이며 의학적 진단·치료·처방 또는 영양 의학 자문을 제공하지 않습니다. 대사 단계 설명과 수분 환산 계수는 일반 참고 정보입니다.",
        "Not a medical device: FastWell is a personal log and provides no medical diagnosis, treatment, or dietary prescription. Metabolic stages and hydration factors are general reference estimates."],
      ["신체 이상 시 중단 및 알림 한계: 어지럼증·저혈당 등 이상 증상이 나타나면 즉시 단식을 중단하고 의료진의 도움을 받으세요. 단식 목표 알림은 OS 절전 설정에 따라 지연될 수 있습니다.",
        "Stop if unwell & alert limits: Stop fasting and seek medical care if you feel unwell. Goal notifications may be delayed by OS power-saving settings."],
    ],
  },
  dosedock: {
    slug: "dosedock",
    domain: "health",
    version: "v1.0.0",
    revisions: REV_NEW,
    releaseStatus: [
      "출시 준비 중(버전 1.0.0)이며 App Store 및 Google Play 출시를 준비하고 있습니다. 기본 개발 빌드는 광고·결제가 꺼져 있습니다.",
      "Preparing for release (v1.0.0) on the App Store and Google Play; ads and purchases are off by default.",
    ],
    billingModel: "one_time_ad_free",
    productId: "dosedock_remove_ads",
    entitlement: "ad_free",
    npaOnly: true,
    bannerPlacement: [
      "스토어 버전에서 광고를 켜면 설정 화면 요약 하단(settings-summary-npa-banner) 한 곳에만 비개인화 배너를 표시합니다.",
      "If ads are enabled in store builds, a single non-personalized banner appears only below the summary on Settings (settings-summary-npa-banner).",
    ],
    protectedScreens: [
      "오늘 복용·알림·약통·리포트 화면에는 광고를 표시하지 않습니다.",
      "No ads appear on Today, reminder, Medicine cabinet, or Report screens.",
    ],
    purpose: [
      "이 약관은 DoseDock에서 복용 중인 약과 영양제의 일정·재고를 관리하고 복용 여부 및 프라이버시 잠금화면 알림을 오프라인으로 이용하는 조건을 정합니다.",
      "These Terms govern managing medication and supplement schedules, stock counts, dose logs, and privacy-first local reminders in DoseDock.",
    ],
    keyTerms: [
      "‘복약 기록’이란 이용자가 직접 입력한 약·영양제 이름, 1회 용량·단위, 식전·식후 시점, 복용 시각, 재고 수량, 리필 기준일, 주의 메모 및 복용 완료·건너뜀 이력을 말합니다.",
      "“Medication Records” means user-entered medication/supplement names, doses, meal timing, schedules, stock counts, refill thresholds, caution notes, and taken/skipped logs.",
    ],
    liveFeatures: [
      "약·영양제 일정 및 재고·리필 관리, 약 이름 숨김 기본 잠금화면 복약 알림, 복용·미룸·건너뜀 이력, 진료용 인쇄 요약·CSV·JSON 내보내기.",
      "Medication/supplement schedule and stock tracking, private lock-screen reminders (hiding drug names by default), dose logging, and printable/CSV/JSON exports.",
    ],
    plannedFeatures: [
      "App Store·Google Play 출시, 설정 화면 요약 하단 비개인화 배너 및 1회 평생 광고 제거(dosedock_remove_ads → ad_free).",
      "App Store / Google Play release with Settings non-personalized banner and one-time ad removal (dosedock_remove_ads → ad_free).",
    ],
    userDuties: [
      "이용자는 처방전·복약지도서에 따라 용량·시각·상호작용을 정확히 입력해야 하며, 의사나 약사의 지시 없이 복용량을 임의로 변경하거나 중단해서는 안 됩니다.",
      "You must enter doses and schedules accurately from your prescription or label and never change or stop medications without consulting your doctor or pharmacist.",
    ],
    prohibitedConduct: [
      "DoseDock을 약물 상호작용 자동 검증기나 의료 처방 시스템으로 오용하거나 타인의 민감한 복약 기록을 무단 유출하는 행위를 금지합니다.",
      "Relying on DoseDock as a drug-interaction checker or clinical prescribing tool, or disclosing another person's medication records without consent, is prohibited.",
    ],
    ugcRule: [
      "이용자가 입력한 약품명, 메모 및 내보낸 진료용 요약 파일의 권리와 관리 책임은 이용자에게 있습니다.",
      "You retain all rights and responsibility for medication entries, notes, and exported caregiver/doctor summaries.",
    ],
    storageEngine: [
      "모든 복약 기록은 기기 내 SQLite 데이터베이스(dosedock.db)에 저장되며 민감 건강 정보로 취급되어 광고·결제 SDK로 전송되지 않습니다. 설정의 ‘전체 삭제’로 기록과 예약 알림을 모두 지울 수 있습니다.",
      "All records stay in on-device SQLite (dosedock.db) as sensitive health data and are never sent to ad/purchase SDKs. Use Delete all in Settings to erase logs and cancel reminders.",
    ],
    domainSpecialTitle: ["비의료기기·복약 알림 한계 및 의사·약사 우선 고지", "Non-Medical & Medication Reminder Safety Notice"],
    domainSpecialClauses: [
      ["비의료기기·비처방·상호작용 미검증: DoseDock은 단순 복용 기록 보조 도구이며 의학적 진단·처방·복약 지도 또는 약물 상호작용 검증을 제공하지 않습니다.",
        "Not a medical device or prescription tool: DoseDock is a logging aid and does not provide medical diagnosis, prescriptions, clinical dosing advice, or drug-interaction checks."],
      ["알림 누락·지연 위험: 기기 배터리 방전, 절전 모드, 권한 변경, OS 업데이트에 따라 복약 알림이 울리지 않거나 지연될 수 있습니다. 생명 유지 또는 필수 처방약은 반드시 별도의 알람·복약 수단을 병행해 주세요.",
        "Reminder reliability warning: Battery depletion, OS power optimization, permission changes, or updates may delay or prevent reminders. Do not rely solely on this app for critical or life-sustaining medications."],
    ],
  },
  cradlelog: {
    slug: "cradlelog",
    domain: "health",
    version: "v1.0.0",
    revisions: REV_NEW,
    releaseStatus: [
      "출시 준비 중(버전 1.0.0)이며 App Store 및 Google Play 출시를 준비하고 있습니다. 기본 개발 빌드는 광고·결제가 꺼져 있습니다.",
      "Preparing for release (v1.0.0) on the App Store and Google Play; ads and purchases are off by default.",
    ],
    billingModel: "one_time_ad_free",
    productId: "cradlelog_remove_ads",
    entitlement: "ad_free",
    npaOnly: true,
    bannerPlacement: [
      "스토어 버전에서 광고를 켜면 설정 화면 하단(settings-summary-npa-banner)에만 비개인화 배너를 표시합니다.",
      "If ads are enabled in store builds, a non-personalized banner appears only at the bottom of Settings (settings-summary-npa-banner).",
    ],
    protectedScreens: [
      "수유·수면·기저귀 기록 화면에는 광고가 없습니다.",
      "No ads appear on feeding, sleep, or diaper screens.",
    ],
    purpose: [
      "이 약관은 보호자가 CradleLog에서 영유아의 수유·유축·수면·기저귀 교체 기록과 월령별 깨시(Wake Window) 참고 범위를 오프라인으로 관리하는 조건을 정합니다.",
      "These Terms govern caregivers logging infant feeding, pumping, sleep, diapers, and age-based wake window estimates offline in CradleLog.",
    ],
    keyTerms: [
      "‘영유아 돌봄 기록’이란 보호자가 직접 입력한 아기 프로필(생년월일 등), 수유·유축 시간과 양, 수면 시간, 기저귀 기록 및 메모를 말합니다.",
      "“Infant Care Records” means caregiver-entered baby profiles (birth date, etc.), feeding/pumping times and amounts, sleep logs, diaper changes, and notes.",
    ],
    liveFeatures: [
      "다자녀 아기 프로필, 수유·유축·수면 타이머 및 기저귀 타임라인, 월령별 깨시 참고 범위, JSON 백업 내보내기·복원.",
      "Multiple baby profiles, feeding/pumping/sleep timers, diaper timeline, age-based wake window estimates, and JSON backup export/restore.",
    ],
    plannedFeatures: [
      "App Store·Google Play 출시, 설정 화면 하단 비개인화 배너 및 1회 평생 광고 제거(cradlelog_remove_ads → ad_free).",
      "App Store / Google Play release with Settings non-personalized banner and one-time ad removal (cradlelog_remove_ads → ad_free).",
    ],
    userDuties: [
      "CradleLog는 성인 보호자를 위한 앱입니다. 보호자는 단위(mL·oz)·타이머 종료 시각을 정확히 확인하고, 영유아 건강 기록이 포함된 JSON 백업 파일이 외부에 유출되지 않도록 보관해야 합니다.",
      "CradleLog is designed for adult caregivers. Caregivers must verify units (mL/oz) and timer timestamps and safeguard exported JSON backups containing infant records.",
    ],
    prohibitedConduct: [
      "CradleLog의 깨시·수유 통계를 소아과적 진단 기준이나 수면 안전 보장으로 오용하거나 타인의 영유아 기록을 무단 공유하는 행위를 금지합니다.",
      "Using wake windows or feeding logs as pediatric medical diagnoses or sharing another family's infant records without consent is prohibited.",
    ],
    ugcRule: [
      "보호자가 입력한 아기 프로필·돌봄 메모 및 내보낸 JSON 백업의 권리와 관리 책임은 보호자에게 있습니다.",
      "Caregivers retain all rights and responsibility for baby profiles, care notes, and exported JSON backups.",
    ],
    storageEngine: [
      "영유아 민감정보는 기기 내 SQLite 데이터베이스에만 저장되며 회사 서버나 광고·결제 SDK로 전송되지 않습니다. JSON 백업에는 등록된 모든 아기의 기록이 포함되므로 저장 위치를 신중히 선택하세요.",
      "Sensitive infant records stay in on-device SQLite and are never sent to SANDA servers or ad/purchase SDKs. Exported JSON backups include all baby profiles; store them privately.",
    ],
    domainSpecialTitle: ["보호자 전용·비의료기기 및 영유아 건강 고지", "Caregiver-Only & Non-Medical Infant Health Notice"],
    domainSpecialClauses: [
      ["비소아과진단·비의료기기: CradleLog의 깨시(Wake Window) 범위와 수유·수면 요약은 일반 참고값이며 의학적 진단·치료·영양 처방 또는 영아 안전 모니터링을 제공하지 않습니다.",
        "Not pediatric medical advice: Wake windows and feeding/sleep summaries are general reference estimates, not medical diagnosis, treatment, nutritional prescriptions, or safety monitoring."],
      ["영유아 이상 증상 시 전문 진료: 수유량 급감, 탈수, 발열, 호흡 이상 등 영유아의 건강 우려가 있는 경우 즉시 소아청소년과 전문의나 응급 의료기관의 진료를 받아야 합니다.",
        "Seek pediatric care: Always consult a pediatrician or emergency services promptly if you have any concern about your infant's feeding, hydration, fever, or health."],
    ],
  },
  pacebreath: {
    slug: "pacebreath",
    domain: "health",
    version: "v1.0.0",
    revisions: REV_NEW,
    releaseStatus: [
      "출시 준비 중(버전 1.0.0)이며 App Store 및 Google Play 출시를 준비하고 있습니다. 기본 개발 빌드는 광고·결제가 꺼져 있습니다.",
      "Preparing for release (v1.0.0) on the App Store and Google Play; ads and purchases are off by default.",
    ],
    billingModel: "one_time_ad_free",
    productId: "pacebreath_remove_ads",
    entitlement: "ad_free",
    npaOnly: true,
    bannerPlacement: [
      "스토어 버전에서 광고를 켜면 기록 화면 하단(journal-footer-banner)에만 비개인화 배너를 표시합니다.",
      "If ads are enabled in store builds, a non-personalized banner appears only at the bottom of Journal (journal-footer-banner).",
    ],
    protectedScreens: [
      "호흡 세션 화면에는 광고가 없습니다.",
      "No ads appear on the breathing session screen.",
    ],
    purpose: [
      "이 약관은 PaceBreath에서 맞춤형 호흡 페이서(차임·진동 안내)와 완료 세션·평온도 기록을 오프라인으로 이용하는 조건을 정합니다.",
      "These Terms govern using customizable breathing pacers (chime and haptic cues) and logging sessions and calmness ratings offline in PaceBreath.",
    ],
    keyTerms: [
      "‘호흡 세션 기록’이란 이용자가 설정한 들숨·멈춤·날숨 패턴, 소리·진동 설정, 완료 세션 이력 및 선택 입력한 평온도 점수를 말합니다.",
      "“Breathing Session Records” means custom inhale/hold/exhale patterns, chime/haptic preferences, completed sessions, and optional calmness ratings.",
    ],
    liveFeatures: [
      "호흡 단계·시간 커스텀 페이서, 기기 자체 차임·햅틱 안내(음성 미녹음), 완료 세션 일지 및 평온도 기록, 백업 내보내기.",
      "Custom phase breathing pacer, local chime and haptic guidance (no audio recording), session journal with calmness scores, and manual backup export.",
    ],
    plannedFeatures: [
      "App Store·Google Play 출시, 기록 화면 하단 비개인화 배너 및 1회 평생 광고 제거(pacebreath_remove_ads → ad_free).",
      "App Store / Google Play release with Journal footer non-personalized banner and one-time ad removal (pacebreath_remove_ads → ad_free).",
    ],
    userDuties: [
      "이용자는 운전·기계 조작·수영 등 집중이 필요한 상황에서는 호흡 페이서를 사용하지 말아야 하며, 어지럼증이나 호흡 곤란이 느껴지면 즉시 세션을 중단해야 합니다.",
      "Do not use breathing sessions while driving, operating machinery, or swimming, and stop immediately if you feel dizzy, lightheaded, or short of breath.",
    ],
    prohibitedConduct: [
      "PaceBreath를 공황장애·천식·심폐질환 등 의학적 치료 도구로 홍보하거나 무리한 숨참기 패턴을 타인에게 강요하는 행위를 금지합니다.",
      "Representing PaceBreath as clinical therapy for panic, asthma, or cardiopulmonary conditions, or encouraging unsafe breath-holding, is prohibited.",
    ],
    ugcRule: [
      "이용자가 생성한 호흡 패턴과 평온도 기록의 권리는 이용자에게 있으며 외부로 전송되지 않습니다.",
      "You own your custom breathing patterns and session logs; nothing is uploaded to SANDA.",
    ],
    storageEngine: [
      "모든 호흡 패턴·세션·평온도 기록은 기기 내 SQLite 데이터베이스에만 저장됩니다. 앱은 실제 호흡 소리를 녹음하지 않으며, 앱 저장공간 삭제 시 모든 로컬 기록이 지워집니다.",
      "All patterns, sessions, and ratings stay in on-device SQLite. PaceBreath never records your breathing audio; clearing app storage erases all local records.",
    ],
    domainSpecialTitle: ["일반 이완용 도구 고지 (비의료·안전 주의)", "General Relaxation Notice (Non-Medical & Safety)"],
    domainSpecialClauses: [
      ["비의료기기·비치료: PaceBreath는 일반 이완과 명상 보조를 위한 도구이며, 의학적·심리적 진단, 호흡기·심혈관 질환 치료 또는 응급 처치를 제공하지 않습니다.",
        "Not a medical or therapeutic device: PaceBreath is for general relaxation only and does not diagnose or treat respiratory, cardiovascular, or psychological conditions."],
      ["신체 안전 유의: 호흡기·심장 질환이나 임신 중이거나 호흡 훈련 중 불편감이 생기면 즉시 중단하고 의료 전문가와 상담하세요.",
        "Physical safety: Stop immediately and consult a healthcare provider if you have respiratory/cardiac conditions, are pregnant, or feel discomfort during breathing exercises."],
    ],
  },
  macrodock: {
    slug: "macrodock",
    domain: "health",
    version: "v1.0.0",
    revisions: REV_NEW,
    releaseStatus: [
      "출시 준비 중(버전 1.0.0)이며 App Store 및 Google Play 출시를 준비하고 있습니다. 기본 개발 빌드는 광고·결제가 꺼져 있습니다.",
      "Preparing for release (v1.0.0) on the App Store and Google Play; ads and purchases are off by default.",
    ],
    billingModel: "one_time_ad_free",
    productId: "macrodock_remove_ads",
    entitlement: "ad_free",
    npaOnly: true,
    bannerPlacement: [
      "스토어 버전에서 광고를 켜면 추세 화면 하단(trends-footer-banner)에만 비개인화 배너를 표시합니다.",
      "If ads are enabled in store builds, a non-personalized banner appears only at the bottom of Trends (trends-footer-banner).",
    ],
    purpose: [
      "이 약관은 MacroDock에서 식단 칼로리·탄수화물·단백질·지방(탄단지) 섭취량, TDEE 추정 및 7일 지수이동평균(EMA) 체중 추세를 오프라인으로 기록하는 조건을 정합니다.",
      "These Terms govern logging calories, macronutrients, TDEE estimates, and 7-day EMA weight trends offline in MacroDock.",
    ],
    keyTerms: [
      "‘식단·영양 기록’이란 이용자가 입력한 신체 치수, 활동량, 영양 목표, 식사·사용자 추가 식품, 식단 템플릿 및 체중 추이 기록을 말합니다.",
      "“Nutrition Records” means body measurements, activity level, macro targets, logged meals, custom foods, templates, and weight trend entries.",
    ],
    liveFeatures: [
      "내장 식품 오프라인 검색 및 사용자 식품 등록, 칼로리·탄단지 집계, TDEE 추정 및 7일 EMA 체중 추세, JSON·CSV 내보내기.",
      "Offline built-in food lookup and custom foods, calorie/macro totals, TDEE estimates, 7-day EMA weight trend, and JSON/CSV backup export.",
    ],
    plannedFeatures: [
      "App Store·Google Play 출시, 추세 화면 하단 비개인화 배너 및 1회 평생 광고 제거(macrodock_remove_ads → ad_free).",
      "App Store / Google Play release with Trends footer non-personalized banner and one-time ad removal (macrodock_remove_ads → ad_free).",
    ],
    userDuties: [
      "이용자는 실제 식품 포장지의 영양성분표와 단위(kg·lb·g)를 확인하여 입력해야 하며, 알레르기·질환 식이요법·체중 감량 목표는 전문가와 상의해 설정해야 합니다.",
      "You must verify nutrition labels, allergens, and units (kg/lb/g) yourself, and consult a healthcare or nutrition professional for medical diets or weight-loss plans.",
    ],
    prohibitedConduct: [
      "MacroDock의 TDEE·칼로리 계산값을 임상 영양 처방으로 오용하거나 극단적 식이 제한·섭식장애를 조장하는 행위를 금지합니다.",
      "Using MacroDock TDEE estimates as clinical nutrition prescriptions or promoting extreme restriction is prohibited.",
    ],
    ugcRule: [
      "이용자가 직접 등록한 식품 정보, 식단 템플릿 및 체중 기록의 권리는 이용자에게 있습니다.",
      "You own all custom foods, meal templates, and weight logs you create.",
    ],
    storageEngine: [
      "신체 정보·식단·체중 데이터는 기기 내 SQLite 데이터베이스에만 보관됩니다. 내보낸 백업 파일에는 건강 정보가 포함되므로 보관 위치를 주의하고 앱 삭제 전 직접 백업하세요.",
      "Body, meal, and weight data stays in on-device SQLite. Keep exported health backups private and back up before clearing app storage.",
    ],
    domainSpecialTitle: ["영양·체중 추세 참고 고지 (비의료·비임상영양처방)", "Nutrition & Weight Notice (Not Medical/Clinical Advice)"],
    domainSpecialClauses: [
      ["비의료기기·비임상영양자문: MacroDock의 내장 식품 수치, TDEE 추정 및 7일 EMA 체중 추세는 일반 참고용 추정치이며 의학적 진단·치료 또는 임상 영양 처방을 제공하지 않습니다.",
        "Not medical or clinical dietetics: Built-in food data, TDEE estimates, and 7-day EMA trends are general wellness estimates, not medical diagnosis, treatment, or clinical nutrition prescriptions."],
      ["영양성분·알레르기 오차: 제조사·조리법에 따라 실제 열량과 영양 성분은 내장 참고 데이터와 다를 수 있으므로 식품 알레르기나 질환 관리 시 실제 제품 표시를 우선 확인해야 합니다.",
        "Food-data variance: Actual nutrition and allergens vary by manufacturer and preparation; always check actual product labels."],
    ],
  },
  ironset: {
    slug: "ironset",
    domain: "health",
    version: "v1.0.0",
    revisions: REV_NEW,
    releaseStatus: [
      "출시 준비 중(버전 1.0.0)이며 App Store 및 Google Play 출시를 준비하고 있습니다. 기본 개발 빌드는 광고·결제가 꺼져 있습니다.",
      "Preparing for release (v1.0.0) on the App Store and Google Play; ads and purchases are off by default.",
    ],
    billingModel: "one_time_ad_free",
    productId: "ironset_remove_ads",
    entitlement: "ad_free",
    npaOnly: true,
    bannerPlacement: [
      "스토어 버전에서 광고를 켜면 기록 화면 하단(history-footer-banner)에만 비개인화 배너를 표시합니다.",
      "If ads are enabled in store builds, a non-personalized banner appears only at the bottom of History (history-footer-banner).",
    ],
    protectedScreens: [
      "운동 세션 화면에는 광고가 없습니다.",
      "No ads appear on the workout screen.",
    ],
    purpose: [
      "이 약관은 IronSet에서 웨이트 트레이닝 루틴, 세트별 중량·반복 수, 추정 1RM 및 바벨 원판 조합을 오프라인으로 기록·계산하는 조건을 정합니다.",
      "These Terms govern logging strength-training routines, set weights and reps, estimated 1RM, and barbell plate loading offline in IronSet.",
    ],
    keyTerms: [
      "‘근력 운동 기록’이란 이용자가 저장한 운동 종목, 루틴, 세트 중량·반복 수, 휴식 타이머, 개인 기록(PR) 및 바벨·원판 설정을 말합니다.",
      "“Strength Records” means custom exercises, routines, set weights/reps, rest timers, personal records, and bar/plate configurations stored locally.",
    ],
    liveFeatures: [
      "웨이트 루틴·세트 기록, 휴식 타이머, 반복 수 기반 추정 1RM 산출, 바벨 원판 조합 계산, 개인 기록(PR) 추적 및 백업 내보내기.",
      "Strength routine and set logging, rest timer, rep-based 1RM estimation, barbell plate calculator, PR tracking, and manual backup export.",
    ],
    plannedFeatures: [
      "App Store·Google Play 출시, 기록 화면 하단 비개인화 배너 및 1회 평생 광고 제거(ironset_remove_ads → ad_free).",
      "App Store / Google Play release with History footer non-personalized banner and one-time ad removal (ironset_remove_ads → ad_free).",
    ],
    userDuties: [
      "이용자는 바벨 실제 무게, 원판 고정(칼라), kg·lb 단위 설정 및 본인의 신체 컨디션을 운동 전 직접 확인하고 안전한 자세와 보조 환경에서 훈련해야 합니다.",
      "You must physically verify bar weight, plate collars, kg/lb units, and your physical readiness before lifting, using proper form and safety spotters.",
    ],
    prohibitedConduct: [
      "IronSet의 추정 1RM 수치를 의학적·전문 코칭 처방으로 간주하여 무리한 중량 시도를 타인에게 강요하는 행위를 금지합니다.",
      "Treating estimated 1RM formulas as certified coaching prescriptions or encouraging unsafe maximal lifting is prohibited.",
    ],
    ugcRule: [
      "이용자가 생성한 사용자 종목, 루틴, 운동 메모의 권리는 이용자에게 귀속됩니다.",
      "You own all custom exercises, routines, and workout notes you create.",
    ],
    storageEngine: [
      "운동 종목·루틴·세트 이력·PR은 기기 내 SQLite 데이터베이스에만 저장됩니다. 앱 저장공간을 지우면 모든 로컬 기록이 삭제되므로 사전에 백업해 주세요.",
      "Exercises, routines, set history, and PRs stay in on-device SQLite. Back up before clearing app storage or uninstalling.",
    ],
    domainSpecialTitle: ["운동 안전 및 추정 1RM 고지 (비의료·부상 예방)", "Workout Safety & 1RM Estimate Notice"],
    domainSpecialClauses: [
      ["비의료·비전문트레이닝: IronSet은 운동 기록 및 수학적 계산 도구이며, 의학적 진단·재활 치료·전문 퍼스널 트레이닝을 제공하지 않습니다.",
        "Not medical or coaching advice: IronSet is a workout log and calculator and does not provide medical, rehabilitation, or certified coaching advice."],
      ["추정 1RM 및 원판 조합 확인: 추정 1RM은 반복 수 공식에 의한 근사치이며 실제 들 수 있는 최대 중량을 보장하지 않습니다. 기구 안전 확인 및 운동 중 부상 예방 책임은 이용자에게 있습니다.",
        "Verify loads & prevent injury: Estimated 1RM is a mathematical approximation, not a guaranteed safe max. Always verify physical equipment and lift safely within your limits."],
    ],
  },
  cufflog: {
    slug: "cufflog",
    domain: "health",
    version: "v1.0.0",
    revisions: REV_NEW,
    releaseStatus: [
      "출시 준비 중(버전 1.0.0)이며 App Store 및 Google Play 출시를 준비하고 있습니다. 기본 개발 빌드는 광고·결제가 꺼져 있습니다.",
      "Preparing for release (v1.0.0) on the App Store and Google Play; ads and purchases are off by default.",
    ],
    billingModel: "one_time_ad_free",
    productId: "cufflog_remove_ads",
    entitlement: "ad_free",
    npaOnly: true,
    bannerPlacement: [
      "스토어 버전에서 광고를 켜면 설정 화면 하단(settings-only-npa-banner)에만 비개인화 배너를 표시합니다.",
      "If ads are enabled in store builds, a non-personalized banner appears only at the bottom of Settings (settings-only-npa-banner).",
    ],
    protectedScreens: [
      "기록·추세·리포트 화면에는 광고가 없습니다.",
      "No ads appear on entry, trend, or report screens.",
    ],
    purpose: [
      "이 약관은 CuffLog에서 가정용 혈압계로 측정한 수축기·이완기 혈압과 맥박을 수동 입력해 추세 및 진료용 요약을 오프라인으로 정리하는 조건을 정합니다.",
      "These Terms govern manually recording systolic/diastolic blood pressure and pulse from a home blood pressure monitor to view trends and printable visit reports offline in CuffLog.",
    ],
    keyTerms: [
      "‘혈압 수동 기록’이란 이용자가 검증된 가정용 혈압계로 측정 후 직접 입력한 혈압·맥박 수치, 측정 시각, 팔·자세 조건, 메모 및 산출된 평균동맥압(MAP) 참고치를 말합니다.",
      "“Manual BP Records” means blood pressure and pulse values measured on a home cuff and entered manually, with time, arm, posture, notes, and estimated MAP.",
    ],
    liveFeatures: [
      "혈압·맥박 수동 입력, 평균동맥압(MAP)·기간별 추세 계산, 진료용 HTML·CSV·JSON 리포트 내보내기, 오프라인 로컬 보관.",
      "Manual BP and pulse logging, local MAP and trend calculations, HTML/CSV/JSON doctor-visit report export, and offline storage.",
    ],
    plannedFeatures: [
      "App Store·Google Play 출시, 설정 화면 하단 비개인화 배너 및 1회 평생 광고 제거(cufflog_remove_ads → ad_free).",
      "App Store / Google Play release with Settings non-personalized banner and one-time ad removal (cufflog_remove_ads → ad_free).",
    ],
    userDuties: [
      "이용자는 별도의 공인된 가정용 혈압계로 정확히 측정한 수치만 수동 입력해야 하며, 진료용 리포트를 공유할 때 민감한 건강 정보 유출에 유의해야 합니다.",
      "You must measure blood pressure using a proper home blood pressure monitor before manual entry and safeguard exported medical-visit reports.",
    ],
    prohibitedConduct: [
      "CuffLog가 스마트폰 카메라·센서로 혈압을 측정한다고 오인하게 하거나, 앱의 구간 분류·MAP 계산만으로 혈압약 복용을 임의 중단·조정하는 행위를 금지합니다.",
      "Claiming CuffLog measures blood pressure via phone sensors or altering prescribed blood-pressure medication based solely on app summaries is prohibited.",
    ],
    ugcRule: [
      "이용자가 입력한 혈압 기록, 메모 및 내보낸 진료용 리포트의 권리와 관리 책임은 이용자에게 있습니다.",
      "You own all blood pressure entries, notes, and exported visit reports.",
    ],
    storageEngine: [
      "혈압·맥박 기록은 기기 내 SQLite 데이터베이스에만 저장되며 광고·결제 SDK로 전송되지 않습니다. 내보낸 HTML·CSV·JSON 사본은 저장 위치에서 직접 삭제·관리해야 합니다.",
      "BP and pulse logs stay in on-device SQLite and are never sent to ad/purchase SDKs. Manage or delete exported HTML/CSV/JSON copies separately.",
    ],
    domainSpecialTitle: ["비의료기기·스마트폰 혈압 측정 불가 고지", "Non-Medical Device & No Phone-Sensor BP Measurement Notice"],
    domainSpecialClauses: [
      ["스마트폰 센서 측정 불가: CuffLog는 스마트폰 센서·카메라로 혈압을 측정하지 않으며, 반드시 별도의 가정용 혈압계로 측정한 값을 수동으로 입력하는 기록 앱입니다.",
        "Cannot measure blood pressure: CuffLog does NOT measure blood pressure using phone sensors or cameras; it only logs values you manually enter from a home blood pressure monitor."],
      ["비의료기기·응급 대처 금지: CuffLog는 의료기기가 아니며 고혈압·저혈압·심혈관 질환의 진단·치료·처방을 제공하지 않습니다. 비정상적으로 높거나 낮은 수치, 흉통·호흡곤란 등 응급 증상이 나타나면 즉시 의료기관이나 응급구조(119 등)에 연락하세요.",
        "Not a medical device: CuffLog provides no diagnosis, treatment, or prescriptions. If you experience extreme readings, chest pain, or shortness of breath, seek immediate emergency medical care."],
    ],
  },
  hydrocup: {
    slug: "hydrocup",
    domain: "health",
    version: "v1.0.0",
    revisions: REV_NEW,
    releaseStatus: [
      "출시 준비 중(버전 1.0.0)이며 App Store 및 Google Play 출시를 준비하고 있습니다. 기본 개발 빌드는 광고·결제가 꺼져 있습니다.",
      "Preparing for release (v1.0.0) on the App Store and Google Play; ads and purchases are off by default.",
    ],
    billingModel: "one_time_ad_free",
    productId: "hydrocup_remove_ads",
    entitlement: "ad_free",
    npaOnly: true,
    bannerPlacement: [
      "스토어 버전에서 광고를 켜면 인사이트 화면 하단(insights-footer-banner)에만 비개인화 배너를 표시합니다.",
      "If ads are enabled in store builds, a non-personalized banner appears only at the bottom of Insights (insights-footer-banner).",
    ],
    protectedScreens: [
      "음료 기록 화면에는 광고가 없습니다.",
      "No ads appear on the drink logging screen.",
    ],
    purpose: [
      "이 약관은 HydroCup에서 일일 수분·전해질 섭취량, 커스텀 컵 용량 및 카페인 반감기(5.7시간 참고 곡선) 추정을 오프라인으로 기록하는 조건을 정합니다.",
      "These Terms govern logging daily hydration, electrolyte intake, custom cups, and 5.7-hour caffeine half-life estimates offline in HydroCup.",
    ],
    keyTerms: [
      "‘수분·카페인 기록’이란 이용자가 입력한 음료 종류·용량, 커스텀 컵 설정, 목표 수분량, 카페인 섭취량·시각 및 취침 시각 설정을 말합니다.",
      "“Hydration & Caffeine Records” means logged beverages, volumes, custom cups, hydration goals, caffeine mg/timestamps, and bedtime settings.",
    ],
    liveFeatures: [
      "음료별 수분 환산 기록 및 커스텀 컵(mL·oz), 5.7시간 반감기 기준 취침 시점 카페인 잔량 추정, 기기 로컬 수분 리마인더, CSV·JSON 내보내기.",
      "Beverage hydration-factor logging, custom cups (mL/oz), 5.7-hour caffeine half-life bedtime estimates, local reminders, and CSV/JSON export.",
    ],
    plannedFeatures: [
      "App Store·Google Play 출시, 인사이트 화면 하단 비개인화 배너 및 1회 평생 광고 제거(hydrocup_remove_ads → ad_free).",
      "App Store / Google Play release with Insights footer non-personalized banner and one-time ad removal (hydrocup_remove_ads → ad_free).",
    ],
    userDuties: [
      "이용자는 신장·심장 질환이나 임신·카페인 민감도 등 개인 건강 조건에 맞는 수분·카페인 섭취 한도를 의료진과 확인해야 합니다.",
      "You must verify safe fluid and caffeine limits with a healthcare professional, especially if you have kidney/heart conditions, caffeine sensitivity, or are pregnant.",
    ],
    prohibitedConduct: [
      "HydroCup의 카페인 잔량 곡선이나 수분 계수를 의학적 안전 기준으로 오용하는 행위를 금지합니다.",
      "Treating HydroCup's caffeine decay curve or hydration multipliers as clinical safety thresholds is prohibited.",
    ],
    ugcRule: [
      "이용자가 생성한 커스텀 컵 설정과 섭취 기록의 권리는 이용자에게 귀속됩니다.",
      "You retain all rights to your custom cups and intake logs.",
    ],
    storageEngine: [
      "음료·컵·카페인 기록은 기기 내 SQLite 데이터베이스에만 저장됩니다. 앱 저장공간 삭제 시 모든 기록이 지워지므로 사전에 CSV·JSON으로 백업하세요.",
      "Drink, cup, and caffeine logs stay in on-device SQLite. Back up via CSV/JSON before clearing app storage.",
    ],
    domainSpecialTitle: ["웰니스 추정치 고지 (비의료·카페인 개인차)", "Wellness Estimate Notice (Non-Medical & Individual Variance)"],
    domainSpecialClauses: [
      ["일반 웰니스 참고값·비의료기기: HydroCup의 수분 환산 계수와 5.7시간 카페인 반감기 곡선은 일반 웰니스 추정치이며 의학적 진단·치료·처방을 제공하지 않습니다.",
        "General wellness estimates only: Hydration factors and the 5.7-hour caffeine half-life curve are general wellness estimates, not medical advice, diagnosis, or treatment."],
      ["개인차 및 알림 한계: 실제 카페인 대사 속도와 적정 수분량은 체질·복용 약물·임신 여부에 따라 크게 다르며, 리마인더 알림은 OS 절전 설정에 따라 지연될 수 있습니다.",
        "Individual variance & reminders: Actual caffeine metabolism and safe hydration vary widely by individual and medication; reminders depend on OS settings."],
    ],
  },
  achemap: {
    slug: "achemap",
    domain: "health",
    version: "v1.0.0",
    revisions: REV_NEW,
    releaseStatus: [
      "출시 준비 중(버전 1.0.0)이며 App Store 및 Google Play 출시를 준비하고 있습니다. 기본 개발 빌드는 광고·결제가 꺼져 있습니다.",
      "Preparing for release (v1.0.0) on the App Store and Google Play; ads and purchases are off by default.",
    ],
    billingModel: "one_time_ad_free",
    productId: "achemap_remove_ads",
    entitlement: "ad_free",
    npaOnly: true,
    bannerPlacement: [
      "스토어 버전에서 광고를 켜면 설정 화면 하단(settings-only-npa-banner)에만 비개인화 배너를 표시합니다.",
      "If ads are enabled in store builds, a non-personalized banner appears only at the bottom of Settings (settings-only-npa-banner).",
    ],
    protectedScreens: [
      "발작 기록·통증 맵·리포트 화면에는 광고가 없습니다.",
      "No ads appear on attack logging, pain map, or report screens.",
    ],
    purpose: [
      "이 약관은 AcheMap에서 편두통·두통 발작 시각, 머리 6구역 통증 위치, 강도, 전조, 트리거 및 급성기 진통제 복용일을 오프라인으로 기록하고 진료용 요약을 정리하는 조건을 정합니다.",
      "These Terms govern logging headache/migraine attacks, 6-zone pain locations, intensity, aura, triggers, acute medication days, and neurologist-visit reports offline in AcheMap.",
    ],
    keyTerms: [
      "‘두통 일지 기록’이란 이용자가 직접 입력한 발작 시작·종료 시각, 머리 6구역 통증 맵, 0~10 강도, 전조·트리거·완화 방법 및 급성기 진통제 복용일 이력을 말합니다.",
      "“Headache Journal Records” means attack times, 6-zone head pain maps, 0–10 intensity, aura, triggers, relief methods, and acute medication-day logs.",
    ],
    liveFeatures: [
      "머리 6구역 통증 맵 및 발작 기록, 트리거 동반율·월간 두통일·진통제 복용일 집계, 신경과 진료용 HTML·CSV·JSON 리포트 내보내기.",
      "6-zone head pain map and attack logging, trigger co-occurrence and monthly headache/medication-day counts, and HTML/CSV/JSON report exports.",
    ],
    plannedFeatures: [
      "App Store·Google Play 출시, 설정 화면 하단 비개인화 배너 및 1회 평생 광고 제거(achemap_remove_ads → ad_free).",
      "App Store / Google Play release with Settings non-personalized banner and one-time ad removal (achemap_remove_ads → ad_free).",
    ],
    userDuties: [
      "이용자는 진통제 복용량·빈도와 두통 증상의 의학적 판단을 반드시 의사·약사와 상의해야 하며, 내보낸 진료용 리포트에 담긴 건강 정보를 안전하게 보관해야 합니다.",
      "You must consult a doctor or pharmacist regarding acute medication frequency and headache symptoms, and keep exported medical reports private.",
    ],
    prohibitedConduct: [
      "AcheMap의 트리거 통계나 진통제 복용일 안내를 의학적 진단이나 자가 처방 근거로 오용하는 행위를 금지합니다.",
      "Using AcheMap trigger rates or medication-day notices as self-diagnosis or self-prescription is prohibited.",
    ],
    ugcRule: [
      "이용자가 입력한 증상 기록과 내보낸 리포트의 권리는 이용자에게 귀속됩니다.",
      "You retain all rights to your symptom logs and exported reports.",
    ],
    storageEngine: [
      "모든 발작·통증·복용일 기록은 기기 내 SQLite 데이터베이스에만 저장되며 광고·결제 SDK로 전송되지 않습니다. 내보낸 HTML·CSV·JSON 사본은 저장 위치에서 직접 삭제·관리하세요.",
      "All attack and pain-map records stay in on-device SQLite and are never sent to ad/purchase SDKs. Delete exported reports separately where saved.",
    ],
    domainSpecialTitle: ["비의료기기·두통 증상 일지 및 응급 증상 고지", "Non-Medical Symptom Log & Emergency Warning"],
    domainSpecialClauses: [
      ["비의료기기·비진단·비처방: AcheMap은 개인 증상 일지이며 편두통·뇌질환 등의 의학적 진단, 원인 단정 또는 처방을 제공하지 않습니다. 진통제 복용일 안내는 단순 참고 표시입니다.",
        "Not a medical device or diagnostic tool: AcheMap is a personal symptom journal and provides no diagnosis, causation proof, or prescriptions. Medication-day notices are for reference only."],
      ["응급 신경학적 증상 시 즉시 진료: 갑작스럽고 극심한 두통(벼락 두통), 발열·경부 경직, 시력·언어·운동 마비, 두부 외상 후 두통 등이 나타나면 앱 기록에 의존하지 말고 즉시 응급 진료를 받으세요.",
        "Emergency warning: Seek immediate emergency medical care for sudden severe (“thunderclap”) headache, fever, stiff neck, vision/speech/motor changes, or headache after head injury."],
    ],
  },
  cleanday: {
    slug: "cleanday",
    domain: "health",
    version: "v1.0.0",
    revisions: REV_NEW,
    releaseStatus: [
      "출시 준비 중(버전 1.0.0)이며 App Store 및 Google Play 출시를 준비하고 있습니다. 기본 개발 빌드는 광고·결제가 꺼져 있습니다.",
      "Preparing for release (v1.0.0) on the App Store and Google Play; ads and purchases are off by default.",
    ],
    billingModel: "one_time_ad_free",
    productId: "cleanday_remove_ads",
    entitlement: "ad_free",
    npaOnly: true,
    bannerPlacement: [
      "스토어 버전에서 광고를 켜면 설정 화면 하단(settings-footer-banner)에만 비개인화 배너를 표시합니다.",
      "If ads are enabled in store builds, a non-personalized banner appears only at the bottom of Settings (settings-footer-banner).",
    ],
    protectedScreens: [
      "오늘·충동 진정·마일스톤·일지 화면에는 광고가 없습니다.",
      "No ads appear on the Today, urge pause, Milestones, or Journal screens.",
    ],
    purpose: [
      "이 약관은 CleanDay에서 습관 단절 경과 시간, 절약액·되찾은 시간 계산, 충동 진정 타이머 및 매일 체크인 일지를 오프라인으로 관리하는 조건을 정합니다.",
      "These Terms govern tracking habit-quitting elapsed time, savings/time-reclaimed estimates, urge-pause exercises, and daily check-in journals offline in CleanDay.",
    ],
    keyTerms: [
      "‘습관 회복 기록’이란 이용자가 입력한 습관 트래커, 시작 시각, 하루 지출·소요 시간, 멈춘 이유, 매일 체크인 기분·메모, 충동 진정 및 재시작 기록을 말합니다.",
      "“Recovery Records” means habit trackers, start times, daily spend/time, reasons for stopping, check-in moods/notes, urge-pause completions, and restart logs.",
    ],
    liveFeatures: [
      "다중 습관 단절 카운터, 단일 통화 절약액 및 되찾은 시간 계산, 충동 진정 화면, 일반 응원 마일스톤, 매일 체크인 일지 및 JSON·CSV 백업.",
      "Multi-habit quit counters, single-currency savings and time-reclaimed estimates, urge-pause screen, general encouragement milestones, daily journal, and JSON/CSV backups.",
    ],
    plannedFeatures: [
      "App Store·Google Play 출시, 설정 화면 하단 비개인화 배너 및 1회 평생 광고 제거(cleanday_remove_ads → ad_free).",
      "App Store / Google Play release with Settings non-personalized banner and one-time ad removal (cleanday_remove_ads → ad_free).",
    ],
    userDuties: [
      "이용자는 금단 증상이나 중독 관련 의학적·심리적 어려움이 있을 경우 의료진 또는 전문 상담 기관의 도움을 받아야 하며, 민감한 습관 기록이 담긴 JSON·CSV 백업 파일을 안전하게 보관해야 합니다.",
      "You should seek clinical or professional counseling for withdrawal symptoms or addiction challenges, and keep exported JSON/CSV backups private.",
    ],
    prohibitedConduct: [
      "CleanDay의 마일스톤 문구를 의학적 신체 회복 지표로 오용하거나 타인의 민감한 회복 기록을 무단 공유하는 행위를 금지합니다.",
      "Misrepresenting encouragement milestones as medical recovery claims or sharing another person's private habit logs without consent is prohibited.",
    ],
    ugcRule: [
      "이용자가 작성한 ‘내가 멈춘 이유’, 체크인 일지 및 재시작 메모의 권리는 이용자에게 귀속됩니다.",
      "You retain all rights to your reasons, journal entries, and notes.",
    ],
    storageEngine: [
      "모든 기록은 기기 내 cleanday.db(SQLite)에 저장되며 기기 자동 백업에서 제외됩니다. 광고·결제 SDK로 전송되지 않으며, 앱 저장공간 삭제 시 모든 로컬 기록이 지워집니다.",
      "All records stay in on-device cleanday.db (SQLite), excluded from device backup and never sent to ad/purchase SDKs. Clearing app storage erases all local records.",
    ],
    domainSpecialTitle: ["비의료·비중독치료 자기관리 기록 고지", "Non-Medical Self-Care Log Notice (Not Addiction Treatment)"],
    domainSpecialClauses: [
      ["비의료기기·비중독치료: CleanDay는 개인 자기관리 기록 도구이며, 의학적 진단, 약물·알코올·니코틴 등의 중독 치료 또는 금단 증상 관리를 대체하지 않습니다.",
        "Not addiction treatment: CleanDay is a personal self-care log and does not replace medical diagnosis, clinical addiction therapy, or withdrawal management."],
      ["마일스톤 일반 응원 및 전문 도움: 마일스톤 문구는 일반적인 응원 메시지이며 특정 신체 회복 수치를 보증하지 않습니다. 금단 증상이나 위기 시 반드시 의료진 또는 전문 상담 기관에 연락하세요.",
        "General encouragement only: Milestones make no claims about physiological recovery. Contact a clinician or professional support service if you need medical or crisis help."],
    ],
  },
  moodpulse: {
    slug: "moodpulse",
    domain: "health",
    version: "v1.0.0",
    revisions: REV_NEW,
    releaseStatus: [
      "출시 준비 중(버전 1.0.0)이며 App Store 및 Google Play 출시를 준비하고 있습니다. 기본 개발 빌드는 광고·결제가 꺼져 있습니다.",
      "Preparing for release (v1.0.0) on the App Store and Google Play; ads and purchases are off by default.",
    ],
    billingModel: "one_time_ad_free",
    productId: "moodpulse_remove_ads",
    entitlement: "ad_free",
    npaOnly: true,
    bannerPlacement: [
      "스토어 버전에서 광고를 켜면 설정 화면 하단(settings-footer-banner)에만 비개인화 배너를 표시합니다.",
      "If ads are enabled in store builds, a non-personalized banner appears only at the bottom of Settings (settings-footer-banner).",
    ],
    protectedScreens: [
      "체크인·인사이트·달력 화면에는 광고가 없습니다.",
      "No ads appear on check-in, Insights, or calendar screens.",
    ],
    purpose: [
      "이 약관은 MoodPulse에서 날짜별 5단계 기분·에너지, 감정·활동 태그와 메모를 오프라인으로 기록하고 개인 통계(14일 추이, 활동별 기분 차이, 한 해의 기분 픽셀)를 살펴보는 조건을 정합니다.",
      "These Terms govern logging daily 5-level mood, energy, emotion/activity tags, and notes and viewing personal statistics (14-day trends, activity differences, Year in Pixels) offline in MoodPulse.",
    ],
    keyTerms: [
      "‘기분 일기 기록’이란 이용자가 저장한 날짜별 기분·에너지 점수, 감정·활동 태그, 메모 및 6자리 PIN 화면 잠금 설정을 말합니다.",
      "“Mood Journal Records” means dated mood/energy ratings, emotion and activity tags, notes, and optional 6-digit PIN screen-lock settings.",
    ],
    liveFeatures: [
      "일일 기분·에너지 체크인 및 메모, 14일 추이·감정 분포·활동별 기분 차이·한 해의 기분 픽셀 계산, 6자리 PIN 화면 잠금 및 앱 전환 시 화면 가림, JSON·CSV 내보내기.",
      "Daily mood/energy check-ins and notes, 14-day trend/distribution/activity-difference/Year-in-Pixels views, 6-digit PIN screen lock and app-switcher privacy screen, and JSON/CSV export.",
    ],
    plannedFeatures: [
      "App Store·Google Play 출시, 설정 화면 하단 비개인화 배너 및 1회 평생 광고 제거(moodpulse_remove_ads → ad_free).",
      "App Store / Google Play release with Settings non-personalized banner and one-time ad removal (moodpulse_remove_ads → ad_free).",
    ],
    userDuties: [
      "이용자는 6자리 PIN을 안전하게 기억·관리해야 하며(복구 서버 없음), 암호화되지 않은 JSON·CSV 백업 파일의 보관 장소를 직접 관리해야 합니다.",
      "You must remember your 6-digit PIN (there is no recovery server) and safeguard unencrypted JSON/CSV exports.",
    ],
    prohibitedConduct: [
      "MoodPulse의 활동별 기분 통계나 일기 기록을 의학적·심리적 진단서로 오용하거나 타인의 사적인 일기를 무단 유출하는 행위를 금지합니다.",
      "Misusing personal mood statistics as clinical psychiatric assessments or exposing another person's private journal is prohibited.",
    ],
    ugcRule: [
      "이용자가 작성한 감정 메모와 일기 내용의 모든 권리는 이용자에게 귀속됩니다.",
      "You retain full ownership of all mood notes and journal entries.",
    ],
    storageEngine: [
      "기분·에너지·메모는 앱 전용 폴더의 moodpulse.db(SQLite)에 저장되며 기본 클라우드 백업에서 제외됩니다. 6자리 PIN은 화면 잠금이며 데이터베이스 자체를 암호화하지 않고, PIN 분실 시 회사가 복구할 수 없습니다. JSON·CSV 백업은 평문으로 저장됩니다.",
      "Entries stay in moodpulse.db (SQLite), excluded from default cloud backup. The 6-digit PIN is a screen lock only (not DB encryption) and cannot be recovered by SANDA if forgotten. JSON/CSV backups are unencrypted.",
    ],
    domainSpecialTitle: ["비의료·비심리치료 및 위기 상담 안내 고지", "Non-Medical/Non-Therapeutic & Crisis Helpline Notice"],
    domainSpecialClauses: [
      ["비의료·비심리진단 및 인과관계 부인: MoodPulse는 의학적·심리적 진단, 정신건강 치료 또는 상담을 제공하지 않습니다. 활동별 기분 차이는 단순 개인 기록 통계이며 의학적 인과관계를 증명하지 않습니다.",
        "Not medical or psychological care: MoodPulse does not provide medical or psychological diagnosis, therapy, or counseling. Activity differences are descriptive personal statistics, not proof of causation."],
      ["정신건강 위기 시 전문 기관 연락: 극심한 우울·불안이나 자해·위기 상황에 처한 경우 앱 기록에 의존하지 말고 즉시 지역 응급 서비스나 정신건강 위기상담 전화(대한민국 109 등)에 연락하세요.",
        "Crisis notice: If you are experiencing severe distress or a crisis, do not rely on this app — immediately contact local emergency services or a crisis helpline."],
    ],
  },
  pawcare: {
    slug: "pawcare",
    domain: "health",
    version: "v1.0.0",
    revisions: REV_NEW,
    releaseStatus: [
      "출시 준비 중(버전 1.0.0)이며 App Store 및 Google Play 출시를 준비하고 있습니다. 기본 개발 빌드는 광고·결제가 꺼져 있습니다.",
      "Preparing for release (v1.0.0) on the App Store and Google Play; ads and purchases are off by default.",
    ],
    billingModel: "one_time_ad_free",
    productId: "pawcare_remove_ads",
    entitlement: "ad_free",
    npaOnly: true,
    bannerPlacement: [
      "스토어 버전에서 광고를 켜면 병원·기록 화면 하단(records-footer-banner)에만 비개인화 배너를 표시합니다.",
      "If ads are enabled in store builds, a non-personalized banner appears only at the bottom of Records (records-footer-banner).",
    ],
    purpose: [
      "이 약관은 PawCare에서 반려동물의 프로필, 예방접종·구충 일정, 진료 메모, 체중 추이 및 사료 급여량(RER 기반 참고치)을 오프라인으로 기록하는 조건을 정합니다.",
      "These Terms govern logging pet profiles, vaccination/deworming schedules, vet notes, weights, and food portion (RER-based) estimates offline in PawCare.",
    ],
    keyTerms: [
      "‘반려동물 기록’이란 이용자가 입력한 반려동물 생일, 마이크로칩 번호, 알레르기, 예방접종·구충 일정, 진료 메모, 체중 및 사료 칼로리 정보를 말합니다.",
      "“Pet Care Records” means pet birth dates, microchip numbers, allergies, vaccination/deworming dates, vet visit notes, weights, and food kcal/kg details.",
    ],
    liveFeatures: [
      "반려동물 다중 프로필, 예방접종·구충·진료 이력, 체중 추이, 사료 kcal/kg 기반 하루 급여량 추정, 백업 내보내기.",
      "Multi-pet profiles, vaccination/deworming/vet logs, weight history, kcal/kg daily portion calculator, and manual backup export.",
    ],
    plannedFeatures: [
      "App Store·Google Play 출시, 병원·기록 화면 하단 비개인화 배너 및 1회 평생 광고 제거(pawcare_remove_ads → ad_free).",
      "App Store / Google Play release with Records footer non-personalized banner and one-time ad removal (pawcare_remove_ads → ad_free).",
    ],
    userDuties: [
      "이용자는 반려동물의 최신 체중·단위, 사료의 정확한 칼로리(kcal/kg) 및 예방접종 일정을 확인해야 하며, 질환·임신·성장기 반려동물의 급여량과 치료는 반드시 수의사와 상의해야 합니다.",
      "You must verify accurate weights, food kcal/kg values, and vaccination dates, and consult a veterinarian for diets or medical care for sick, pregnant, or growing pets.",
    ],
    prohibitedConduct: [
      "PawCare의 사료량 계산이나 진료 메모를 수의학적 진단·처방서로 오용하거나 타인의 반려동물 등록·칩 번호를 무단 공개하는 행위를 금지합니다.",
      "Using PawCare estimates as veterinary prescriptions or disclosing another owner's microchip/pet records without consent is prohibited.",
    ],
    ugcRule: [
      "이용자가 입력한 반려동물 정보, 진료 메모 및 내보낸 백업 파일의 권리는 이용자에게 귀속됩니다.",
      "You retain all rights to your pet profiles, vet notes, and exported backups.",
    ],
    storageEngine: [
      "반려동물 프로필과 진료·급여 기록은 기기 내 SQLite 데이터베이스에만 보관됩니다. 내보낸 백업 파일에는 마이크로칩 번호와 진료 메모가 포함될 수 있으므로 공유 위치를 주의하고 앱 삭제 전 백업하세요.",
      "Pet records stay in on-device SQLite. Shared backups may include microchip numbers and vet notes; manage them privately and back up before uninstalling.",
    ],
    domainSpecialTitle: ["비수의학 진단·급여량 참고 고지", "Non-Veterinary & Food Portion Estimate Notice"],
    domainSpecialClauses: [
      ["비수의학적 진단·처방: PawCare는 반려동물 기록 및 일반 급여량 계산 보조 앱이며, 수의학적 진단·치료·처방 또는 응급 수의 진료를 제공하지 않습니다.",
        "Not veterinary advice: PawCare is a pet-care log and portion estimator and does not provide veterinary diagnosis, treatment, or prescriptions."],
      ["개체별 차이 및 수의사 상담: 실제 적정 급여량, 알레르기 관리 및 예방접종 일정은 품종·연령·중성화 여부·기저 질환에 따라 다르므로 반드시 담당 수의사의 지도를 따르세요.",
        "Consult a veterinarian: Proper nutrition, allergy care, and vaccination schedules vary by breed, age, and medical condition; always follow your veterinarian's guidance."],
    ],
  },
  tempohiit: {
    slug: "tempohiit",
    domain: "health",
    version: "v1.0.0",
    revisions: REV_NEW,
    releaseStatus: [
      "출시 준비 중(버전 1.0.0)이며 App Store 및 Google Play 출시를 준비하고 있습니다. 기본 개발 빌드는 광고·결제가 꺼져 있습니다.",
      "Preparing for release (v1.0.0) on the App Store and Google Play; ads and purchases are off by default.",
    ],
    billingModel: "one_time_ad_free",
    productId: "tempohiit_remove_ads",
    entitlement: "ad_free",
    npaOnly: true,
    bannerPlacement: [
      "스토어 버전에서 광고를 켜면 기록 화면 하단(history-footer-banner)에만 비개인화 배너를 표시합니다.",
      "If ads are enabled in store builds, a non-personalized banner appears only at the bottom of History (history-footer-banner).",
    ],
    protectedScreens: [
      "타이머 실행 화면에는 광고가 없습니다.",
      "No ads appear on the running timer screen.",
    ],
    purpose: [
      "이 약관은 TempoHIIT에서 고강도 인터벌 트레이닝(HIIT) 운동·휴식 시간과 라운드를 설정하고 기기 합성 전환음과 실행 이력을 오프라인으로 이용하는 조건을 정합니다.",
      "These Terms govern configuring HIIT work/rest intervals and rounds, playing on-device synthesized audio cues, and tracking session history offline in TempoHIIT.",
    ],
    keyTerms: [
      "‘인터벌 타이머 기록’이란 이용자가 저장한 운동·휴식 시간, 라운드 수, 커스텀 타이머 루틴, 실행 이력 및 오디오·진동 설정을 말합니다.",
      "“Interval Timer Records” means work/rest durations, rounds, custom routines, session history, and cue preferences stored locally.",
    ],
    liveFeatures: [
      "커스텀 HIIT 인터벌 타이머 구성, 기기 자체 합성 구간 전환음(마이크 미사용·미녹음), 실행 이력 저장 및 백업.",
      "Custom HIIT interval routines, on-device synthesized transition cues (no microphone recording), session history, and backup export.",
    ],
    plannedFeatures: [
      "App Store·Google Play 출시, 기록 화면 하단 비개인화 배너 및 1회 평생 광고 제거(tempohiit_remove_ads → ad_free).",
      "App Store / Google Play release with History footer non-personalized banner and one-time ad removal (tempohiit_remove_ads → ad_free).",
    ],
    userDuties: [
      "이용자는 본인의 심폐 능력과 건강 상태에 맞는 운동 강도를 선택해야 하며, 전환음을 들으려면 타이머 화면을 유지하고 무음·미디어 음량·이어폰 연결 상태를 사전에 확인해야 합니다.",
      "You must choose exercise intensity suited to your fitness and health, and keep the timer foregrounded with checked media volume and headphone settings to hear cues.",
    ],
    prohibitedConduct: [
      "TempoHIIT를 의료 재활 프로그램이나 심박 모니터링 기기로 오용하는 행위를 금지합니다.",
      "Misrepresenting TempoHIIT as a medical rehabilitation program or heart-rate safety monitor is prohibited.",
    ],
    ugcRule: [
      "이용자가 생성한 커스텀 루틴과 운동 이력의 권리는 이용자에게 귀속됩니다.",
      "You retain all rights to your custom timer routines and workout history.",
    ],
    storageEngine: [
      "타이머 루틴·실행 이력·소리 설정은 기기 내 SQLite 데이터베이스에만 보관됩니다. 앱 저장공간 삭제 시 로컬 기록이 지워집니다.",
      "Routines, session history, and preferences stay in on-device SQLite and are erased when you clear app storage.",
    ],
    domainSpecialTitle: ["고강도 운동 안전 및 백그라운드 오디오 한계 고지", "HIIT Exercise Safety & Foreground Audio Notice"],
    domainSpecialClauses: [
      ["비의료·고강도 운동 안전: TempoHIIT는 단순 인터벌 타이머이며 의학적 진단·처방이나 운동 안전 보장을 제공하지 않습니다. 심혈관·관절 질환이 있거나 운동 중 흉통·어지럼증이 발생하면 즉시 중단하고 의료진과 상담하세요.",
        "Not medical advice & exercise risk: TempoHIIT is an interval timer only and provides no medical guidance. Stop immediately and seek medical help if you feel chest pain, dizziness, or injury."],
      ["포그라운드 실행 및 OS 절전 한계: 구간 전환음과 타이머 정확도는 화면 잠금, 백그라운드 전환, OS 절전·음량 설정의 영향을 받을 수 있습니다.",
        "Foreground & OS limits: Audio cues and timing accuracy depend on keeping the app active and on OS power, silent-mode, and audio-routing settings."],
    ],
  },

  // ─── CAMERA / PHOTO / VIDEO / AUDIO (5) ───
  posecut: {
    slug: "posecut",
    domain: "media",
    version: "v1.1.0",
    revisions: upgradedRevisions("2026-12-22", "2026-12-22", "초기 한국어 이용약관 게시 (산다네컷/포즈컷)", "Initial Korean terms published (Posecut / sanda-fourcut)"),
    releaseStatus: [
      "비공개 개발판(버전 0.1.0, 이전 내부명 산다네컷/sanda-fourcut과 동일 번들 kr.sanda.fourcut)이며 스토어 출시를 준비 중입니다.",
      "Private development build (v0.1.0, bundle kr.sanda.fourcut, formerly sanda-fourcut) preparing for store release.",
    ],
    billingModel: "one_time_ad_free",
    productId: "posecut_remove_ads",
    entitlement: "ad_free",
    npaOnly: false,
    purpose: [
      "이 약관은 포즈컷(Posecut, 이전 이름 산다네컷)에서 네 컷 사진을 촬영·편집·보정하고 나만의 프레임으로 합성·저장하는 조건을 정합니다.",
      "These Terms govern capturing, selecting, editing, compositing four-cut photo strips with custom frames, and saving or sharing them on-device in Posecut.",
    ],
    keyTerms: [
      "‘네컷 이미지’란 이용자가 카메라로 촬영하거나 시스템 사진 선택기로 골라 기기 내에서 보정·합성한 2×2 또는 세로형 JPEG 완성본을 말합니다.",
      "“Four-Cut Strip” means the 2×2 or vertical JPEG photo strip captured or chosen via system photo picker and composited locally on your device.",
    ],
    liveFeatures: [
      "프레임별 포즈 안내 연속 촬영, 사진첩 선택·개별 컷 재촬영, 컷별 밝기·색감 보정, 2×2·세로형 JPEG 합성·저장·공유, 종이 색·18자 제목 커스텀 프레임 및 즐겨찾기.",
      "Guided four-cut capture, photo-picker import, single-cut retake, per-cut brightness/color editing, 2×2 or strip JPEG save/share, and custom frames/favorites.",
    ],
    plannedFeatures: [
      "App Store·Google Play 출시, 스토어 빌드 내 선택적 광고(AdMob/UMP) 및 1회 평생 광고 제거(ad_free).",
      "App Store / Google Play release with optional store ads (AdMob/UMP) and one-time ad removal (ad_free).",
    ],
    userDuties: [
      "이용자는 다른 사람을 촬영하거나 완성 네컷을 공유하기 전에 반드시 당사자의 촬영·초상권 동의를 확인해야 하며, 앱 안에 별도 보관함이 없으므로 편집을 마치기 전에 기기 사진첩에 직접 저장해야 합니다.",
      "You must obtain consent from everyone appearing in photos before capturing or sharing strips, and save finished strips to Photos before closing the editor because Posecut has no internal photo gallery.",
    ],
    prohibitedConduct: [
      "동의 없는 타인 촬영(몰래 촬영), 초상권·저작권 침해 사진 합성·유포, 불법·음란·명예훼손 이미지 제작 및 공유를 엄격히 금지합니다.",
      "Covert photography without consent, portrait or copyright infringement, and creating or sharing unlawful, abusive, or defamatory imagery are strictly prohibited.",
    ],
    ugcRule: [
      "이용자가 촬영·선택·합성한 사진과 커스텀 프레임 제목의 모든 권리와 법적 책임은 이용자에게 있습니다. 포즈컷은 사진을 회사 서버로 업로드하거나 얼굴 인식 데이터를 생성하지 않습니다.",
      "You retain all rights and legal responsibility for photos and custom frame titles you create. Posecut never uploads photos to SANDA servers or creates facial-recognition data.",
    ],
    storageEngine: [
      "촬영본과 편집용 사본은 앱 임시 폴더에서 기기 내 처리 후 편집 종료 시 삭제되며 앱 내 별도 사진 보관함이 없습니다. 즐겨찾는 프레임 목록만 앱 문서 폴더에 저장됩니다. 완성 사진은 사진첩 또는 공유 대상 앱에서 직접 관리·삭제하세요.",
      "Captures and editing copies stay in the app's temporary folder and are deleted when editing finishes; there is no in-app gallery. Only favorite frames persist locally; manage saved/shared strips in Photos or destination apps.",
    ],
    ipAttribution: [
      "앱에 기본 제공되는 프레임 디자인과 예시 안내 이미지는 주식회사 산다가 포즈컷을 위해 직접 제작·생성한 자산입니다.",
      "Built-in frame designs and sample guide illustrations are created by SANDA INC specifically for Posecut.",
    ],
    domainSpecialTitle: ["촬영·초상권 동의 및 기기 내 처리·임시 보관 한계 고지", "Photo Consent, On-Device Processing & No In-App Gallery Notice"],
    domainSpecialClauses: [
      ["촬영·공유 동의 및 초상권·저작권 책임: 타인의 얼굴이나 저작물이 포함된 사진을 촬영·편집·공유할 때 필요한 초상권·저작권 동의 확보는 전적으로 이용자의 책임입니다.",
        "Consent, portrait & copyright responsibility: Obtaining consent and rights before photographing or sharing any person or copyrighted work is solely your responsibility."],
      ["기기 내 처리 및 임시 파일 한계: 촬영·보정·합성은 모두 기기 안에서 이루어지며 회사 서버로 전송되지 않습니다. 편집을 마치거나 앱이 종료되면 임시 사본이 삭제될 수 있으므로 완성본은 반드시 사진첩에 저장하세요.",
        "On-device only & temporary files: All processing runs locally with zero uploads. Temporary editing copies are cleared after completion or OS termination; save finished strips to Photos immediately."],
    ],
  },
  hushmark: {
    slug: "hushmark",
    domain: "media",
    version: "v1.1.0",
    revisions: upgradedRevisions("2026-12-22", "2026-12-22", "초기 한국어 이용약관 게시", "Initial Korean terms published"),
    releaseStatus: [
      "비공개 개발판(버전 1.0.0)이며 스토어 출시를 준비 중입니다. 기본 개발 빌드는 인터넷 권한·광고·결제가 꺼져 있습니다.",
      "Private development build (v1.0.0) preparing for store release; default builds have no internet permission, ads, or purchases.",
    ],
    billingModel: "one_time_ad_free",
    productId: "hushmark_remove_ads",
    entitlement: "ad_free",
    npaOnly: false,
    purpose: [
      "이 약관은 Hushmark에서 생활 소음 일지를 글로 남기고 촬영·녹음 동의 확인 후 최대 60초 영상을 기기 전용 폴더에 SHA-256 해시 기록과 함께 보관하는 조건을 정합니다.",
      "These Terms govern writing personal noise journal entries and recording up to 60-second consent-confirmed videos with local SHA-256 hash records in Hushmark.",
    ],
    keyTerms: [
      "‘소음 일지 및 영상 기록’이란 이용자가 작성한 발생 일시·소음 종류·지속 시간·메모와 앱 전용 폴더에 저장된 원본 영상 및 SHA-256 해시·시각·시간대 메타데이터 파일을 말합니다.",
      "“Noise Journal & Video Records” means written entries (time, type, duration, notes), private-folder original videos, and local SHA-256 hash/timestamp record files.",
    ],
    liveFeatures: [
      "글 기반 소음 일지 작성·공유, 동의 확인 후 최대 60초 전면 녹화(백그라운드·자동·통화 녹음 없음), 영상별 SHA-256 해시 무결성 확인 및 원본+기록 파일 공유(한국어·영어·일본어).",
      "Written noise logs, consent-gated foreground recording up to 60 seconds (no background/auto/call recording), local SHA-256 integrity checks, and original+record sharing (KO/EN/JA).",
    ],
    plannedFeatures: [
      "App Store·Google Play 출시, 스토어 빌드 내 선택적 광고(AdMob/UMP) 및 1회 평생 광고 제거(ad_free), 앱 내 개별 삭제 기능 검토.",
      "App Store / Google Play release with optional store ads (AdMob/UMP), one-time ad removal (ad_free), and future in-app deletion controls.",
    ],
    userDuties: [
      "이용자는 촬영·녹음이 법적으로 허용되고 동의를 받은 공간에서만 녹화해야 하며, 타인의 사적인 대화나 사생활이 침해되지 않도록 각별히 주의해야 합니다.",
      "You must record only where legally permitted and with required consent, and must never record private third-party conversations or invade privacy.",
    ],
    prohibitedConduct: [
      "통신비밀보호법 등 관계 법령을 위반한 타인 간 비공개 대화 녹음(불법 도청·몰래 녹음), 동의 없는 사적 공간 촬영, 허위 소음 기록 조작 및 명예훼손 유포를 엄격히 금지합니다.",
      "Unlawful covert recording of third-party private conversations, unauthorized filming, falsifying records, or defamatory publication is strictly prohibited.",
    ],
    ugcRule: [
      "이용자가 작성한 소음 일지와 녹화 영상의 권리와 법적 책임은 이용자에게 귀속됩니다. 영상과 음성은 회사 서버나 사진첩에 자동 저장되지 않습니다.",
      "You retain all rights and legal responsibility for journal entries and videos; recordings stay strictly in the app's private folder with zero server uploads.",
    ],
    storageEngine: [
      "일지·원본 영상·해시 기록 파일은 앱 전용 폴더에만 저장되며 Android 자동 백업 및 iPhone iCloud/컴퓨터 백업에서 제외됩니다. 현재 개발판에는 앱 내 개별 삭제 기능이 없으므로 전체 삭제 시 앱을 삭제해야 하며, 공유한 사본은 수신처에서 별도로 삭제하세요.",
      "Entries, videos, and hash records live only in the app's private folder and are excluded from Android auto-backup and iPhone iCloud/computer backups. Uninstall the app to erase all local files in the current build.",
    ],
    domainSpecialTitle: ["비공식 소음 측정·법적 증거 비보장 및 녹음 동의 고지", "Not a Calibrated Sound Meter, No Legal Evidence Guarantee & Consent Notice"],
    domainSpecialClauses: [
      ["공식 소음 측정기 아님·법적 효력 비보장: Hushmark는 공인 소음 측정기가 아니며 데시벨(dB)을 측정하지 않습니다. 기록 시각은 기기 시계에 의존하며, SHA-256 해시는 파일 변조 여부만 확인할 뿐 소음 출처나 법적 증거 능력을 보장하지 않습니다.",
        "Not a sound meter or legal proof: Hushmark is not a calibrated sound meter and does not measure decibels (dB). Timestamps rely on the device clock, and SHA-256 verifies file integrity only — it does not prove noise source or legal admissibility."],
      ["촬영·녹음 적법성 및 중단 한계: 앱을 벗어나거나 화면이 꺼지면 녹화가 즉시 중단되며, OS 종료나 저장공간 부족 시 저장이 실패할 수 있습니다. 분쟁 해결은 공인 기관이나 법률 전문가의 안내를 따르세요.",
        "Recording legality & interruption: Recording stops immediately when leaving the app or locking the screen and may fail on low storage or OS termination. Seek official agencies or legal counsel for disputes."],
    ],
  },
  cleanswipe: {
    slug: "cleanswipe",
    domain: "media",
    version: "v1.0.0",
    revisions: REV_NEW,
    releaseStatus: [
      "출시 준비 중(버전 1.0.0)이며 App Store 및 Google Play 출시를 준비하고 있습니다. 기본 개발 빌드는 광고·결제가 꺼져 있습니다.",
      "Preparing for release (v1.0.0) on the App Store and Google Play; ads and purchases are off by default.",
    ],
    billingModel: "one_time_ad_free",
    productId: "cleanswipe_remove_ads",
    entitlement: "ad_free",
    npaOnly: true,
    bannerPlacement: [
      "스토어 버전에서 광고를 켜면 요약 화면 하단(summary-footer-banner)에만 비개인화 배너를 표시합니다.",
      "If ads are enabled in store builds, a non-personalized banner appears only at the bottom of the Overview (summary-footer-banner).",
    ],
    protectedScreens: [
      "스와이프 정리 화면에는 광고가 없습니다.",
      "No ads appear on the swipe review screen.",
    ],
    purpose: [
      "이 약관은 CleanSwipe에서 기기 사진 보관함의 중복·유사 사진, 스크린샷, 연사 및 대용량 동영상을 기기 안에서 검토해 OS 휴지통으로 정리하는 조건을 정합니다.",
      "These Terms govern reviewing similar/duplicate photos, screenshots, bursts, and videos locally on your device and moving confirmed items to the OS trash in CleanSwipe.",
    ],
    keyTerms: [
      "‘정리 대기열’이란 이용자가 스와이프로 분류하고 최종 삭제 확인 전까지 보관하는 검토 목록을 말합니다.",
      "“Cleanup Queue” means the staged review list of photos/videos pending your explicit final confirmation before moving to OS Recently Deleted (trash).",
    ],
    liveFeatures: [
      "온디바이스 유사·중복 사진/동영상/스크린샷 묶음 분석, 스와이프 분류 및 대기열 재확인, OS ‘최근 삭제된 항목’(휴지통) 이동, 확보 용량 통계.",
      "On-device similar/duplicate photo, video, and screenshot grouping, swipe triage with confirmation queue, OS Recently Deleted (trash) move, and space-freed stats.",
    ],
    plannedFeatures: [
      "App Store·Google Play 출시, 요약 화면 하단 비개인화 배너 및 1회 평생 광고 제거(cleanswipe_remove_ads → ad_free).",
      "App Store / Google Play release with Overview non-personalized banner and one-time ad removal (cleanswipe_remove_ads → ad_free).",
    ],
    userDuties: [
      "이용자는 정리 대기열의 최종 삭제 확인 전 소중한 원본 사진·영상이 포함되지 않았는지 직접 검수해야 하며, 실수로 삭제한 경우 OS 사진 앱의 ‘최근 삭제된 항목’ 보관 기간 내에 복구해야 합니다.",
      "You must review the cleanup queue carefully before final confirmation and recover any accidental deletions from your OS Photos Recently Deleted album before the OS retention period expires.",
    ],
    prohibitedConduct: [
      "CleanSwipe를 RAM 정리·배터리 부스터·바이러스 검사 앱으로 오인·홍보하거나 타인의 기기 사진을 무단 삭제하는 행위를 금지합니다.",
      "Misrepresenting CleanSwipe as a RAM cleaner, battery booster, or antivirus, or deleting another person's media without permission, is prohibited.",
    ],
    ugcRule: [
      "사진 보관함의 모든 이미지·동영상의 권리는 이용자에게 있으며, CleanSwipe는 사진을 클라우드나 회사 서버로 업로드하지 않습니다.",
      "You retain all rights to your photos and videos; CleanSwipe never uploads media to the cloud or SANDA servers.",
    ],
    storageEngine: [
      "사진 비교·그룹화는 기기 안에서만 실행되며, 정리 대기열·확보 용량 기록·설정만 앱 저장소(SQLite)에 보관됩니다. 앱을 삭제해도 사진 보관함의 원본 파일은 삭제되지 않습니다.",
      "Photo analysis runs locally; only the queue, space-freed stats, and settings are stored in app SQLite. Uninstalling CleanSwipe does not delete your Photos library.",
    ],
    domainSpecialTitle: ["사진 정리·OS 휴지통 보관 한계 및 비시스템최적화 고지", "Photo Deletion, OS Trash Limits & No System-Booster Notice"],
    domainSpecialClauses: [
      ["유사도 판단 한계 및 휴지통 복구 기간: 유사·중복 사진 추천은 기기 내 자동 비교 결과이므로 이용자가 최종 확인 후 삭제해야 합니다. 삭제 항목은 OS ‘최근 삭제된 항목’(휴지통)으로 이동되며, OS가 정한 보관 기간이 지나거나 휴지통을 비우면 복구할 수 없습니다.",
        "Review before deleting & OS trash window: Similarity groupings are automated suggestions; confirm every item before deletion. Items move to OS Recently Deleted (trash) and cannot be recovered once the OS window expires or trash is emptied."],
      ["RAM·배터리·백신 기능 없음: CleanSwipe는 사진·동영상 정리 도구이며 RAM 정리, 배터리 최적화, 악성코드 검사 기능을 제공하지 않습니다.",
        "No RAM/battery/antivirus claims: CleanSwipe tidies photos and videos only and performs no RAM cleaning, battery boosting, or virus scanning."],
    ],
  },
  tapecut: {
    slug: "tapecut",
    domain: "media",
    version: "v1.0.0",
    revisions: REV_NEW,
    releaseStatus: [
      "출시 준비 중(버전 1.0.0)이며 App Store 및 Google Play 출시를 준비하고 있습니다. 기본 개발 빌드는 광고·결제가 꺼져 있습니다.",
      "Preparing for release (v1.0.0) on the App Store and Google Play; ads and purchases are off by default.",
    ],
    billingModel: "one_time_ad_free",
    productId: "tapecut_remove_ads",
    entitlement: "ad_free",
    npaOnly: true,
    bannerPlacement: [
      "스토어 버전에서 광고를 켜면 설정 화면 하단(settings-footer-banner)에만 비개인화 배너를 표시합니다.",
      "If ads are enabled in store builds, a non-personalized banner appears only at the bottom of Settings (settings-footer-banner).",
    ],
    protectedScreens: [
      "녹음·보관함·편집 화면에는 광고가 없습니다.",
      "No ads appear on the Record, Library, or Trim screens.",
    ],
    purpose: [
      "이 약관은 TapeCut에서 음성을 녹음하고 챕터·폴더를 정리하며 구간 편집본을 별도 WAV 파일로 저장·내보내는 조건을 정합니다.",
      "These Terms govern recording voice audio, organizing folders and chapters, and saving trimmed copies as separate WAV files offline in TapeCut.",
    ],
    keyTerms: [
      "‘음성·메타데이터 기록’이란 기기에 저장되는 녹음 원본·편집본 WAV 오디오 파일과 제목·폴더·챕터 시각 메타데이터(JSON 백업 대상)를 말합니다.",
      "“Audio & Metadata Records” means on-device original/trimmed WAV recordings and title/folder/chapter metadata (the latter covered by JSON backups).",
    ],
    liveFeatures: [
      "마이크 기반 오프라인 음성 녹음, 챕터 마킹 및 폴더 분류, 비파괴 구간 트림(편집본 별도 WAV 저장), 앱 내 휴지통 보관·복원, WAV 및 JSON(메타데이터 전용) 내보내기.",
      "Offline microphone recording, chapter markers and folders, non-destructive trim saving separate WAV copies, in-app Trash restore, and WAV + metadata-only JSON export.",
    ],
    plannedFeatures: [
      "App Store·Google Play 출시, 설정 화면 하단 비개인화 배너 및 1회 평생 광고 제거(tapecut_remove_ads → ad_free).",
      "App Store / Google Play release with Settings non-personalized banner and one-time ad removal (tapecut_remove_ads → ad_free).",
    ],
    userDuties: [
      "이용자는 녹음 대상자나 저작권자의 동의를 받은 상황에서만 녹음·편집·공유해야 하며, 중요한 음성은 반드시 WAV 파일로 별도 백업해야 합니다(JSON 백업에는 음성이 포함되지 않음).",
      "You must record and share only with lawful consent and copyright permission, and export important audio as WAV files because JSON backups exclude audio.",
    ],
    prohibitedConduct: [
      "통신비밀보호법 등 법령에 위배되는 타인 간 대화 비밀 녹음(불법 도청), 저작권 침해 음원 녹음·배포, 동의 없는 사적 음성 유포를 엄격히 금지합니다.",
      "Unlawful covert recording of third-party conversations, copyright-infringing audio capture, or unauthorized distribution of private recordings is strictly prohibited.",
    ],
    ugcRule: [
      "이용자가 녹음·편집한 음성 파일과 제목·챕터 메모의 모든 권리와 법적 책임은 이용자에게 있으며, 회사는 음성을 서버로 전송하지 않습니다.",
      "You retain all rights and legal responsibility for recordings, trimmed WAVs, and chapter labels; SANDA never uploads your audio.",
    ],
    storageEngine: [
      "녹음 원본·편집본 WAV와 SQLite 메타데이터는 기기 전용 공간에 저장됩니다. JSON 백업에는 제목·폴더·챕터 정보만 들어가며 음성은 포함되지 않으므로 JSON만으로는 음성을 복구할 수 없습니다. 보관함에서 삭제한 음성은 휴지통에 남아 공간을 차지하며 복원할 수 있습니다.",
      "Original/trimmed WAVs and SQLite metadata stay on-device. JSON backups exclude audio and cannot restore recordings; export WAV files before clearing app data or uninstalling. Deleted items move to in-app Trash until app data is cleared.",
    ],
    domainSpecialTitle: ["녹음 동의·WAV/JSON 백업 분리 및 휴지통 보관 고지", "Recording Consent, WAV vs. JSON Backup & Trash Notice"],
    domainSpecialClauses: [
      ["녹음 동의 및 법령 준수: 대화·회의·강의·공연 등을 녹음할 때는 관련 법령상 동의 의무와 초상권·저작권을 준수해야 하며, 무단 녹음으로 인한 책임은 이용자에게 있습니다.",
        "Recording consent & legality: Complying with recording-consent laws and copyright rules when capturing conversations, lectures, or performances is solely your responsibility."],
      ["JSON 음성 미포함 및 저장 한계: JSON 백업에는 음성 파일이 포함되지 않으므로 기기 변경·앱 삭제 전에 필요한 녹음을 반드시 WAV로 직접 내보내야 합니다. 저장공간 부족이나 OS 종료 시 녹음이 중단될 수 있습니다.",
        "JSON excludes audio & storage limits: JSON backups do not contain audio; always export important takes as WAV before uninstalling. Low storage or OS interruption may halt recording."],
    ],
  },
  cueprompt: {
    slug: "cueprompt",
    domain: "media",
    version: "v1.0.0",
    revisions: REV_NEW,
    releaseStatus: [
      "출시 준비 중(버전 1.0.0)이며 App Store 및 Google Play 출시를 준비하고 있습니다. 기본 개발 빌드는 광고·결제가 꺼져 있습니다.",
      "Preparing for release (v1.0.0) on the App Store and Google Play; ads and purchases are off by default.",
    ],
    billingModel: "one_time_ad_free",
    productId: "cueprompt_remove_ads",
    entitlement: "ad_free",
    npaOnly: true,
    bannerPlacement: [
      "스토어 버전에서 광고를 켜면 설정 화면 하단(settings-footer-banner)에만 비개인화 배너를 표시합니다.",
      "If ads are enabled in store builds, a non-personalized banner appears only at the bottom of Settings (settings-footer-banner).",
    ],
    protectedScreens: [
      "프롬프터·대본 목록·편집 화면에는 광고가 없습니다.",
      "No ads appear on the Prompter, Scripts, or Editor screens.",
    ],
    purpose: [
      "이 약관은 CuePrompt에서 발표·영상 촬영용 대본을 작성·정리하고 WPM 속도·정지 큐·좌우/상하 반전 설정으로 오프라인 텔레프롬프터를 실행하는 조건을 정합니다.",
      "These Terms govern writing scripts with cues, WPM pacing, and mirror settings to run an offline teleprompter in CuePrompt.",
    ],
    keyTerms: [
      "‘대본 기록’이란 이용자가 입력한 대본 제목·본문, 연출·정지 큐, 폴더, 고정 여부, WPM 속도 및 미러링 설정을 말합니다.",
      "“Script Records” means script titles, text, timed cues, folders, pins, WPM speed, and mirror preferences stored locally.",
    ],
    liveFeatures: [
      "대본 편집·폴더 정리, WPM 속도·정지 큐 기반 자동 스크롤 프롬프터, 좌우·상하 미러링, 평문 JSON 백업 내보내기·교체 복원(카메라·마이크 미사용).",
      "Script editor and folders, WPM/cue-based auto-scroll teleprompter, horizontal/vertical mirror controls, and plain-text JSON backup/replace restore (no camera or microphone).",
    ],
    plannedFeatures: [
      "App Store·Google Play 출시, 설정 화면 하단 비개인화 배너 및 1회 평생 광고 제거(cueprompt_remove_ads → ad_free).",
      "App Store / Google Play release with Settings non-personalized banner and one-time ad removal (cueprompt_remove_ads → ad_free).",
    ],
    userDuties: [
      "이용자는 대본 내용의 저작권·기밀 유지에 유의해야 하며, 평문 JSON 백업 파일의 공유 대상과 교체 복원(기존 대본 덮어쓰기) 여부를 사전에 확인해야 합니다.",
      "You are responsible for script copyrights and confidentiality, choosing safe locations for plain-text JSON backups, and confirming before a JSON import replaces existing scripts.",
    ],
    prohibitedConduct: [
      "타인의 저작권 대본을 무단 복제·유포하거나 CuePrompt에 영상·음성 녹화 기능이 있다고 허위로 안내하는 행위를 금지합니다.",
      "Infringing third-party script copyrights or falsely representing CuePrompt as an audio/video recorder is prohibited.",
    ],
    ugcRule: [
      "이용자가 작성한 대본과 연출 큐의 저작권 및 관리 책임은 전적으로 이용자에게 있으며 회사 서버로 전송되지 않습니다.",
      "You retain all copyrights and responsibility for your scripts and cues; nothing is uploaded to SANDA servers.",
    ],
    storageEngine: [
      "대본과 설정은 기기 내 SQLite 데이터베이스에 저장됩니다. JSON 백업에는 대본 원문이 평문으로 담기며, JSON 불러오기에서 교체를 확인하면 현재 대본 보관함과 설정이 덮어씌워집니다.",
      "Scripts and settings stay in on-device SQLite. JSON backups store scripts in plain text, and confirming a JSON import replaces your current library and settings.",
    ],
    domainSpecialTitle: ["무녹화 프롬프터·평문 대본 백업 고지", "No-Recording Teleprompter & Plain-Text Script Notice"],
    domainSpecialClauses: [
      ["카메라·마이크 미사용: CuePrompt는 카메라와 마이크 권한을 사용하지 않으며 영상이나 음성을 녹화·녹음하지 않습니다. 화면의 ‘ON AIR’ 표시는 대본이 스크롤 중임을 나타낼 뿐 송출·녹화 표시가 아닙니다.",
        "No camera or microphone: CuePrompt records no video or audio. “ON AIR” solely indicates that the script is scrolling, not live broadcasting or recording."],
      ["예상 읽기 시간 참고 및 덮어쓰기 유의: 예상 시간은 WPM과 정지 큐 기준 추정치이며 실제 발표 시간과 다를 수 있습니다. JSON 교체 복원 전 기존 대본을 먼저 백업하세요.",
        "Pacing estimates & overwrite warning: Reading time is an estimate based on WPM and pauses; back up existing scripts before confirming a JSON replacement import."],
    ],
  },

  // ─── SOCIAL / MATCHING (1) ───
  highland: {
    slug: "highland",
    domain: "social",
    version: "v1.1.0",
    revisions: upgradedRevisions("2026-11-06", "2026-11-06", "하이랜드 사전 가입 신청 이용약관 최초 작성", "Initial Highland pre-registration terms published"),
    releaseStatus: [
      "현재 무료 사전 가입 신청 및 운영진 심사 단계입니다. 정식 오픈 전까지 프로필 탐색·호감·매칭·대화 및 유료 결제는 제공하지 않습니다.",
      "Currently in the free pre-registration and admission review stage; profile browsing, likes, matching, chat, and paid billing are not active until official launch.",
    ],
    billingModel: "social_membership_planned",
    npaOnly: false,
    isAdultOnly: true,
    supportEmailExtra: "highland.official.kr@gmail.com",
    purpose: [
      "이 약관은 주식회사 산다가 운영하는 하이랜드(Highland)의 사전 가입 신청·운영진 심사·배지 인증, 신청 상태 관리 및 향후 정식 오픈 시 제공되는 프리미엄 소개팅·프라이빗 소셜 클럽 이용 조건을 정합니다.",
      "These Terms govern pre-registration, admission review, badge verification, application management, and planned launch conditions for Highland, a curated dating and private social club operated by SANDA INC.",
    ],
    keyTerms: [
      "‘사전 가입 신청’이란 만 19세 이상 성인이 이메일 인증 후 프로필·본인 사진·선택 배지 증빙을 제출해 심사를 받는 절차를, ‘가입 배지’란 매력·직업·학력·사업·전문 자격·소득·자산 등 운영진이 실제 인증하는 항목을, ‘Founding 100’이란 최초로 실제 승인된 100명에게 부여되는 배지·우선 초청 자격을 말합니다.",
      "“Pre-Registration” means email-verified application with profile, personal photos, and optional badge documents by adults aged 19+; “Verification Badges” means operator-verified profile credentials; “Founding 100” means the permanent badge and first-gathering priority invite eligibility granted to the first 100 actually approved members.",
    ],
    liveFeatures: [
      "웹 기반 이메일 인증 및 기기 간 신청 이어하기, 프로필·본인 사진·선택 가입 배지 증빙 제출, 운영진 심사·보완 요청 확인, 승인 전 신청 철회, 신고·이의제기 접수.",
      "Web email verification and cross-device application continuity, profile/photo/badge document submission, operator review and document-request tracking, pre-approval withdrawal, and safety reporting/appeals.",
    ],
    plannedFeatures: [
      "정식 오픈 후 프로필 탐색·호감·매칭·대화, 프라이빗 소셜 모임, 멤버십 요금제(Free 월 0원, Club 월 49,000원, Select 월 129,000원) 및 선택 토큰 상품(현재 미개시·미과금). 호텔·레스토랑 제휴와 연말 행사는 확정 공지 전까지 보장 혜택이 아닙니다.",
      "Post-launch profile discovery, likes, matching, messaging, private social gatherings, planned memberships (Free KRW 0, Club KRW 49,000/mo, Select KRW 129,000/mo), and token items (not yet active or billed). Partner venues and seasonal events are not guaranteed until formally announced.",
    ],
    userDuties: [
      "신청자는 현재 서울 지역에서 활동하는 만 19세 이상 본인이어야 하며, 진실한 정보와 본인 사진 및 제출 권리가 있는 증빙 자료만 제공해야 합니다. 향후 정식 오픈 및 오프라인 모임에서도 상호 존중과 안전 수칙을 준수해야 합니다.",
      "Applicants must be adults aged 19+ active in the Seoul area (for the current cohort) submitting truthful information, their own photos, and documents they have the right to submit, and must follow mutual respect and safety rules online and offline.",
    ],
    prohibitedConduct: [
      "미성년자(만 19세 미만) 신청·이용, 타인 사칭, 사진·증빙 도용 및 위변조, 성희롱·스토킹·괴롭힘·혐오·폭력적 언행, 금전 요구·투자 권유·상업적 스팸, 타 회원 프로필·사진의 무단 캡처·유출을 엄격히 금지합니다.",
      "Under-19 access, impersonation, stolen or forged photos/documents, harassment, stalking, hate speech, financial solicitation or scams, and unauthorized capture or redistribution of member profiles/photos are strictly prohibited.",
    ],
    ugcRule: [
      "이용자가 제출한 프로필·사진·증빙 자료의 권리는 이용자에게 있으며, 회사는 이를 신청 관리와 심사 목적 범위에서만 이용합니다. 제출만으로 광고·홍보에 쓰거나 다른 신청자에게 공개하지 않으며, 정식 오픈 시 프로필 공개나 홍보 활용에는 별도 안내와 동의 절차를 적용합니다.",
      "You retain ownership of submitted profiles, photos, and documents. Highland uses them strictly for application management and screening — never for advertising or sharing with other applicants without separate notice and consent.",
    ],
    storageEngine: [
      "이메일 인증, 신청서, 사진·증빙 자료와 심사 이력은 하이랜드 서버에 안전하게 저장·관리됩니다. 승인 전에는 신청 페이지에서 직접 철회할 수 있고, 승인 후 탈퇴·계정 및 자료 삭제는 highland.official.kr@gmail.com 또는 official.sanda.kr@gmail.com으로 요청할 수 있습니다. 상세 보유 기간은 개인정보 처리방침에 따릅니다.",
      "Applications, photos, verification documents, and review records are stored on Highland servers under the retention schedule in the Privacy Policy. Withdraw pre-approval on the application page, or email highland.official.kr@gmail.com / official.sanda.kr@gmail.com for post-approval account and data deletion.",
    ],
    domainSpecialTitle: ["성인 전용(19+)·가입 심사·24시간 유해 콘텐츠 대응 및 모임 안전 고지", "19+ Adult-Only, Admission Screening, 24h UGC Safety & Gathering Notice"],
    domainSpecialClauses: [
      ["가입 심사·배지 인증 및 승인 재량: 계정 생성·자료 업로드·초대 코드·예정 구독만으로 승인이 보장되지 않으며, 본인·만 19세 이상 연령 및 신청 배지 1개 이상 실제 인증을 충족해야 합니다. 중대한 제재·계정 정지는 서로 다른 관리자 2명이 교차 검토하며 통지 후 30일 이내 이의제기(검토 목표 72시간)를 보장합니다.",
        "Admission screening & dual-admin appeals: Uploading documents, invite codes, or planned plans never guarantee approval; identity, 19+ age, and at least one verified badge are required. Major sanctions undergo dual-admin review with a 30-day appeal window (72-hour target review)."],
      ["인앱 신고·차단 및 신고 접수 후 24시간 이내 유해 콘텐츠 대응(운영 안전 기준 · Apple 1.2 / Google Play 아동 안전 반영): 정식 오픈 시 인앱 신고·차단 및 콘텐츠 필터를 제공하며, 유해 콘텐츠·괴롭힘·아동 안전 위반 신고는 신고 접수 후 24시간 이내에 검토 및 삭제·이용 정지 등 필요한 조치를 이행하는 것을 운영 원칙으로 하고 미성년자 이용을 원천 차단합니다.",
        "In-app report/block & 24h UGC response commitment (aligning with Apple 1.2 / Google Play Child Safety): At launch, Highland provides content filtering and in-app reporting/blocking, committing to review and enforce removal or account ejection within 24 hours of receipt of a report for harmful, abusive, or policy-violating content, and strictly prohibiting minors (under 19)."],
      ["이용자 간 분쟁 및 오프라인 모임 안전: 회사는 이용자 간 개인적 만남·대화의 진실성이나 결과를 보증하지 않으며, 오프라인 모임의 참가비·정원·안전 및 취소 조건은 행사별 별도 안내를 따릅니다(다만 회사의 고의·중과실 책임은 법령상 면제되지 않습니다).",
        "Member interactions & offline gatherings: SANDA does not guarantee outcomes of member interactions; offline gathering fees, capacity, safety rules, and cancellation terms are governed by separate per-event notices (without limiting SANDA's statutory liability for willful misconduct or gross negligence)."],
    ],
  },
};
