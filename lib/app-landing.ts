/**
 * KO / EN / JA landing content for SANDA apps (app hubs, detail pages, JSON-LD, llms.txt).
 * Facts follow lib/app-policy-registry.ts and the ops monetization ledger (2026-12-22).
 * Rules: no store-availability claim for unreleased apps, no invented numbers, competitor columns
 * describe common structures ("often"), never a named product's current terms.
 */
import { absoluteUrl } from "@/lib/site";

export type Tri = readonly [ko: string, en: string, ja: string];
export type Lang = "ko" | "en" | "ja";
export const langs: readonly Lang[] = ["ko", "en", "ja"];
export const li = (lang: Lang) => (lang === "ko" ? 0 : lang === "en" ? 1 : 2);
export const tr = (text: Tri, lang: Lang) => text[li(lang)];

/** dev: in development · prestore: store release in preparation · apk: Android APK on this site · web: usable on the web now */
export type Status = "dev" | "prestore" | "apk" | "web";
/** two: free + one-time ad removal · three: two + sharing subscription not yet sold · lifetime: free + one-time Pro · free: no ads, no purchases */
export type Model = "two" | "three" | "lifetime" | "free";
type Badge = keyof typeof badges;

export type Landing = {
  slug: string;
  bundleId?: string;
  name: Tri;
  category: Tri;
  schemaCategory: string;
  h1: Tri;
  summary: Tri;
  badges: Badge[];
  features: { t: Tri; d: Tri }[];
  vs: Tri;
  compare: { k: Tri; us: Tri; them: Tri }[];
  faq: { q: Tri; a: Tri }[];
  status: Status;
  model: Model;
  npa?: boolean;
  /** Satellite tool on sanda-tools-hub (EN /tools/x/, KO /ko/tools/x/, JA /ja/tools/x/). */
  tool?: { slug: string; name: Tri };
  /** Comparison guide on sanda-tools-hub (/alternatives/x/). */
  guide?: string;
  apk?: string;
  web?: string;
  /** Search phrases this page answers (llms.txt and keywords). */
  queries: string[];
};

export const TOOLS_HUB = "https://sanda-kr.github.io/sanda-tools-hub/";
export const toolsHubHome = (lang: Lang) => TOOLS_HUB + (lang === "en" ? "" : lang + "/");
export const toolUrl = (lang: Lang, slug: string) => TOOLS_HUB + (lang === "en" ? "" : lang + "/") + "tools/" + slug + "/";
export const guideUrl = (lang: Lang, slug: string) => TOOLS_HUB + (lang === "en" ? "" : lang + "/") + "alternatives/" + slug + "/";
export const hubPath = (lang: Lang) => (lang === "ko" ? "" : "/" + lang) + "/apps/";
export const appPath = (lang: Lang, slug: string) => hubPath(lang) + slug + "/";

export const badges = {
  offline: ["100% 오프라인", "100% Offline", "100%オフライン"],
  noAccount: ["계정 불필요", "No Account Required", "アカウント不要"],
  oneTime: ["한 번 구매로 광고 제거", "Fair One-Time Ad Removal", "買い切りで広告削除"],
  npa: ["비개인화 광고만", "Non-Personalized Ads Only", "非パーソナライズ広告のみ"],
  noAds: ["광고·결제 없음", "No Ads, No Purchases", "広告・課金なし"],
  onDevice: ["기기 안에서 처리", "Processed On-Device", "端末内で処理"],
  noRecording: ["녹음·전송 없음", "No Recording, No Uploads", "録音・送信なし"],
  encrypted: ["암호화 저장", "Encrypted Storage", "暗号化保存"],
  offlinePlay: ["받은 뒤 오프라인 재생", "Offline Playback", "保存後はオフライン再生"],
  noRelay: ["중계 서버 없음", "No Relay Server", "中継サーバーなし"],
  web: ["설치 없이 브라우저에서", "Works in Your Browser", "ブラウザで使える"],
  noSocialLogin: ["SNS 로그인 불필요", "No Social Login", "SNSログイン不要"],
  lifetime: ["Pro 평생 1회 구매", "One-Time Pro Lifetime", "Proは買い切り"],
} satisfies Record<string, Tri>;

export const statusText: Record<Status, Tri> = {
  dev: ["개발 중 · App Store / Google Play 출시 예정", "In development · Coming to the App Store and Google Play", "開発中・App Store / Google Playで配信予定"],
  prestore: ["출시 준비 중 · App Store / Google Play 출시 예정", "Preparing for release · Coming to the App Store and Google Play", "リリース準備中・App Store / Google Playで配信予定"],
  apk: ["Android APK 직접 설치 가능 · 스토어 출시 예정", "Android APK available here · App stores coming later", "Android APKを直接配布中・ストア配信予定"],
  web: ["웹에서 바로 사용 · 모바일 앱 개발 중", "Available on the web now · Mobile app in development", "Webですぐ使える・モバイルアプリ開発中"],
};

export const modelText: Record<Model, Tri> = {
  two: ["무료로 사용할 수 있고, 스토어 출시 빌드에 표시되는 광고는 한 번 구매(ad_free)로 영구히 없앨 수 있습니다. 구독은 없습니다.",
    "Free to use. Ads in store builds can be removed permanently with a single one-time purchase (ad_free). There is no subscription.",
    "無料で使えます。ストア版の広告は一度の買い切り購入(ad_free)でずっと非表示にできます。サブスクリプションはありません。"],
  three: ["무료로 사용할 수 있고, 광고는 한 번 구매(ad_free)로 영구히 없앨 수 있습니다. 여러 기기·가족 연결 같은 공유 기능용 구독은 그 기능이 준비되어 따로 안내하기 전에는 판매하지 않습니다.",
    "Free to use, and ads can be removed permanently with a one-time purchase (ad_free). An optional subscription for multi-device or family sharing will not be sold until that feature is ready and announced.",
    "無料で使え、広告は買い切り購入(ad_free)で非表示にできます。複数端末・家族共有向けのサブスクリプションは、その機能が完成して告知するまで販売しません。"],
  lifetime: ["핵심 분석은 무료입니다. 광고 제거와 장기 추이·CSV 내보내기는 한 번 구매하는 Pro 평생권(pro_lifetime)으로 제공하며, 구독은 없습니다.",
    "Core analysis is free. Ad removal, long-term trends and CSV export come with a one-time Pro lifetime purchase (pro_lifetime). There is no subscription.",
    "基本の分析は無料です。広告削除と長期推移・CSV書き出しは買い切りのPro永久ライセンス(pro_lifetime)で提供し、サブスクリプションはありません。"],
  free: ["광고와 인앱 결제가 없습니다.", "There are no ads and no in-app purchases.", "広告もアプリ内課金もありません。"],
};

const T = (ko: string, en: string, ja: string): Tri => [ko, en, ja];
const f = (t: Tri, d: Tri) => ({ t, d });
const row = (k: Tri, us: Tri, them: Tri) => ({ k, us, them });
const q = (qq: Tri, a: Tri) => ({ q: qq, a });

const ACCOUNT_ROW = (them: Tri) => row(T("계정", "Account", "アカウント"), T("가입·로그인 없음", "No sign-up or login", "登録・ログイン不要"), them);
const STORAGE_ROW = (us: Tri, them: Tri) => row(T("기록 저장 위치", "Where records live", "記録の保存先"), us, them);
const PRICE_ROW = (us: Tri, them: Tri) => row(T("요금 구조", "Pricing", "料金体系"), us, them);
const ONE_TIME: Tri = T("무료 + 광고 제거 1회 구매", "Free + one-time ad removal", "無料+広告削除の買い切り");
const ON_DEVICE: Tri = T("기기 안 데이터베이스", "On-device database", "端末内のデータベース");

function offlineUtility(slug: string, name: string): Pick<Landing, "slug" | "bundleId" | "name" | "status" | "model" | "badges" | "npa"> {
  return {
    slug, bundleId: "kr.sanda." + slug, name: T(name, name, name),
    status: "dev", model: "two", npa: true, badges: ["offline", "noAccount", "npa", "oneTime"],
  };
}

const utilityComparison = (detail: ReturnType<typeof row>) => [
  ACCOUNT_ROW(T("동기화 시 계정이 필요할 수 있음", "Sync may require an account", "同期にアカウントが必要な場合がある")),
  detail,
  PRICE_ROW(ONE_TIME, T("월간 또는 연간 구독", "Monthly or annual subscription", "月額・年額プラン")),
];

export const landings: readonly Landing[] = [
  {
    slug: "fastwell", name: T("FastWell", "FastWell", "FastWell"),
    category: T("간헐적 단식·수분 기록", "Intermittent fasting & hydration", "間欠的断食・水分記録"), schemaCategory: "HealthApplication",
    h1: T("계정도 구독도 없이, 단식과 수분을 한 앱에서 기록하세요",
      "Track intermittent fasting and hydration offline — no account, no subscription",
      "アカウントもサブスクもなし。断食と水分補給をひとつのアプリで記録"),
    summary: T("16:8·18:6·OMAD 단식 타이머와 음료별 수분 환산 계수를 함께 쓰는 오프라인 앱입니다. 지난 시작·종료 시각 수정도 무료이며, 모든 기록은 기기 안에만 저장됩니다.",
      "An offline app that combines a 16:8, 18:6 or OMAD fasting timer with beverage-specific hydration factors. Editing past start and end times is free, and every record stays on your device.",
      "16:8・18:6・OMADの断食タイマーと、飲み物ごとの水分換算係数を組み合わせたオフラインアプリです。過去の開始・終了時刻の修正も無料で、記録はすべて端末内に保存されます。"),
    badges: ["offline", "noAccount", "oneTime"],
    features: [
      f(T("원탭 단식 타이머", "One-tap fasting timer", "ワンタップ断食タイマー"),
        T("14:10부터 OMAD, 직접 정한 시간까지. 진행 링과 대사 단계 안내(일반 참고 정보)를 함께 보여 줍니다.", "From 14:10 to OMAD or custom hours, with a progress ring and general metabolic-stage guidance.", "14:10からOMAD、カスタム時間まで。進行リングと代謝ステージの一般的な目安を表示します。")),
      f(T("지난 시각 무료 수정", "Edit past times for free", "過去の時刻を無料で修正"),
        T("깜빡하고 늦게 눌렀어도 시작·종료 시각을 고쳐 정확한 기록을 남길 수 있습니다.", "Forgot to tap start? Fix start and end times so your history stays accurate.", "押し忘れても開始・終了時刻を直して、正確な記録を残せます。")),
      f(T("음료별 수분 환산", "Beverage hydration factors", "飲み物別の水分換算"),
        T("물·탄산수·차·커피·우유 등 음료마다 다른 계수로 실제 수분량을 계산하고, 단식을 깨는 음료는 미리 알려 줍니다.", "Water, sparkling water, tea, coffee, milk and more each count differently, and drinks that break a fast are flagged before you log them.", "水・炭酸水・お茶・コーヒー・牛乳など飲み物ごとの係数で実際の水分量を計算し、断食を中断する飲み物は事前に知らせます。")),
      f(T("달력·스트릭·내보내기", "Calendar, streaks and export", "カレンダー・連続記録・書き出し"),
        T("월간 달력과 연속 기록, 7·30일 평균을 보고 JSON 백업·CSV로 내보낼 수 있습니다.", "See a monthly calendar, streaks and 7/30-day averages, and export JSON backups or CSV.", "月間カレンダー、連続記録、7日・30日平均を確認し、JSONバックアップやCSVで書き出せます。")),
    ],
    vs: T("흔한 구독형 단식 앱", "Typical subscription fasting apps", "一般的なサブスク型断食アプリ"),
    compare: [
      ACCOUNT_ROW(T("가입을 요구하는 경우가 많음", "Often require sign-up", "登録が必要な場合が多い")),
      row(T("지난 시각 수정·수분 기록", "Past-time edits & hydration", "過去時刻の修正・水分記録"), T("무료, 한 앱에서", "Free, in one app", "無料・ひとつのアプリで"), T("유료 잠금이거나 별도 앱인 경우가 있음", "Sometimes paywalled or in a separate app", "有料機能や別アプリの場合がある")),
      PRICE_ROW(ONE_TIME, T("월·연 구독 중심인 경우가 많음", "Often built around monthly or yearly plans", "月額・年額プラン中心の場合が多い")),
    ],
    faq: [
      q(T("계정 없이 오프라인으로 쓰는 단식 앱이 있나요?", "Is there an offline fasting app that doesn't need an account?", "アカウント不要でオフラインで使える断食アプリはありますか?"),
        T("FastWell은 가입·로그인이 없고 단식·수분 기록을 기기 안의 데이터베이스에만 저장합니다. 타이머와 기록은 인터넷 없이 동작합니다.", "Yes. FastWell has no sign-up or login and keeps fasting and hydration records only in an on-device database. The timer and logs work without internet.", "FastWellは登録・ログインがなく、断食と水分の記録を端末内のデータベースにだけ保存します。タイマーと記録はインターネットなしで動作します。")),
      q(T("블랙커피나 우유를 마시면 단식이 깨지나요?", "Does black coffee or milk break a fast in FastWell?", "ブラックコーヒーや牛乳で断食は中断されますか?"),
        T("FastWell은 블랙커피·물·탄산수·차는 단식 유지로, 우유·주스·탄산음료는 단식 해제로 표시하고 기록 전에 확인합니다. 의학적 조언이 아닌 일반 기준이며, 건강 상태에 맞는 판단은 의료 전문가와 상의하세요.", "FastWell treats black coffee, water, sparkling water and tea as fast-friendly, and marks milk, juice and soda as fast-breaking with a confirmation before logging. This is a general rule of thumb, not medical advice.", "FastWellではブラックコーヒー・水・炭酸水・お茶は断食継続、牛乳・ジュース・炭酸飲料は断食中断として表示し、記録前に確認します。一般的な目安であり、医学的な助言ではありません。")),
    ],
    status: "dev", model: "two",
    tool: { slug: "fasting-calculator", name: T("단식 창·수분 계산기", "Fasting window & hydration calculator", "断食時間・水分計算ツール") },
    guide: "zero-fasting-offline-alternative",
    queries: ["no account offline fasting app", "16:8 fasting timer without subscription", "intermittent fasting app with water tracker", "오프라인 단식 앱", "断食 アプリ オフライン"],
  },
  {
    slug: "dosedock", name: T("DoseDock", "DoseDock", "DoseDock"),
    category: T("복약·영양제 알림", "Medication & supplement reminders", "服薬・サプリのリマインダー"), schemaCategory: "HealthApplication",
    h1: T("약과 영양제를 개수 제한 없이, 오프라인으로 챙기세요",
      "An offline pill reminder with unlimited medications — no subscription, no account",
      "薬とサプリを数の制限なく、オフラインで管理"),
    summary: T("처방약·영양제를 개수 제한 없이 등록하고, 복용 체크와 재고 차감, 리필 임박 알림을 기기 안에서 처리합니다. 잠금 화면에는 약 이름을 숨기며 복약 정보는 광고에 쓰지 않습니다.",
      "Register as many prescriptions and supplements as you need. Dose check-offs, stock tracking and refill warnings are handled on your device, the lock screen hides medication names, and health data is never used for ads.",
      "処方薬もサプリも数の制限なく登録でき、服用チェック・在庫の自動減算・補充アラートを端末内で処理します。ロック画面では薬の名前を隠し、服薬情報を広告に使いません。"),
    badges: ["offline", "noAccount", "npa", "oneTime"],
    features: [
      f(T("하루 복용 타임라인", "Daily dose timeline", "1日の服用タイムライン"),
        T("아침·점심·저녁·취침 전으로 나눠 원탭으로 복용·미룸·건너뜀을 기록하고 되돌릴 수 있습니다.", "Morning, noon, evening and bedtime slots with one-tap Taken, Snooze or Skip — and undo.", "朝・昼・夜・就寝前に分けて、ワンタップで服用・スヌーズ・スキップを記録し、取り消しもできます。")),
      f(T("무제한 약통과 재고", "Unlimited cabinet with stock", "無制限の薬箱と在庫管理"),
        T("식전·식후·공복 배지와 주의 메모를 붙이고, 복용하면 재고가 자동으로 줄어듭니다.", "Add meal-timing badges and caution notes; stock decreases automatically as you take doses.", "食前・食後・空腹時のバッジと注意メモを付け、服用すると在庫が自動で減ります。")),
      f(T("리필 임박 경고", "Refill warnings", "補充アラート"),
        T("하루 복용량으로 남은 일수를 계산해 설정한 기준일 안에 들어오면 알려 줍니다.", "Remaining days are calculated from your daily dose, with a warning when you reach your refill threshold.", "1日の服用量から残り日数を計算し、設定した日数を下回ると知らせます。")),
      f(T("의사·보호자용 리포트", "Reports for doctors and caregivers", "医師・家族向けレポート"),
        T("7·30일 복용률과 약별 기록을 CSV나 인쇄용 요약으로 내보냅니다. 진단·처방을 대신하지 않습니다.", "Export 7/30-day adherence and per-medication history as CSV or a printable summary. Not a substitute for medical advice.", "7日・30日の服用率と薬ごとの記録をCSVや印刷用サマリーで書き出せます。診断・処方の代わりにはなりません。")),
    ],
    vs: T("약 개수 제한·구독형 복약 앱", "Pill apps with medication limits or subscriptions", "薬の数に制限があるサブスク型服薬アプリ"),
    compare: [
      row(T("등록 가능한 약 수", "Medications you can add", "登録できる薬の数"), T("제한 없음", "Unlimited", "無制限"), T("무료 플랜에서 제한하는 경우가 있음", "Sometimes limited on free plans", "無料プランでは制限がある場合がある")),
      STORAGE_ROW(T("기기 안 데이터베이스, 잠금 화면 약 이름 숨김", "On-device database; names hidden on the lock screen", "端末内データベース、ロック画面で薬名を非表示"), T("계정·클라우드 동기화 기반인 경우가 많음", "Often account- and cloud-based", "アカウント・クラウド同期前提の場合が多い")),
      PRICE_ROW(T("무료 + 광고 제거 1회 구매(비개인화 광고)", "Free + one-time ad removal (non-personalized ads)", "無料+広告削除の買い切り(非パーソナライズ広告)"), T("프리미엄 구독을 권하는 경우가 많음", "Often push a premium subscription", "プレミアムのサブスクを勧める場合が多い")),
    ],
    faq: [
      q(T("구독 없이 쓰는 오프라인 복약 알림 앱이 있나요?", "Is there an offline pill reminder with no subscription?", "サブスクなしで使えるオフラインの服薬リマインダーはありますか?"),
        T("DoseDock은 약을 개수 제한 없이 등록하고 알림·재고·리필 경고를 기기 안에서 처리합니다. 구독은 없고, 광고는 한 번 구매로 없앨 수 있습니다.", "Yes. DoseDock lets you add unlimited medications and handles reminders, stock and refill warnings on the device. There is no subscription, and ads can be removed with one purchase.", "DoseDockは薬を無制限に登録でき、通知・在庫・補充アラートを端末内で処理します。サブスクはなく、広告は買い切りで消せます。")),
      q(T("복약 기록이 광고 회사로 전송되나요?", "Are my medication records shared with advertisers?", "服薬記録が広告会社に送られることはありますか?"),
        T("아니요. 약 이름·용량·복용 기록은 광고나 분석 도구로 보내지 않습니다. 광고는 설정 화면의 비개인화 배너 한 곳에만 표시합니다.", "No. Medication names, doses and logs are never sent to ad or analytics tools. Ads appear only as one non-personalized banner on the Settings screen.", "いいえ。薬の名前・用量・服用記録は広告や分析ツールに送りません。広告は設定画面の非パーソナライズバナー1か所だけです。")),
    ],
    status: "dev", model: "two", npa: true,
    tool: { slug: "pill-refill-calculator", name: T("약 리필 날짜 계산기", "Pill refill date calculator", "薬の補充日計算ツール") },
    guide: "medisafe-offline-alternative",
    queries: ["offline pill reminder no subscription", "medication reminder app unlimited medications", "supplement refill reminder app", "복약 알림 앱 오프라인", "服薬 リマインダー アプリ"],
  },
  {
    slug: "tunebeat", name: T("TuneBeat", "TuneBeat", "TuneBeat"),
    category: T("악기 튜너·메트로놈", "Instrument tuner & metronome", "楽器チューナー・メトロノーム"), schemaCategory: "MultimediaApplication",
    h1: T("유료 잠금 없는 크로매틱 튜너와 메트로놈",
      "A free chromatic tuner and metronome that works offline — every tuning unlocked",
      "有料ロックなしのクロマチックチューナーとメトロノーム"),
    summary: T("기타·베이스·우쿨렐레·바이올린과 변칙 튜닝을 잠금 없이 제공하고, 마이크 소리는 기기 안에서만 분석합니다. 녹음하거나 서버로 보내지 않습니다.",
      "Guitar, bass, ukulele, violin and alternate tunings are all included, and microphone input is analyzed only on your device — never recorded or uploaded.",
      "ギター・ベース・ウクレレ・バイオリンと変則チューニングをすべて開放。マイクの音は端末内だけで解析し、録音もサーバー送信もしません。"),
    badges: ["offline", "noRecording", "oneTime"],
    features: [
      f(T("센트 단위 크로매틱 튜너", "Cent-accurate chromatic tuner", "セント単位のクロマチックチューナー"),
        T("음이름·옥타브·Hz·센트를 큰 미터로 보여 주고 A4 기준음을 415~466Hz로 맞출 수 있습니다.", "Note, octave, Hz and cents on a large meter, with A4 calibration from 415 to 466 Hz.", "音名・オクターブ・Hz・セントを大きなメーターで表示し、A4を415〜466Hzで調整できます。")),
      f(T("변칙 튜닝 프리셋", "Alternate tuning presets", "変則チューニングのプリセット"),
        T("Drop D, DADGAD, Open G, 반음 내림, 7현, 베이스, 우쿨렐레, 바이올린까지 기본 제공합니다.", "Drop D, DADGAD, Open G, half-step down, 7-string, bass, ukulele and violin are built in.", "Drop D、DADGAD、Open G、半音下げ、7弦、ベース、ウクレレ、バイオリンを標準搭載。")),
      f(T("귀로 맞추는 기준음", "Reference tones by ear", "耳で合わせる基準音"),
        T("현 버튼을 누르면 기기에서 합성한 기준음을 들려줘 마이크 없이도 튜닝할 수 있습니다.", "Tap a string to hear a tone synthesized on the device, so you can tune without the microphone.", "弦ボタンを押すと端末で合成した基準音が鳴り、マイクなしでもチューニングできます。")),
      f(T("메트로놈·세트리스트", "Metronome and setlists", "メトロノーム・セットリスト"),
        T("30~260 BPM, 다양한 박자표와 세분화, 탭 템포, 곡별 BPM·튜닝 세트리스트를 저장합니다.", "30–260 BPM, many time signatures and subdivisions, tap tempo, and per-song setlists with BPM and tuning.", "30〜260 BPM、多彩な拍子と細分化、タップテンポ、曲ごとのBPM・チューニングをセットリストに保存。")),
    ],
    vs: T("유료 잠금 튜너 앱", "Tuner apps with paywalled tunings", "有料ロック型チューナーアプリ"),
    compare: [
      row(T("변칙 튜닝·크로매틱 모드", "Alternate tunings & chromatic mode", "変則チューニング・クロマチック"), T("모두 무료", "All free", "すべて無料"), T("일부를 유료로 잠그는 경우가 있음", "Sometimes partly paywalled", "一部が有料の場合がある")),
      row(T("마이크 소리", "Microphone audio", "マイク音声"), T("기기 안 실시간 분석, 녹음·전송 없음", "Analyzed live on-device; never recorded or uploaded", "端末内でリアルタイム解析、録音・送信なし"), T("앱마다 다름", "Varies by app", "アプリにより異なる")),
      PRICE_ROW(ONE_TIME, T("구독을 권하는 경우가 많음", "Often push a subscription", "サブスクを勧める場合が多い")),
    ],
    faq: [
      q(T("오프라인에서 쓰는 무료 크로매틱 기타 튜너가 있나요?", "Is there a free chromatic guitar tuner that works offline?", "オフラインで使える無料のクロマチックギターチューナーはありますか?"),
        T("TuneBeat은 인터넷 없이 동작하는 크로매틱 튜너로, 변칙 튜닝 프리셋과 메트로놈을 잠금 없이 제공합니다.", "Yes. TuneBeat is a chromatic tuner that works without internet and includes alternate tuning presets and a metronome with nothing paywalled.", "TuneBeatはインターネットなしで動くクロマチックチューナーで、変則チューニングとメトロノームをロックなしで提供します。")),
      q(T("튜너가 내 소리를 녹음하나요?", "Does the tuner record my audio?", "チューナーは音を録音しますか?"),
        T("아니요. 마이크 입력은 음높이 계산에만 실시간으로 쓰고, 녹음 파일을 만들거나 서버로 보내지 않습니다.", "No. Microphone input is used in real time only to calculate pitch; no recordings are made and nothing is uploaded.", "いいえ。マイク入力は音程の計算にリアルタイムで使うだけで、録音ファイルは作らず、サーバーにも送りません。")),
    ],
    status: "dev", model: "two",
    tool: { slug: "tuner-tone-metronome", name: T("기준음·탭 템포 메트로놈", "Reference tone & tap-tempo metronome", "基準音・タップテンポメトロノーム") },
    guide: "guitartuna-offline-alternative",
    queries: ["free chromatic guitar tuner offline", "tuner app no subscription", "drop d tuner app free", "기타 튜너 앱 무료", "チューナー アプリ 無料 オフライン"],
  },
  {
    slug: "malsseum-yeobaek", name: T("말씀여백", "Malsseum Yeobaek", "マルスム・ヨベク"),
    category: T("성경과 묵상 일기", "Korean Bible & devotional journal", "韓国語聖書と黙想日記"), schemaCategory: "LifestyleApplication",
    h1: T("오프라인 성경 읽기와 묵상 일기를 한곳에",
      "A Korean Bible meditation diary that works offline, with encrypted journaling",
      "オフラインで読める韓国語聖書と黙想日記"),
    summary: T("개역한글 성경 본문을 앱에 담아 인터넷 없이 읽고, 묵상·감사·기도와 응답을 암호화된 기기 저장소에 남깁니다. 성경 읽기와 일기 작성 중에는 광고가 없습니다.",
      "The Korean Revised Version (1961) is bundled for offline reading, and your meditations, gratitude, prayers and answers are kept in encrypted on-device storage. No ads appear while you read or write.",
      "韓国語聖書(개역한글, 1961)をアプリに収録してオフラインで読め、黙想・感謝・祈りとその応答を暗号化された端末内に保存します。聖書を読む間と日記を書く間は広告が出ません。"),
    badges: ["offline", "encrypted", "npa"],
    features: [
      f(T("오프라인 성경 본문", "Offline Bible text", "オフライン聖書"),
        T("성경전서 개역한글판(대한성서공회 1961)을 앱에 포함해 어디서나 읽을 수 있습니다.", "The Korean Revised Version (Korean Bible Society, 1961) is bundled so you can read anywhere.", "韓国語聖書 개역한글판(大韓聖書公会 1961)を収録し、どこでも読めます。")),
      f(T("묵상 일기", "Devotional journal", "黙想日記"),
        T("날짜와 본문, 감사, 실천 계획을 쓰고 구절을 연결해 둡니다.", "Write the date, passage, gratitude and an action plan, and link verses.", "日付と本文、感謝、実践計画を書き、聖句を紐づけます。")),
      f(T("기도와 응답 기록", "Prayers and answers", "祈りと応答の記録"),
        T("기도 제목과 응답을 남기고 회고로 돌아볼 수 있습니다.", "Keep prayer requests and answers, and look back with reflections.", "祈りの課題と応答を残し、振り返りができます。")),
      f(T("암호화 저장·잠금", "Encrypted storage and lock", "暗号化保存とロック"),
        T("기록은 SQLCipher로 암호화하고, 생체 인증 잠금과 비밀번호 백업을 지원합니다.", "Records are encrypted with SQLCipher, with biometric lock and password-protected backups.", "記録はSQLCipherで暗号化し、生体認証ロックとパスワード付きバックアップに対応。")),
    ],
    vs: T("일반 성경·노트 앱", "Typical Bible and note apps", "一般的な聖書・ノートアプリ"),
    compare: [
      ACCOUNT_ROW(T("동기화를 위해 가입을 요구하는 경우가 있음", "Sometimes require an account to sync", "同期のため登録が必要な場合がある")),
      STORAGE_ROW(T("암호화된 기기 저장소(SQLCipher)", "Encrypted on-device storage (SQLCipher)", "暗号化された端末内(SQLCipher)"), T("암호화 여부가 앱마다 다름", "Encryption varies by app", "暗号化の有無はアプリによる")),
      row(T("광고 위치", "Where ads appear", "広告の位置"), T("‘오늘’ 화면 하단만, 하루 최대 2회, 비개인화", "Only the bottom of Today, at most twice a day, non-personalized", "「今日」画面の下部のみ、1日最大2回、非パーソナライズ"), T("앱마다 다름", "Varies by app", "アプリにより異なる")),
    ],
    faq: [
      q(T("오프라인으로 쓰는 한국어 성경 묵상 일기 앱이 있나요?", "Is there a Korean Bible meditation diary app that works offline?", "オフラインで使える韓国語の聖書黙想日記アプリはありますか?"),
        T("말씀여백은 개역한글 성경을 앱에 담아 인터넷 없이 읽고, 묵상 일기와 기도를 암호화해 기기에 저장합니다.", "Yes. Malsseum Yeobaek bundles the Korean Revised Version for offline reading and stores devotional entries and prayers encrypted on your device.", "マルスム・ヨベクは韓国語聖書を収録してオフラインで読め、黙想日記と祈りを暗号化して端末に保存します。")),
      q(T("어떤 성경 번역을 쓰나요?", "Which Bible translation does it use?", "どの聖書翻訳を使っていますか?"),
        T("성경전서 개역한글판(대한성서공회 1961)을 대한성서공회 안내에 따라 성명을 표시하고 본문을 변경하지 않고 사용합니다.", "The Korean Revised Version (성경전서 개역한글판), Korean Bible Society, 1961 — used unaltered with attribution.", "韓国語聖書 개역한글판(大韓聖書公会、1961)を、表記に従い本文を変更せずに使用しています。")),
    ],
    status: "prestore", model: "two", npa: true,
    guide: "offline-korean-bible-journal",
    queries: ["Korean Bible meditation diary", "offline Korean Bible app", "개역한글 성경 묵상 앱", "QT 일기 앱", "韓国語 聖書 アプリ"],
  },
  {
    slug: "sanda-ledger", name: T("산다가계부", "SANDA Ledger", "SANDA家計簿"),
    category: T("일상 가계부", "Personal budgeting", "家計簿"), schemaCategory: "FinanceApplication",
    h1: T("은행 연동 없이, 직접 쓰고 월말에 잔액을 맞추는 가계부",
      "A private budget app with no bank linking — log spending and reconcile at month end",
      "銀行連携なしで、自分で記録して月末に残高を合わせる家計簿"),
    summary: T("지출·수입을 직접 기록하고 현금 인출·계좌 이체를 두 계좌에 함께 반영하며, 월말에 실제 잔액과 차액을 확인합니다. 장부는 기기 안에만 저장됩니다.",
      "Log income and spending yourself, record cash withdrawals and transfers on both accounts, and compare your ledger with actual balances at month end. Everything stays on your device.",
      "支出と収入を自分で記録し、現金引き出しや口座間振替を両方の口座に反映、月末に実際の残高との差額を確認します。帳簿は端末内だけに保存されます。"),
    badges: ["offline", "noAccount", "oneTime"],
    features: [
      f(T("빠른 지출 입력", "Quick entry", "すばやい入力"), T("자주 쓰는 거래를 다시 불러와 몇 번의 탭으로 기록합니다.", "Reuse frequent transactions and log in a few taps.", "よく使う取引を呼び出し、数タップで記録します。")),
      f(T("계좌 간 이체", "Transfers between accounts", "口座間の振替"), T("현금 인출과 이체를 두 계좌에 동시에 반영합니다.", "Withdrawals and transfers update both accounts at once.", "引き出しと振替を2つの口座に同時に反映します。")),
      f(T("달력과 예산", "Calendar and budget", "カレンダーと予算"), T("하루 내역, 월 예산, 분류별 지출 비중을 확인합니다.", "See daily entries, a monthly budget and spending by category.", "日ごとの明細、月予算、カテゴリ別の支出割合を確認します。")),
      f(T("잔액 맞추기·검색", "Reconcile and search", "残高照合と検索"), T("실제 잔액을 입력해 차액을 찾고, 기간을 넘어 메모를 검색합니다.", "Enter real balances to find gaps, and search notes across any period.", "実際の残高を入力して差額を見つけ、期間をまたいでメモを検索します。")),
    ],
    vs: T("은행 연동형 가계부 앱", "Bank-linked budgeting apps", "銀行連携型の家計簿アプリ"),
    compare: [
      row(T("금융 계정 연결", "Bank credentials", "金融口座の連携"), T("필요 없음", "Not needed", "不要"), T("계좌 연동을 요구하는 경우가 많음", "Often require linking bank accounts", "口座連携が必要な場合が多い")),
      STORAGE_ROW(ON_DEVICE, T("클라우드 계정에 저장되는 경우가 많음", "Often stored in a cloud account", "クラウドアカウントに保存される場合が多い")),
      PRICE_ROW(ONE_TIME, T("구독 중심인 경우가 있음", "Sometimes subscription-based", "サブスク中心の場合がある")),
    ],
    faq: [
      q(T("은행 연동 없이 쓰는 오프라인 가계부가 있나요?", "Is there an offline budget app without bank linking?", "銀行連携なしで使えるオフライン家計簿はありますか?"),
        T("산다가계부는 금융 계정을 연결하지 않고 직접 입력한 장부를 기기 안에만 저장합니다. Android 1.1.0 APK를 이 홈페이지에서 받을 수 있습니다.", "Yes. SANDA Ledger never connects to bank accounts and stores the ledger you enter only on your device. The Android 1.1.0 APK is available from this website.", "SANDA家計簿は金融口座と連携せず、入力した帳簿を端末内だけに保存します。Android 1.1.0のAPKをこのサイトで配布しています。")),
      q(T("월말에 통장 잔액과 장부가 다르면 어떻게 하나요?", "What if my ledger doesn't match my bank balance?", "月末に帳簿と残高が合わない場合は?"),
        T("계좌별 실제 잔액을 입력하면 차액을 보여 주므로, 시작 잔액과 거래 날짜를 확인해 빠진 거래를 찾을 수 있습니다.", "Enter each account's actual balance to see the difference, then check the starting balance and transaction dates to find what's missing.", "口座ごとの実際の残高を入力すると差額が表示されるので、開始残高と取引日を確認して漏れを探せます。")),
    ],
    status: "apk", model: "three",
    apk: "https://github.com/sanda-kr/homepage/releases/download/sanda-ledger-v1.1.0/sanda-ledger-1.1.0.apk",
    tool: { slug: "monthly-budget-planner", name: T("50/30/20 월 예산 계산기", "50/30/20 monthly budget planner", "50/30/20 月予算プランナー") },
    queries: ["offline budget app no bank linking", "private expense tracker android", "가계부 앱 오프라인", "家計簿 アプリ 連携なし"],
  },
  {
    slug: "rosemoon", name: T("로즈문", "Rosemoon", "ローズムーン"),
    category: T("생리 주기 기록", "Period tracker", "生理周期の記録"), schemaCategory: "HealthApplication",
    h1: T("주기 기록을 서버에 올리지 않는 생리 주기 앱",
      "An offline period tracker built for privacy — your cycle data never leaves your phone",
      "周期データをサーバーに送らない生理管理アプリ"),
    summary: T("생리일·증상·기초체온·메모를 기기 안에만 저장하고, 앱 잠금(PIN·생체 인증)을 지원합니다. 건강 정보는 광고 타기팅에 쓰지 않으며 광고는 비개인화로만 요청합니다.",
      "Period dates, symptoms, basal body temperature and notes stay on your device, with optional PIN or biometric lock. Health data is never used for ad targeting, and only non-personalized ads are requested.",
      "生理日・症状・基礎体温・メモを端末内だけに保存し、アプリロック(PIN・生体認証)に対応。健康情報を広告ターゲティングに使わず、広告は非パーソナライズのみです。"),
    badges: ["offline", "noAccount", "npa", "oneTime"],
    features: [
      f(T("주기·증상 기록", "Cycle and symptom log", "周期・症状の記録"), T("시작·종료일, 출혈량, 증상, 기초체온, 메모를 남깁니다.", "Log start and end dates, flow, symptoms, temperature and notes.", "開始・終了日、経血量、症状、基礎体温、メモを記録します。")),
      f(T("예정일 참고값", "Predicted dates", "予定日の目安"), T("입력한 기록으로 다음 예정일을 계산합니다. 피임·진단 용도가 아닙니다.", "Next dates are estimated from your entries — not for contraception or diagnosis.", "記録から次の予定日を計算します。避妊・診断には使えません。")),
      f(T("앱 잠금", "App lock", "アプリロック"), T("PIN이나 생체 인증으로 앱을 열 때마다 확인합니다.", "Require a PIN or biometrics whenever the app opens.", "PINや生体認証で起動時に確認します。")),
      f(T("백업과 전체 삭제", "Backup and full delete", "バックアップと全削除"), T("직접 백업 파일을 내보내고, 설정에서 모든 기록을 지울 수 있습니다.", "Export your own backup file, and erase everything from Settings.", "自分でバックアップを書き出し、設定からすべての記録を消せます。")),
    ],
    vs: T("클라우드 계정 기반 주기 앱", "Cloud-account period apps", "クラウドアカウント型の生理アプリ"),
    compare: [
      ACCOUNT_ROW(T("가입·클라우드 동기화를 권하는 경우가 많음", "Often encourage sign-up and cloud sync", "登録・クラウド同期を勧める場合が多い")),
      STORAGE_ROW(T("기기 안에만, 서버 전송 없음", "On the device only; nothing sent to a server", "端末内のみ、サーバー送信なし"), T("서버에 저장되는 경우가 많음", "Often stored on servers", "サーバーに保存される場合が多い")),
      row(T("광고", "Ads", "広告"), T("비개인화만, 기록·달력·잠금 화면에는 없음", "Non-personalized only; never on logging, calendar or lock screens", "非パーソナライズのみ、記録・カレンダー・ロック画面には表示なし"), T("맞춤 광고를 쓰는 경우가 있음", "Sometimes use personalized ads", "パーソナライズ広告を使う場合がある")),
    ],
    faq: [
      q(T("데이터를 서버에 저장하지 않는 생리 주기 앱이 있나요?", "Is there an offline period tracker that keeps data private?", "データをサーバーに保存しない生理管理アプリはありますか?"),
        T("로즈문은 가입이 없고 주기·증상·기초체온 기록을 기기 안에만 저장하며 서버로 보내지 않습니다.", "Yes. Rosemoon has no sign-up and keeps cycle, symptom and temperature records only on your device, never on a server.", "ローズムーンは登録不要で、周期・症状・基礎体温の記録を端末内だけに保存し、サーバーに送りません。")),
      q(T("예정일 예측으로 피임을 해도 되나요?", "Can I use Rosemoon's predictions for contraception?", "予定日の予測を避妊に使えますか?"),
        T("아니요. 예측은 입력한 기록으로 계산한 참고값이며 피임이나 진단에 쓰면 안 됩니다. 건강 문제는 의료 전문가와 상담하세요.", "No. Predictions are reference estimates from your entries and must not be used for contraception or diagnosis. Consult a medical professional for health concerns.", "いいえ。予測は記録から計算した目安で、避妊や診断には使えません。健康の悩みは医療専門家にご相談ください。")),
    ],
    status: "prestore", model: "three", npa: true,
    tool: { slug: "cycle-window-estimator", name: T("생리 주기 예상 계산기", "Cycle window estimator", "生理周期の予測ツール") },
    guide: "flo-privacy-offline-alternative",
    queries: ["offline period tracker privacy", "period app without account", "생리 주기 앱 개인정보", "生理管理アプリ オフライン"],
  },
  {
    slug: "mililife", name: T("밀리라이프", "MiliLife", "ミリライフ"),
    category: T("한국 군 복무", "Korean military service", "韓国の兵役"), schemaCategory: "LifestyleApplication",
    h1: T("전역일·급여·체력 목표를 한 화면에서 관리하는 군 복무 앱",
      "A Korean military service companion: discharge countdown, pay and fitness in one offline app",
      "除隊日・給与・体力目標をひとつで管理する韓国兵役アプリ"),
    summary: T("입대일로 전역일과 복무율을 계산하고, 급여·적금·체력 측정 기록과 휴가 일정을 기기 안에 저장합니다. 부대 정보는 서버로 보내지 않습니다.",
      "Calculates your discharge date and service progress from your enlistment date, and keeps pay, savings, fitness results and leave plans on your device. Nothing about your unit is sent to a server.",
      "入隊日から除隊日と服務率を計算し、給与・積立・体力測定・休暇の予定を端末内に保存します。部隊の情報はサーバーに送りません。"),
    badges: ["offline", "noAccount", "oneTime"],
    features: [
      f(T("전역일 D-Day", "Discharge countdown", "除隊日カウントダウン"), T("군별 복무 기간과 보정값으로 전역일과 복무율을 보여 줍니다.", "Discharge date and progress by branch, with adjustments.", "軍別の服務期間と補正値から除隊日と服務率を表示します。")),
      f(T("급여·적금 관리", "Pay and savings", "給与・積立の管理"), T("급여 예정일, 지출, 적금 계획을 기록합니다.", "Track paydays, spending and savings plans.", "給与日、支出、積立計画を記録します。")),
      f(T("체력 측정 기록", "Fitness tracking", "体力測定の記録"), T("측정 결과와 루틴을 남기고 목표를 확인합니다.", "Log test results and routines against your goals.", "測定結果とルーティンを残し、目標を確認します。")),
      f(T("휴가·일정 알림", "Leave and event reminders", "休暇・予定の通知"), T("복귀일과 개인 일정 알림을 예약합니다.", "Schedule leave-return and personal reminders.", "復帰日や個人の予定を通知します。")),
    ],
    vs: T("일반 D-Day·메모 앱", "Generic countdown and note apps", "一般的なD-Day・メモアプリ"),
    compare: [
      row(T("복무 계산", "Service calculations", "服務の計算"), T("군별 기간·복무율 자동 계산", "Branch-aware dates and progress", "軍別の期間・服務率を自動計算"), T("직접 날짜를 입력해야 함", "Manual dates only", "日付を手入力")),
      STORAGE_ROW(ON_DEVICE, T("앱마다 다름", "Varies by app", "アプリにより異なる")),
      PRICE_ROW(ONE_TIME, T("앱마다 다름", "Varies by app", "アプリにより異なる")),
    ],
    faq: [
      q(T("전역일 계산과 급여 관리를 같이 하는 앱이 있나요?", "Is there an app that calculates Korean military discharge dates and tracks pay?", "除隊日の計算と給与管理を一緒にできるアプリはありますか?"),
        T("밀리라이프는 입대일로 전역일·복무율을 계산하고 급여·적금·체력 기록을 함께 관리합니다. 계산은 공개 자료를 바탕으로 한 참고값입니다.", "Yes. MiliLife calculates discharge dates and progress from your enlistment date and manages pay, savings and fitness records. Calculations are reference values based on public data.", "ミリライフは入隊日から除隊日・服務率を計算し、給与・積立・体力記録を一緒に管理します。計算は公開資料に基づく目安です。")),
      q(T("부대 정보가 외부로 전송되나요?", "Is my unit information sent anywhere?", "部隊の情報は外部に送られますか?"),
        T("아니요. 모든 기록은 기기 안에 저장되며 회사 서버로 보내지 않습니다. 근무표·위치 같은 보안 정보는 입력하지 마세요.", "No. All records stay on the device and are never sent to SANDA servers. Don't enter rosters, locations or other sensitive information.", "いいえ。記録はすべて端末内に保存され、サーバーには送られません。勤務表や位置などの機密情報は入力しないでください。")),
    ],
    status: "prestore", model: "two",
    tool: { slug: "military-discharge-calculator", name: T("전역일 계산기", "Military discharge date calculator", "除隊日計算ツール") },
    queries: ["Korean military discharge date calculator", "전역일 계산기 앱", "군인 급여 관리 앱"],
  },
  {
    slug: "posecut", name: T("포즈컷", "Posecut", "ポーズカット"),
    category: T("셀프 포토부스", "Photo booth", "セルフフォトブース"), schemaCategory: "PhotographyApplication",
    h1: T("마음에 안 드는 컷만 다시 찍는 네컷 사진 앱",
      "A four-cut photo booth app where you retake only the shot you don't like",
      "気に入らないカットだけ撮り直せる4カット写真アプリ"),
    summary: T("프레임을 고르고 네 장을 찍거나 불러온 뒤, 다른 컷은 그대로 두고 한 컷만 교체·보정해 한 장으로 저장합니다. 사진은 기기 안에서만 처리합니다.",
      "Pick a frame, shoot or import four photos, then swap or adjust just one shot while keeping the others, and save a single strip. Photos are processed only on your device.",
      "フレームを選んで4枚撮影または読み込み、他のカットはそのままに1枚だけ差し替え・補正して1枚に保存します。写真は端末内だけで処理します。"),
    badges: ["onDevice", "noAccount", "oneTime"],
    features: [
      f(T("포즈 안내 프레임", "Pose-guided frames", "ポーズガイド付きフレーム"), T("프레임별 포즈 안내에 맞춰 촬영합니다.", "Shoot with per-frame pose guides.", "フレームごとのポーズガイドに合わせて撮影します。")),
      f(T("한 컷만 다시", "Retake one shot", "1カットだけ撮り直し"), T("나머지 세 장은 유지하고 원하는 컷만 교체합니다.", "Keep three photos and replace only the one you want.", "残りの3枚はそのまま、1枚だけ差し替えます。")),
      f(T("컷별 보정", "Per-shot adjustments", "カットごとの補正"), T("밝기와 색감을 컷마다 조절합니다.", "Adjust brightness and color for each shot.", "明るさと色味をカットごとに調整します。")),
      f(T("스트립·격자 저장", "Strip or grid export", "ストリップ・グリッド保存"), T("세로 스트립이나 격자 JPEG로 저장하고 공유합니다.", "Save as a vertical strip or grid JPEG and share.", "縦ストリップやグリッドのJPEGで保存・共有します。")),
    ],
    vs: T("일반 네컷 앱", "Typical photo-strip apps", "一般的な4カットアプリ"),
    compare: [
      row(T("다시 찍기", "Retakes", "撮り直し"), T("한 컷만 교체", "Replace a single shot", "1カットだけ差し替え"), T("처음부터 다시 찍는 경우가 많음", "Often restart the whole strip", "最初から撮り直す場合が多い")),
      row(T("사진 처리", "Photo processing", "写真の処理"), T("기기 안, 업로드·얼굴 인식 없음", "On-device; no upload or face recognition", "端末内、アップロード・顔認識なし"), T("앱마다 다름", "Varies by app", "アプリにより異なる")),
      PRICE_ROW(ONE_TIME, T("프레임을 유료로 파는 경우가 있음", "Sometimes sell frames separately", "フレームを有料販売する場合がある")),
    ],
    faq: [
      q(T("네컷 사진에서 한 장만 다시 찍을 수 있나요?", "Can I retake just one photo in a four-cut strip?", "4カット写真で1枚だけ撮り直せますか?"),
        T("포즈컷은 나머지 세 장을 유지한 채 원하는 한 컷만 교체하고 보정할 수 있습니다.", "Yes. Posecut keeps the other three photos and lets you replace and adjust only the one you want.", "ポーズカットは残りの3枚をそのままに、1枚だけ差し替えて補正できます。")),
      q(T("사진이 서버로 올라가나요?", "Are my photos uploaded?", "写真はサーバーにアップロードされますか?"),
        T("아니요. 촬영·편집·합성은 모두 기기 안에서 처리하며 얼굴 인식 정보를 만들지 않습니다.", "No. Capture, editing and compositing all happen on the device, and no face-recognition data is created.", "いいえ。撮影・編集・合成はすべて端末内で処理し、顔認識データも作りません。")),
    ],
    status: "dev", model: "two",
    queries: ["four cut photo booth app", "photo strip app retake one photo", "네컷 사진 앱", "4カット 写真 アプリ"],
  },
  {
    slug: "sanda-pocket", name: T("산다포켓", "SANDA Pocket", "SANDAポケット"),
    category: T("오프라인 자료 보관", "Offline file library", "オフライン資料ボックス"), schemaCategory: "UtilitiesApplication",
    h1: T("영상과 PDF를 한 묶음에 담아 인터넷 없이 여는 자료 보관함",
      "Save videos and PDFs into bundles and open them offline",
      "動画とPDFをまとめて保存し、オフラインで開ける資料ボックス"),
    summary: T("파일 주소나 배포 페이지에서 받을 자료를 골라 묶음으로 보관하고, 인터넷이 끊긴 뒤에도 재생·열람합니다. 보관함은 기기 안에만 있습니다.",
      "Pick files from a URL or download page, keep them together in bundles, and play or open them after you go offline. The library lives only on your device.",
      "ファイルのURLや配布ページから資料を選んでまとめて保管し、オフラインでも再生・閲覧できます。ライブラリは端末内だけにあります。"),
    badges: ["offlinePlay", "noAccount", "oneTime"],
    features: [
      f(T("주소로 받기", "Download by URL", "URLから保存"), T("HTTPS 파일 주소를 붙여 넣거나 페이지의 파일 링크를 고릅니다.", "Paste an HTTPS file URL or pick file links on a page.", "HTTPSのファイルURLを貼るか、ページのリンクを選びます。")),
      f(T("묶음 관리", "Bundles", "バンドル管理"), T("함께 쓸 자료를 묶고 받은 파일과 다시 받을 파일을 확인합니다.", "Group related files and see which are downloaded or need retrying.", "一緒に使う資料をまとめ、保存済みと再取得が必要なファイルを確認します。")),
      f(T("오프라인 재생", "Offline playback", "オフライン再生"), T("저장한 영상·음악을 인터넷 없이 재생합니다.", "Play saved video and audio without internet.", "保存した動画・音楽をネットなしで再生します。")),
      f(T("공유 메뉴 연결", "Share sheet", "共有メニュー連携"), T("문서는 기기의 공유 메뉴로 다른 앱에 보냅니다.", "Send documents to other apps via the share sheet.", "書類は端末の共有メニューで他のアプリに送ります。")),
    ],
    vs: T("클라우드 드라이브 앱", "Cloud drive apps", "クラウドドライブアプリ"),
    compare: [
      ACCOUNT_ROW(T("계정이 필요함", "Require an account", "アカウントが必要")),
      STORAGE_ROW(T("받은 파일은 기기 안", "Downloaded files stay on the device", "保存したファイルは端末内"), T("클라우드에 저장", "Stored in the cloud", "クラウドに保存")),
      PRICE_ROW(ONE_TIME, T("저장 용량 구독인 경우가 많음", "Often storage subscriptions", "容量サブスクの場合が多い")),
    ],
    faq: [
      q(T("영상과 PDF를 받아 두고 오프라인으로 볼 수 있는 앱이 있나요?", "Is there an app to save videos and PDFs for offline use?", "動画とPDFを保存してオフラインで見られるアプリはありますか?"),
        T("산다포켓은 HTTPS 주소의 파일을 묶음으로 받아 두고 인터넷 없이 재생·열람합니다. Android 0.1.1 APK를 이 홈페이지에서 받을 수 있습니다.", "Yes. SANDA Pocket downloads files from HTTPS URLs into bundles for offline playback and viewing. The Android 0.1.1 APK is available from this website.", "SANDAポケットはHTTPSのファイルをバンドルとして保存し、オフラインで再生・閲覧できます。Android 0.1.1のAPKをこのサイトで配布しています。")),
      q(T("인터넷은 언제 쓰나요?", "When does it use the internet?", "インターネットはいつ使いますか?"),
        T("파일을 받을 때만 입력한 주소의 서버에 직접 연결합니다. 받은 뒤에는 인터넷 없이 열 수 있습니다.", "Only when downloading, connecting directly to the server you entered. After that, files open offline.", "ファイルを保存するときだけ、入力したサーバーに直接接続します。保存後はオフラインで開けます。")),
    ],
    status: "apk", model: "two",
    apk: "https://github.com/sanda-kr/homepage/releases/download/sanda-pocket-v0.1.1/sanda-pocket-0.1.1.apk",
    queries: ["save videos and pdf for offline", "offline file bundle app android", "오프라인 자료 보관 앱"],
  },
  {
    slug: "somnilo", name: T("Somnilo", "Somnilo", "Somnilo"),
    category: T("수면 사운드와 알람", "Sleep sounds & alarm", "睡眠サウンドとアラーム"), schemaCategory: "HealthApplication",
    h1: T("기기에서 만든 수면 사운드와 따로 울리는 기상 알람",
      "Offline sleep sounds and a reliable wake-up alarm — no account, no subscription",
      "端末で生成する睡眠サウンドと、独立して鳴る目覚ましアラーム"),
    summary: T("녹음 음원 없이 기기에서 합성한 사운드를 섞어 틀고, 기상 알람은 운영체제 알람으로 따로 등록합니다. 재생·알람 화면에는 광고가 없습니다.",
      "Mix sleep sounds synthesized on your device, while the wake-up alarm is registered separately with the operating system. No ads appear during playback or on alarm screens.",
      "録音音源なしで端末が合成するサウンドを組み合わせて再生し、目覚ましはOSのアラームとして別に登録します。再生中とアラーム画面に広告はありません。"),
    badges: ["offline", "noAccount", "oneTime"],
    features: [
      f(T("사운드 믹서", "Sound mixer", "サウンドミキサー"), T("여러 사운드를 볼륨별로 섞어 프리셋으로 저장합니다.", "Blend sounds by volume and save presets.", "複数のサウンドを音量ごとに混ぜてプリセット保存します。")),
      f(T("따로 울리는 알람", "Independent alarm", "独立したアラーム"), T("사운드가 꺼져도 기상 알람은 운영체제 알람으로 울립니다.", "The wake alarm rings via the OS even if sounds stop.", "サウンドが止まってもアラームはOSから鳴ります。")),
      f(T("종료 타이머", "Sleep timer", "スリープタイマー"), T("사운드가 꺼질 시각을 정합니다.", "Set when sounds fade out.", "サウンドが止まる時刻を設定します。")),
      f(T("예약 상태 확인", "Honest alarm status", "予約状態の確認"), T("예약에 실패한 알람은 ‘예약됨’으로 표시하지 않습니다.", "Alarms that failed to schedule are never shown as set.", "予約に失敗したアラームを「予約済み」と表示しません。")),
    ],
    vs: T("고가 구독형 수면 앱", "Premium subscription sleep apps", "高額サブスク型の睡眠アプリ"),
    compare: [
      ACCOUNT_ROW(T("가입을 요구하는 경우가 많음", "Often require sign-up", "登録が必要な場合が多い")),
      row(T("사운드", "Sounds", "サウンド"), T("기기에서 합성, 오프라인", "Synthesized on-device, offline", "端末で合成、オフライン"), T("스트리밍인 경우가 많음", "Often streamed", "ストリーミングの場合が多い")),
      PRICE_ROW(ONE_TIME, T("월·연 구독 중심인 경우가 많음", "Often monthly or yearly plans", "月額・年額中心の場合が多い")),
    ],
    faq: [
      q(T("인터넷 없이 쓰는 수면 사운드·알람 앱이 있나요?", "Is there an offline sleep sound and alarm app without a subscription?", "ネットなしで使える睡眠サウンド・アラームアプリはありますか?"),
        T("Somnilo는 사운드를 기기에서 합성하고 기상 알람을 운영체제에 등록해 인터넷 없이 동작합니다. 구독은 없습니다.", "Yes. Somnilo synthesizes sounds on the device and registers the wake alarm with the OS, so it works offline. There is no subscription.", "Somniloはサウンドを端末で合成し、アラームをOSに登録するのでオフラインで動作します。サブスクはありません。")),
      q(T("수면을 측정하나요?", "Does Somnilo track my sleep?", "睡眠を計測しますか?"),
        T("아니요. 수면을 측정하지 않으며 의료기기가 아닙니다.", "No. It does not measure sleep and is not a medical device.", "いいえ。睡眠は計測せず、医療機器ではありません。")),
    ],
    status: "prestore", model: "two",
    tool: { slug: "sleep-cycle-calculator", name: T("수면 사이클 계산기", "Sleep cycle calculator", "睡眠サイクル計算ツール") },
    guide: "calm-offline-sleep-alarm-alternative",
    queries: ["offline sleep sounds app no subscription", "white noise app with alarm", "수면 사운드 앱 오프라인", "睡眠 アプリ オフライン"],
  },
  {
    slug: "hushmark", name: T("Hushmark", "Hushmark", "Hushmark"),
    category: T("생활 소음 일지", "Noise journal", "生活騒音の記録"), schemaCategory: "UtilitiesApplication",
    h1: T("층간소음·생활 소음을 기기 안에 기록하는 일지",
      "Keep a private noise journal for neighbor noise — entries and videos stay on your phone",
      "生活騒音を端末内に記録する騒音日誌"),
    summary: T("언제 어떤 소음이 났는지 글로 남기고, 필요할 때 최대 60초 영상을 따로 보관합니다. 기록과 영상은 앱 전용 폴더에만 있고 서버로 보내지 않습니다.",
      "Write down when and what noise happened, and optionally keep a video of up to 60 seconds. Entries and videos stay in the app's private folder and are never uploaded.",
      "いつどんな騒音があったかを書き留め、必要なら最大60秒の動画を別に保管します。記録と動画はアプリ専用フォルダにだけあり、サーバーに送りません。"),
    badges: ["offline", "noAccount", "oneTime"],
    features: [
      f(T("소음 일지", "Noise log", "騒音ログ"), T("일시, 소음 종류, 지속 시간·횟수, 메모를 기록합니다.", "Log time, noise type, duration or count, and notes.", "日時、騒音の種類、持続時間・回数、メモを記録します。")),
      f(T("동의 확인 후 녹화", "Consent-first recording", "同意確認後に録画"), T("동의를 확인하고 버튼을 누를 때만 최대 60초 녹화합니다.", "Records up to 60 seconds only after you confirm consent and tap Start.", "同意を確認してボタンを押したときだけ最大60秒録画します。")),
      f(T("파일 기록", "File records", "ファイル記録"), T("영상마다 해시·크기·녹화 시각을 함께 남깁니다.", "Each video gets a hash, size and recording time record.", "動画ごとにハッシュ・サイズ・録画時刻を残します。")),
      f(T("백업 제외", "Excluded from backups", "バックアップ除外"), T("기록 폴더를 클라우드 백업에서 제외합니다.", "The records folder is excluded from cloud backups.", "記録フォルダをクラウドバックアップから除外します。")),
    ],
    vs: T("일반 녹음·메모 앱", "Generic recorder and note apps", "一般的な録音・メモアプリ"),
    compare: [
      row(T("기록 형식", "Record format", "記録形式"), T("일시·종류·지속 시간을 구조화", "Structured time, type and duration", "日時・種類・時間を構造化"), T("자유 메모", "Free-form notes", "自由メモ")),
      STORAGE_ROW(T("앱 전용 폴더, 백업 제외", "Private app folder, excluded from backups", "アプリ専用フォルダ、バックアップ除外"), T("사진첩·클라우드에 섞이는 경우가 많음", "Often mixed into Photos or cloud", "写真・クラウドに混ざる場合が多い")),
      PRICE_ROW(ONE_TIME, T("앱마다 다름", "Varies by app", "アプリにより異なる")),
    ],
    faq: [
      q(T("층간소음을 기록하는 앱이 있나요?", "Is there an app to keep a noise journal for neighbor noise?", "騒音を記録できるアプリはありますか?"),
        T("Hushmark는 소음의 일시·종류·지속 시간을 글로 남기고 필요할 때 영상을 따로 보관하는 기기 내 일지입니다. 공인 소음 측정기가 아니며 법적 효력을 보장하지 않습니다.", "Yes. Hushmark is an on-device journal for the time, type and duration of noise, with optional videos. It is not a calibrated sound meter and does not guarantee legal validity.", "Hushmarkは騒音の日時・種類・時間を書き留め、必要なら動画を保管する端末内の日誌です。公的な騒音計ではなく、法的効力は保証しません。")),
      q(T("소리 크기(dB)를 측정하나요?", "Does Hushmark measure decibels?", "音の大きさ(dB)を測りますか?"),
        T("아니요. 소리는 영상 파일 안에만 들어가며 소리 크기를 측정하거나 저장하지 않습니다.", "No. Audio exists only inside video files; loudness is never measured or stored.", "いいえ。音は動画ファイルの中にだけあり、音量を測定・保存しません。")),
    ],
    status: "dev", model: "two",
    tool: { slug: "decibel-safety-guide", name: T("데시벨 비교·안전 기준", "Decibel comparison & safety guide", "デシベル比較・安全基準") },
    queries: ["noise journal app", "neighbor noise log app", "층간소음 기록 앱", "騒音 記録 アプリ"],
  },
  {
    slug: "packready", name: T("짐챙김", "Packready", "パックレディ"),
    category: T("여행 준비물", "Packing lists", "旅行の持ち物"), schemaCategory: "TravelApplication",
    h1: T("일정과 활동으로 짐 목록을 만들고 출발 직전 챙길 것만 따로",
      "Build packing lists from your trip length and activities — offline, no account",
      "日程とアクティビティから持ち物リストを作る旅行アプリ"),
    summary: T("숙박 일수와 활동에 맞춘 준비물과 수량을 제안하고, 출발 직전에 챙길 물건을 따로 보여 줍니다. 지난 여행 목록을 복제해 다시 쓸 수 있습니다.",
      "Suggests items and quantities for your nights away and activities, shows last-minute items separately, and lets you duplicate past trips.",
      "宿泊日数とアクティビティに合わせた持ち物と数量を提案し、出発直前に入れる物を別に表示します。過去の旅行リストを複製して使えます。"),
    badges: ["offline", "noAccount", "oneTime"],
    features: [
      f(T("조건별 제안", "Smart suggestions", "条件別の提案"), T("일정·활동에 맞는 준비물과 수량을 제안합니다.", "Items and quantities based on dates and activities.", "日程とアクティビティに合う持ち物と数量を提案します。")),
      f(T("출발 직전 목록", "Last-minute list", "出発直前リスト"), T("마지막에 챙길 물건을 따로 확인합니다.", "See last-minute items separately.", "最後に入れる物を別に確認します。")),
      f(T("체크와 추가", "Check and add", "チェックと追加"), T("필요한 물건을 추가하고 챙긴 항목을 표시합니다.", "Add your own items and check them off.", "必要な物を追加し、入れた物にチェックします。")),
      f(T("여행 복제", "Duplicate trips", "旅行の複製"), T("지난 목록을 복제해 다음 여행을 준비합니다.", "Copy a past list for your next trip.", "過去のリストを複製して次の旅行に備えます。")),
    ],
    vs: T("일반 체크리스트 앱", "Generic checklist apps", "一般的なチェックリストアプリ"),
    compare: [
      row(T("목록 만들기", "Building the list", "リスト作成"), T("일정·활동으로 자동 제안", "Suggested from dates and activities", "日程・アクティビティから自動提案"), T("처음부터 직접 입력", "Typed from scratch", "最初から手入力")),
      ACCOUNT_ROW(T("동기화용 가입을 요구하는 경우가 있음", "Sometimes require sign-up to sync", "同期用に登録が必要な場合がある")),
      PRICE_ROW(ONE_TIME, T("앱마다 다름", "Varies by app", "アプリにより異なる")),
    ],
    faq: [
      q(T("여행 일정에 맞춰 짐 목록을 만들어 주는 앱이 있나요?", "Is there an offline packing list app that suggests items by trip?", "旅行日程に合わせて持ち物リストを作るアプリはありますか?"),
        T("짐챙김은 숙박 일수와 활동을 입력하면 준비물과 수량을 제안하고, 기기 안에만 저장합니다.", "Yes. Packready suggests items and quantities from your nights away and activities, and stores everything on the device.", "パックレディは宿泊日数とアクティビティから持ち物と数量を提案し、端末内だけに保存します。")),
      q(T("여권·비자 규정도 알려 주나요?", "Does it check passport or visa rules?", "パスポートやビザの規定も教えてくれますか?"),
        T("아니요. 준비물은 입력한 조건에 따른 제안이며, 여권·비자·의약품·항공사 반입 규정은 직접 확인해야 합니다.", "No. Suggestions are based on your inputs; check passport, visa, medicine and airline rules yourself.", "いいえ。提案は入力した条件に基づくもので、パスポート・ビザ・医薬品・航空会社の規定はご自身で確認してください。")),
    ],
    status: "dev", model: "two",
    tool: { slug: "packing-checklist-builder", name: T("짐 싸기 체크리스트 생성기", "Packing checklist builder", "持ち物チェックリスト作成") },
    queries: ["offline packing list app", "travel packing checklist by trip length", "여행 준비물 앱", "旅行 持ち物 アプリ"],
  },
  {
    slug: "moimsettle", name: T("모임정산", "Moimsettle", "モイム精算"),
    category: T("공동 경비 정산", "Group expense splitting", "割り勘・共同費用の精算"), schemaCategory: "FinanceApplication",
    h1: T("같이 먹은 사람만 골라 나누는 모임 정산 앱",
      "Split group expenses fairly — only the people who shared each item pay for it",
      "一緒に使った人だけで分ける割り勘アプリ"),
    summary: T("지출마다 참여한 사람을 골라 원 단위로 나누고, 모임이 끝나면 누가 누구에게 얼마를 줄지 보여 줍니다. 계정 없이 기기 안에서 계산합니다.",
      "Choose who shared each expense, split it to the won, and see who owes whom when the trip ends — all on your device without an account.",
      "支出ごとに参加した人を選んで1ウォン単位で分け、最後に誰が誰にいくら払うかを表示します。アカウントなしで端末内で計算します。"),
    badges: ["offline", "noAccount", "oneTime"],
    features: [
      f(T("참여자·결제자", "Participants and payers", "参加者と支払者"), T("모임별로 참여자와 결제자를 정합니다.", "Set participants and payers per group.", "グループごとに参加者と支払者を設定します。")),
      f(T("항목별 참여자", "Per-item sharing", "項目ごとの参加者"), T("각 지출에 참여한 사람만 골라 나눕니다.", "Split each expense among only those who shared it.", "各支出を参加した人だけで分けます。")),
      f(T("송금 요약", "Who owes whom", "送金のまとめ"), T("정산할 금액과 송금 방향을 보여 줍니다.", "See settlement amounts and directions.", "精算額と送金の方向を表示します。")),
      f(T("상환 기록", "Repayment log", "返済記録"), T("실제로 주고받은 돈을 기록합니다.", "Record money actually paid back.", "実際にやり取りしたお金を記録します。")),
    ],
    vs: T("계정 기반 정산 앱", "Account-based splitting apps", "アカウント型の割り勘アプリ"),
    compare: [
      ACCOUNT_ROW(T("참여자 모두 가입이 필요한 경우가 있음", "Sometimes every participant must sign up", "参加者全員の登録が必要な場合がある")),
      STORAGE_ROW(ON_DEVICE, T("서버에 저장", "Stored on servers", "サーバーに保存")),
      PRICE_ROW(ONE_TIME, T("고급 기능 구독인 경우가 있음", "Sometimes premium subscriptions", "上位機能がサブスクの場合がある")),
    ],
    faq: [
      q(T("계정 없이 쓰는 모임 경비 정산 앱이 있나요?", "Is there a group expense splitter that works without accounts?", "アカウントなしで使える割り勘アプリはありますか?"),
        T("모임정산은 참여자 이름만 직접 입력하고 기기 안에서 정산을 계산합니다. 다른 참여자가 가입할 필요가 없습니다.", "Yes. Moimsettle only needs participant names you type, and calculates settlements on your device. Nobody else has to sign up.", "モイム精算は参加者の名前を入力するだけで、端末内で精算を計算します。他の参加者の登録は不要です。")),
      q(T("앱에서 송금도 되나요?", "Does it send money?", "アプリから送金できますか?"),
        T("아니요. 상환 완료는 기록일 뿐이며 실제 송금은 사용 중인 결제 수단에서 직접 해야 합니다.", "No. Marking a repayment is only a record; make the actual transfer with your own payment method.", "いいえ。返済完了は記録だけで、実際の送金はご利用の決済手段で行ってください。")),
    ],
    status: "dev", model: "two",
    tool: { slug: "group-split-calculator", name: T("모임 경비 정산 계산기", "Group split calculator", "割り勘計算ツール") },
    queries: ["split group expenses app no account", "trip expense splitter offline", "모임 정산 앱", "割り勘 アプリ"],
  },
  {
    slug: "hakgisallim", name: T("학기살림", "Hakgisallim", "ハッキサルリム"),
    category: T("유학생·학생 생활비", "Student budget", "学生の生活費管理"), schemaCategory: "FinanceApplication",
    h1: T("기숙사비는 따로 두고, 오늘 쓸 수 있는 돈을 알려 주는 학기 가계부",
      "A student budget app that sets rent aside and shows what you can spend today",
      "寮費を分けて、今日使えるお金がわかる学生向け家計簿"),
    summary: T("원화·달러 지출을 거래 당시 환율로 기록하고, 예정지출을 생활비에서 한 번만 차감해 오늘 쓸 수 있는 금액을 계산합니다.",
      "Logs KRW and USD spending with the exchange rate at the time, deducts planned expenses only once, and calculates how much you can spend today.",
      "ウォン・ドルの支出を当時の為替レートで記録し、予定支出を一度だけ差し引いて今日使える金額を計算します。"),
    badges: ["offline", "noAccount", "oneTime"],
    features: [
      f(T("오늘 쓸 수 있는 돈", "Safe-to-spend today", "今日使えるお金"), T("남은 예산과 기간으로 하루 한도를 보여 줍니다.", "Daily allowance from remaining budget and days.", "残りの予算と期間から1日の上限を表示します。")),
      f(T("이중 통화", "Two currencies", "2通貨"), T("원화·달러 거래와 당시 환율을 보관합니다.", "KRW and USD with the rate at the time.", "ウォン・ドルの取引と当時のレートを保存します。")),
      f(T("예정지출 연결", "Planned expenses", "予定支出"), T("예정지출과 결제를 연결해 한 번만 차감합니다.", "Link planned costs to payments so they count once.", "予定支出と支払いを紐づけ、一度だけ差し引きます。")),
      f(T("달력과 재기록", "Calendar and repeat", "カレンダーと再記録"), T("날짜별로 보고 지난 거래를 다시 기록합니다.", "Browse by date and repeat past entries.", "日付ごとに確認し、過去の取引を再記録します。")),
    ],
    vs: T("일반 가계부 앱", "Generic budget apps", "一般的な家計簿アプリ"),
    compare: [
      row(T("환율", "Exchange rates", "為替レート"), T("거래 당시 환율 보관", "Rate saved per transaction", "取引時のレートを保存"), T("단일 통화인 경우가 많음", "Often single-currency", "単一通貨の場合が多い")),
      ACCOUNT_ROW(T("가입을 요구하는 경우가 있음", "Sometimes require sign-up", "登録が必要な場合がある")),
      PRICE_ROW(ONE_TIME, T("구독인 경우가 있음", "Sometimes subscription-based", "サブスクの場合がある")),
    ],
    faq: [
      q(T("유학생용 원화·달러 가계부 앱이 있나요?", "Is there a student budget app for KRW and USD?", "留学生向けのウォン・ドル家計簿アプリはありますか?"),
        T("학기살림은 원화·달러 지출을 거래 당시 환율로 기록하고, 기숙사비 같은 예정지출을 따로 두어 오늘 쓸 수 있는 돈을 계산합니다.", "Yes. Hakgisallim records KRW and USD spending with the rate at the time, sets aside planned costs like rent, and calculates your safe-to-spend amount.", "ハッキサルリムはウォン・ドルの支出を当時のレートで記録し、寮費などの予定支出を分けて今日使える額を計算します。")),
      q(T("실제 은행 잔액과 연동되나요?", "Does it sync with my bank?", "銀行残高と連携しますか?"),
        T("아니요. 직접 입력한 환율과 기간으로 계산하며, 실제 잔액과 환율은 금융기관에서 확인해야 합니다.", "No. It calculates from the rates and dates you enter; check actual balances and rates with your bank.", "いいえ。入力したレートと期間で計算します。実際の残高とレートは金融機関でご確認ください。")),
    ],
    status: "dev", model: "two",
    tool: { slug: "monthly-budget-planner", name: T("50/30/20 월 예산 계산기", "50/30/20 monthly budget planner", "50/30/20 月予算プランナー") },
    queries: ["student budget app KRW USD", "safe to spend today budget app", "유학생 가계부 앱", "留学生 家計簿 アプリ"],
  },
  {
    slug: "sociallens", name: T("SocialLens", "SocialLens", "SocialLens"),
    category: T("SNS 팔로우 분석", "Social follow insights", "SNSフォロー分析"), schemaCategory: "UtilitiesApplication",
    h1: T("SNS 로그인 없이, 공식 내보내기 파일로 팔로우 변화를 분석하세요",
      "See who unfollowed you without giving any app your social login",
      "SNSログインなしで、公式エクスポートからフォローの変化を分析"),
    summary: T("Instagram·TikTok·X·Facebook에서 직접 받은 공식 내보내기 파일을 기기 안에서 분석합니다. 비밀번호를 받지 않고 결과를 서버로 보내지 않습니다.",
      "Analyzes the official export files you download from Instagram, TikTok, X and Facebook on your device. It never asks for passwords and never uploads results.",
      "Instagram・TikTok・X・Facebookから自分でダウンロードした公式エクスポートを端末内で分析します。パスワードは不要で、結果をサーバーに送りません。"),
    badges: ["onDevice", "noSocialLogin", "lifetime"],
    features: [
      f(T("공식 파일 분석", "Official export analysis", "公式ファイルの分析"), T("플랫폼에서 받은 내보내기 파일만 시스템 선택기로 읽습니다.", "Reads only platform export files you pick.", "プラットフォームのエクスポートファイルだけを読み込みます。")),
      f(T("맞팔·언팔 비교", "Follow-back comparison", "相互・解除の比較"), T("서로 팔로우, 나만 팔로우, 새로 끊긴 계정을 비교합니다.", "Compare mutuals, one-way follows and new unfollows.", "相互フォロー、片思い、新たな解除を比較します。")),
      f(T("스냅샷 기록", "Snapshots", "スナップショット"), T("분석 결과를 저장해 변화를 추적합니다.", "Save results to track changes over time.", "分析結果を保存して変化を追跡します。")),
      f(T("보관 기간·삭제", "Retention and deletion", "保存期間と削除"), T("보관 기간이 지나면 기기에서 정리하고, 언제든 삭제합니다.", "Auto-cleanup after your retention period; delete anytime.", "保存期間後に端末で整理し、いつでも削除できます。")),
    ],
    vs: T("로그인형 팔로워 분석 앱", "Login-based follower apps", "ログイン型フォロワー分析アプリ"),
    compare: [
      row(T("SNS 로그인", "Social login", "SNSログイン"), T("요구하지 않음", "Never requested", "不要"), T("비밀번호 입력을 요구하는 경우가 있음", "Some ask for your password", "パスワード入力を求める場合がある")),
      STORAGE_ROW(T("기기 안 분석·저장", "Analyzed and stored on-device", "端末内で分析・保存"), T("서버에서 처리하는 경우가 많음", "Often processed on servers", "サーバーで処理する場合が多い")),
      PRICE_ROW(T("무료 + Pro 평생권 1회 구매", "Free + one-time Pro lifetime", "無料+Pro買い切り"), T("주간·월간 구독인 경우가 많음", "Often weekly or monthly plans", "週額・月額の場合が多い")),
    ],
    faq: [
      q(T("로그인 없이 언팔로우를 확인하는 방법이 있나요?", "How can I see who unfollowed me without logging in to a third-party app?", "ログインせずにフォロー解除を確認する方法はありますか?"),
        T("SocialLens는 SNS에서 직접 받은 공식 내보내기 파일을 기기 안에서 비교하므로 비밀번호를 줄 필요가 없습니다.", "SocialLens compares the official export files you download yourself, on your device, so you never hand over a password.", "SocialLensはSNSから自分でダウンロードした公式エクスポートを端末内で比較するので、パスワードを渡す必要がありません。")),
      q(T("다른 사람의 팔로워도 분석할 수 있나요?", "Can I analyze someone else's account?", "他人のアカウントも分析できますか?"),
        T("그 사람이 직접 파일을 보내고 동의한 경우에만 추가할 수 있습니다.", "Only from a file that person sent you with their consent.", "本人がファイルを送り、同意した場合のみ追加できます。")),
    ],
    status: "prestore", model: "lifetime", npa: true,
    queries: ["see who unfollowed me without login", "instagram unfollowers app no password", "언팔로우 확인 앱", "フォロー解除 確認 アプリ"],
  },
  {
    slug: "rowdoro", name: T("Rowdoro", "Rowdoro", "Rowdoro"),
    category: T("모바일 데이터베이스", "Mobile database browser", "モバイルDBブラウザ"), schemaCategory: "DeveloperApplication",
    h1: T("중계 서버 없이 휴대폰에서 데이터베이스를 살펴보는 앱",
      "Browse PostgreSQL, MariaDB and SQLite from your phone — direct connection, nothing stored",
      "中継サーバーなしでスマホからデータベースを閲覧"),
    summary: T("입력한 데이터베이스에 직접 연결해 테이블과 행을 살펴봅니다. 연결 정보·비밀번호·조회 결과를 저장하지 않고, 광고·결제·분석 도구도 없습니다.",
      "Connects directly to the database you enter to browse tables and rows. Connection details, passwords and results are never stored, and there are no ads, purchases or analytics.",
      "入力したデータベースに直接接続してテーブルと行を閲覧します。接続情報・パスワード・結果を保存せず、広告・課金・分析ツールもありません。"),
    badges: ["noRelay", "noAccount", "noAds"],
    features: [
      f(T("직접 연결", "Direct connection", "直接接続"), T("회사 서버나 중계 서버를 거치지 않습니다.", "Never routed through SANDA or a relay.", "自社や中継サーバーを経由しません。")),
      f(T("메모리 전용 비밀번호", "Memory-only passwords", "メモリだけのパスワード"), T("백그라운드로 가면 비밀번호를 지웁니다.", "Cleared when the app goes to the background.", "バックグラウンドに移ると消去します。")),
      f(T("SQLite 읽기 전용 사본", "Read-only SQLite copies", "SQLiteは読み取り専用コピー"), T("원본 파일을 쓰기 모드로 열지 않습니다.", "The original file is never opened for writing.", "元のファイルを書き込みモードで開きません。")),
      f(T("안전 검사 편집", "Safety-checked edits", "安全チェック付き編集"), T("안전 검사를 통과한 행만 바꿀 수 있습니다.", "Only rows that pass a safety check can change.", "安全チェックを通過した行だけ変更できます。")),
    ],
    vs: T("일반 DB 클라이언트 앱", "Typical mobile DB clients", "一般的なDBクライアントアプリ"),
    compare: [
      row(T("연결 경로", "Connection path", "接続経路"), T("직접 연결만", "Direct only", "直接接続のみ"), T("클라우드 중계를 쓰는 경우가 있음", "Some use a cloud relay", "クラウド中継を使う場合がある")),
      row(T("자격 증명 저장", "Credential storage", "認証情報の保存"), T("저장하지 않음", "Never stored", "保存しない"), T("기기·클라우드에 저장하는 경우가 많음", "Often saved on device or cloud", "端末・クラウドに保存する場合が多い")),
      row(T("광고·분석", "Ads and analytics", "広告・分析"), T("없음", "None", "なし"), T("앱마다 다름", "Varies by app", "アプリにより異なる")),
    ],
    faq: [
      q(T("휴대폰으로 PostgreSQL을 안전하게 볼 수 있는 앱이 있나요?", "Is there a secure mobile app to browse PostgreSQL?", "スマホでPostgreSQLを安全に閲覧できるアプリはありますか?"),
        T("Rowdoro는 입력한 서버에 직접 연결하고 연결 정보·비밀번호·조회 결과를 저장하지 않습니다. 현재 개발 중입니다.", "Rowdoro connects directly to your server and never stores connection details, passwords or results. It is currently in development.", "Rowdoroは入力したサーバーに直接接続し、接続情報・パスワード・結果を保存しません。現在開発中です。")),
      q(T("광고나 추적이 있나요?", "Does it have ads or tracking?", "広告やトラッキングはありますか?"),
        T("아니요. 광고, 인앱 결제, 분석·오류 수집 도구가 없습니다.", "No. There are no ads, in-app purchases, analytics or crash-reporting tools.", "いいえ。広告、アプリ内課金、分析・エラー収集ツールはありません。")),
    ],
    status: "dev", model: "free",
    queries: ["mobile postgresql client secure", "database browser app no cloud", "모바일 DB 클라이언트"],
  },
  {
    slug: "nuvipet", name: T("Nuvipet", "Nuvipet", "Nuvipet"),
    category: T("디지털 반려 식물", "Digital plant companion", "デジタルペットの植物"), schemaCategory: "LifestyleApplication",
    h1: T("인터넷 권한 없이 키우는 작은 디지털 새싹",
      "A calm digital plant companion that works fully offline — no ads, no purchases",
      "インターネット権限なしで育てる小さなデジタルの芽"),
    summary: T("작은 새싹에 먹이를 주고 놀아 주며 하루의 기분과 메모를 남깁니다. 인터넷 권한을 요청하지 않고 광고·결제도 없습니다.",
      "Feed and play with a little sprout and note your daily mood. Nuvipet requests no internet access and has no ads or purchases.",
      "小さな芽にごはんをあげて遊び、その日の気分とメモを残します。インターネット権限を求めず、広告や課金もありません。"),
    badges: ["offline", "noAccount", "noAds"],
    features: [
      f(T("새싹 돌보기", "Care for your sprout", "芽のお世話"), T("먹이와 놀이로 새싹의 상태를 돌봅니다.", "Feed and play to keep it thriving.", "ごはんと遊びで芽の状態をケアします。")),
      f(T("방 꾸미기", "Decorate the room", "部屋の模様替え"), T("새싹이 사는 방을 꾸밉니다.", "Arrange your sprout's room.", "芽が暮らす部屋を飾ります。")),
      f(T("기분과 메모", "Mood and notes", "気分とメモ"), T("날짜별 기분과 메모를 남깁니다.", "Log daily moods and notes.", "日ごとの気分とメモを残します。")),
      f(T("선택형 알림", "Optional reminder", "選べる通知"), T("매일 돌봄 알림은 기본 꺼짐입니다.", "Daily care reminder is off by default.", "毎日の通知はデフォルトでオフです。")),
    ],
    vs: T("일반 다마고치형 앱", "Typical virtual pet apps", "一般的な育成ゲームアプリ"),
    compare: [
      row(T("인터넷", "Internet", "インターネット"), T("권한 요청 안 함", "No internet permission", "権限を求めない"), T("온라인 연결을 쓰는 경우가 많음", "Often online", "オンライン接続を使う場合が多い")),
      row(T("광고·결제", "Ads and purchases", "広告・課金"), T("없음", "None", "なし"), T("광고·아이템 결제가 많음", "Often ads and item purchases", "広告・アイテム課金が多い")),
      ACCOUNT_ROW(T("가입을 요구하는 경우가 있음", "Sometimes require sign-up", "登録が必要な場合がある")),
    ],
    faq: [
      q(T("광고 없는 오프라인 다마고치 앱이 있나요?", "Is there an offline virtual pet app without ads?", "広告なしのオフライン育成アプリはありますか?"),
        T("Nuvipet은 인터넷 권한을 요청하지 않고 광고·인앱 결제가 없는 디지털 반려 식물 앱입니다. 현재 개발 중입니다.", "Yes. Nuvipet is a digital plant companion that requests no internet access and has no ads or in-app purchases. It is currently in development.", "Nuvipetはインターネット権限を求めず、広告・アプリ内課金のないデジタルペットの植物アプリです。現在開発中です。")),
      q(T("기록은 어디에 저장되나요?", "Where is my data saved?", "記録はどこに保存されますか?"),
        T("새싹 상태와 메모는 앱 전용 폴더의 파일에 저장되며 회사 서버로 보내지 않습니다.", "Your sprout's state and notes are saved in a file in the app's private folder and never sent to SANDA.", "芽の状態とメモはアプリ専用フォルダのファイルに保存され、サーバーには送られません。")),
    ],
    status: "dev", model: "free",
    queries: ["offline virtual pet app no ads", "digital plant companion app", "다마고치 앱 광고 없음"],
  },
  {
    slug: "folvilo", name: T("Folvilo", "Folvilo", "Folvilo"),
    category: T("문서·파일 도구", "Document & file tools", "ドキュメント・ファイルツール"), schemaCategory: "UtilitiesApplication",
    h1: T("파일을 업로드하지 않고 브라우저에서 바로 여는 문서·파일 도구",
      "Open and convert documents in your browser — files are processed locally, not uploaded",
      "ファイルをアップロードせず、ブラウザで開ける文書・ファイルツール"),
    summary: T("업무 파일을 브라우저 안에서 열고 바꾸며, 파일을 회사 서버로 올리지 않습니다. 작업공간에는 광고가 없고 유료 결제도 없습니다. 모바일 작업공간은 별도로 개발 중입니다.",
      "Open and convert work files inside your browser without uploading them to SANDA servers. The workspace has no ads and no paid purchases. A mobile workspace is in separate development.",
      "業務ファイルをブラウザ内で開いて変換し、サーバーにアップロードしません。作業画面に広告はなく、有料課金もありません。モバイル版は別途開発中です。"),
    badges: ["web", "onDevice", "noAds"],
    features: [
      f(T("브라우저 처리", "In-browser processing", "ブラウザ内処理"), T("파일은 브라우저 안에서 처리합니다.", "Files are processed in your browser.", "ファイルはブラウザ内で処理します。")),
      f(T("설치 없이 사용", "No install", "インストール不要"), T("웹에서 바로 열어 씁니다.", "Use it right away on the web.", "Webですぐに使えます。")),
      f(T("직접 고른 파일만", "Only files you choose", "選んだファイルだけ"), T("고른 파일만 읽고 결과는 다운로드 위치에 저장합니다.", "Reads only chosen files; results go to your downloads.", "選んだファイルだけを読み、結果はダウンロード先に保存します。")),
      f(T("로컬 초안", "Local drafts", "ローカル下書き"), T("초안과 설정은 브라우저 사이트 데이터에 둡니다.", "Drafts and settings stay in browser site data.", "下書きと設定はブラウザのサイトデータに保存します。")),
    ],
    vs: T("업로드형 온라인 변환기", "Upload-based online converters", "アップロード型のオンライン変換"),
    compare: [
      row(T("파일 업로드", "File upload", "ファイルのアップロード"), T("업로드 없이 브라우저 처리", "Processed in-browser, no upload", "アップロードせずブラウザで処理"), T("서버로 올리는 경우가 많음", "Often upload to servers", "サーバーに送る場合が多い")),
      row(T("작업공간 광고", "Workspace ads", "作業画面の広告"), T("없음", "None", "なし"), T("광고가 많은 경우가 있음", "Sometimes ad-heavy", "広告が多い場合がある")),
      PRICE_ROW(T("유료 결제 없음", "No paid purchases", "有料課金なし"), T("고급 기능 구독인 경우가 있음", "Sometimes premium subscriptions", "上位機能がサブスクの場合がある")),
    ],
    faq: [
      q(T("파일을 업로드하지 않는 온라인 문서 변환 도구가 있나요?", "Is there a document converter that doesn't upload my files?", "ファイルをアップロードしない文書変換ツールはありますか?"),
        T("Folvilo는 파일을 브라우저 안에서 처리하고 회사 서버로 업로드하지 않습니다. 일부 도구는 처음 사용할 때 글꼴 같은 정적 리소스를 내려받습니다.", "Yes. Folvilo processes files in your browser and does not upload them to SANDA servers. Some tools download static resources such as fonts on first use.", "Folviloはファイルをブラウザ内で処理し、サーバーにアップロードしません。一部のツールは初回にフォントなどの静的リソースを読み込みます。")),
      q(T("모바일 앱도 있나요?", "Is there a mobile app?", "モバイルアプリはありますか?"),
        T("지금은 웹에서 사용할 수 있고, 모바일 작업공간은 별도로 개발 중입니다.", "Folvilo is available on the web now; a mobile workspace is in separate development.", "現在はWebで利用でき、モバイル版は別途開発中です。")),
    ],
    status: "web", model: "free", web: "https://folvilo.vercel.app/",
    queries: ["convert documents without uploading", "browser based pdf tools private", "파일 업로드 없는 문서 도구"],
  },
  {
    ...offlineUtility("milevault", "MileVault"),
    category: T("차량 유지비·정비", "Vehicle costs and maintenance", "車の維持費・整備"), schemaCategory: "UtilitiesApplication",
    h1: T("주유와 전기차 충전 내역을 적고 다음 정비 시기를 확인하세요",
      "Track fuel, EV charging and your next service offline", "給油とEV充電を記録して、次の整備時期を確認"),
    summary: T("주행거리와 주유량 또는 충전량을 입력하면 차량별 연비와 전비를 볼 수 있습니다. 정비까지 남은 거리와 날짜를 함께 확인하세요.",
      "Enter odometer readings and liters or kWh to see efficiency for each vehicle. Check both the distance and the days left until service.",
      "走行距離と給油量または充電量を入力すると、車ごとの燃費や電費が分かります。次の整備までの距離と日数を一緒に確認できます。"),
    features: [
      f(T("차량별 기록", "Separate vehicle logs", "車ごとの記録"), T("차량을 선택해 주행거리와 비용을 적습니다.", "Choose a vehicle before entering mileage and cost.", "車を選んで走行距離と費用を入力します。")),
      f(T("구간 연비와 전비", "Efficiency by interval", "区間ごとの燃費・電費"), T("연료 1L 또는 전력 1kWh당 주행거리를 봅니다.", "See distance per liter or per kWh.", "1Lまたは1kWhあたりの走行距離を確認できます。")),
      f(T("정비 주기", "Service intervals", "整備の周期"), T("정비를 마치면 다음 기준일과 거리를 갱신합니다.", "Mark a service complete to update its next date and mileage.", "整備を完了すると次の目安日と距離が更新されます。")),
      f(T("월별 리포트", "Monthly reports", "月別レポート"), T("월별 지출과 연비 추이를 보고 CSV로 내보냅니다.", "Review monthly spending and efficiency trends and export a CSV.", "月別の支出と燃費の推移を確認し、CSVに書き出せます。")),
    ],
    vs: T("구독형 차량 관리 앱", "Subscription vehicle trackers", "サブスク型の車両管理アプリ"),
    compare: utilityComparison(STORAGE_ROW(T("기기 내 SQLite", "On-device SQLite", "端末内のSQLite"), T("차량 이력을 클라우드에 동기화하기도 함", "May sync service logs to the cloud", "整備履歴をクラウドに同期する場合がある"))),
    faq: [
      q(T("조금만 주유한 날도 기록하나요?", "Should I log partial fills?", "少しだけ給油した日も記録しますか？"),
        T("네. 두 번의 가득 주유 사이에 넣은 양을 합산해 구간 연비를 계산합니다.", "Yes. MileVault adds partial fills between full tanks when calculating efficiency.", "はい。満タンから次の満タンまでの継ぎ足し分も含めて燃費を計算します。")),
      q(T("주행거리가 짧아도 정비 시기를 알 수 있나요?", "What if I rarely drive?", "あまり走らない車の整備時期も分かりますか？"),
        T("거리와 기간을 모두 설정하면 먼저 다가오는 기준을 확인할 수 있습니다.", "Set both a mileage interval and a time interval to see which comes due first.", "距離と期間の両方を設定すると、先に近づく目安を確認できます。")),
    ],
    queries: ["offline fuel and EV charging log", "car maintenance tracker no subscription", "자동차 연비 정비 기록", "給油 EV充電 記録"],
  },
  {
    ...offlineUtility("streakgrid", "StreakGrid"),
    category: T("습관·금단 카운터", "Habit and quit tracker", "習慣・禁煙などの記録"), schemaCategory: "LifestyleApplication",
    h1: T("52주 타일로 습관을 돌아보고 끊은 뒤 아낀 돈을 확인하세요",
      "See 52 weeks of habits and estimate savings since you quit", "52週間の習慣と、やめてからの節約額をひと目で"),
    summary: T("매일 실천한 일은 타일로 채우고, 끊고 싶은 습관은 경과 시간으로 기록하세요. 다짐과 다시 시작한 이유는 공개 없이 기기에 남습니다.",
      "Fill a tile for each day you meet a goal. For habits you want to quit, track elapsed time and keep your reasons for restarting private on your device.",
      "目標を達成した日はタイルに色が付きます。やめたい習慣は経過時間で追い、決意や再挑戦の理由は端末内だけに残せます。"),
    features: [
      f(T("52주 보기", "52-week grid", "52週間の一覧"), T("하루 단위로 실천한 날을 한눈에 봅니다.", "Spot active days across the past 52 weeks.", "過去52週間の達成日を見渡せます。")),
      f(T("유연한 주간 목표", "Flexible weekly goals", "柔軟な週間目標"), T("요일을 고정하지 않고 주당 실천 일수를 정합니다.", "Set a number of days per week without choosing weekdays.", "曜日を固定せず、週に何日続けるかを決めます。")),
      f(T("금단 카운터", "Quit counter", "経過時間カウンター"), T("시작 시각부터 지난 시간과 절약액 추정치를 봅니다.", "Track time since quitting and estimated savings.", "開始からの経過時間と節約額の目安を表示します。")),
      f(T("다시 시작하기", "Restart history", "再挑戦の履歴"), T("이전 기간과 이유를 남기고 새로 시작합니다.", "Keep the previous run and reason when you restart.", "前回の期間と理由を残して再開できます。")),
    ],
    vs: T("구독형 습관 앱", "Subscription habit trackers", "サブスク型の習慣管理アプリ"),
    compare: utilityComparison(row(T("기록 공개", "Sharing", "記録の公開"), T("공개 커뮤니티 없음", "No public community", "公開コミュニティなし"), T("그룹 챌린지를 제공하기도 함", "May offer group challenges", "グループで挑戦できる場合がある"))),
    faq: [
      q(T("절약액은 어떻게 계산하나요?", "How are savings estimated?", "節約額はどう計算しますか？"),
        T("입력한 하루 비용을 경과 시간에 비례해 계산합니다. 실제 계좌 잔액과는 관계가 없습니다.", "StreakGrid prorates the daily cost you enter by time elapsed. It does not read your bank balance.", "入力した1日分の費用を経過時間に応じて計算します。口座残高は参照しません。")),
      q(T("다짐을 다른 사람이 볼 수 있나요?", "Are my pledges published?", "決意のメモは公開されますか？"),
        T("공개 피드가 없습니다. 다짐과 금단 이력은 오프라인으로 기기에 보관합니다.", "There is no public feed. Pledges and quit history stay offline on your device.", "公開フィードはありません。決意や過去の記録は端末内に保存されます。")),
    ],
    queries: ["offline 52 week habit tracker", "private quit counter with savings", "금단 절약액 카운터", "習慣 記録 52週間"],
  },
  {
    ...offlineUtility("passdeck", "PassDeck"),
    category: T("멤버십·쿠폰 지갑", "Loyalty card wallet", "会員証・クーポン"), schemaCategory: "ShoppingApplication",
    h1: T("계산대에서 멤버십 바코드와 QR 코드를 오프라인으로 여세요",
      "Show loyalty barcodes and QR codes offline at checkout", "レジで会員証のバーコードやQRコードをオフライン表示"),
    summary: T("매장마다 흩어진 멤버십 카드와 쿠폰을 한 지갑에 모으세요. 계산대에서는 광고 없이 코드를 크게 띄우고, 휴대폰을 바꿀 때는 암호화 백업으로 옮깁니다.",
      "Keep store cards and coupons together. Open a full-screen code without ads at the register, then move your wallet to a new phone with an encrypted backup.",
      "お店ごとの会員証とクーポンをひとつに。レジでは広告なしでコードを大きく表示し、機種変更時には暗号化バックアップで移せます。"),
    features: [
      f(T("카드 등록", "Add a card", "カード登録"), T("카메라로 읽거나 번호를 직접 입력합니다.", "Scan with the camera or type the number.", "カメラで読み取るか、番号を手入力します。")),
      f(T("전체 화면 코드", "Full-screen codes", "全画面コード"), T("바코드와 QR 코드를 밝은 배경에 띄웁니다.", "Show a barcode or QR code against a bright background.", "明るい背景にバーコードやQRコードを表示します。")),
      f(T("쿠폰 만료일", "Coupon expiry", "有効期限"), T("만료가 가까운 쿠폰부터 확인합니다.", "Review coupons in order of expiry.", "期限が近いクーポンから確認できます。")),
      f(T("암호화 지갑", "Encrypted wallet", "暗号化ウォレット"), T("카드와 쿠폰은 기기 안에서 SQLCipher로 암호화합니다.", "SQLCipher encrypts cards and coupons on your device.", "端末内でカードとクーポンをSQLCipherで暗号化します。")),
    ],
    vs: T("구독형 카드 지갑", "Subscription card wallets", "サブスク型のカード管理アプリ"),
    compare: utilityComparison(row(T("기기 이전", "Phone transfer", "機種変更"), T("암호화 파일 복원", "Restore an encrypted file", "暗号化ファイルから復元"), T("계정 동기화 방식도 있음", "May use account sync", "アカウント同期を使う場合がある"))),
    faq: [
      q(T("Stocard를 대신해 어떤 카드를 넣을 수 있나요?", "Which cards can I keep in PassDeck as a Stocard alternative?", "Stocardの代わりにどんなカードを登録できますか？"),
        T("고정된 멤버십 바코드와 QR 코드를 지원합니다. 수시로 바뀌는 코드, NFC와 결제 카드는 지원하지 않습니다.", "Use static loyalty barcodes and QR codes. Rotating codes, NFC and payment cards are unsupported.", "固定の会員バーコードやQRコードに対応します。変動するコード、NFC、決済カードは対象外です。")),
      q(T("새 휴대폰으로 어떻게 옮기나요?", "How do I move to a new phone?", "新しいスマホにどう移しますか？"),
        T("기존 기기에서 XChaCha20-Poly1305로 암호화한 백업을 만들고 새 기기에서 같은 비밀번호로 복원합니다.", "Create an XChaCha20-Poly1305 encrypted backup on the old phone. Restore it with the same password on the new one.", "旧端末でXChaCha20-Poly1305暗号化バックアップを作り、新端末で同じパスワードを使って復元します。")),
    ],
    queries: ["offline Stocard alternative", "loyalty barcode wallet encrypted backup", "멤버십 바코드 지갑", "会員証 オフライン"],
  },
  {
    ...offlineUtility("tempohiit", "TempoHIIT"),
    category: T("오디오 인터벌 타이머", "Audio interval timer", "音声インターバルタイマー"), schemaCategory: "SportsApplication",
    h1: T("화면을 보지 않고 소리로 타바타·HIIT·복싱 구간을 구분하세요",
      "Time Tabata, HIIT and boxing rounds by sound", "画面を見ずに音で分かるタバタ・HIIT・ボクシングタイマー"),
    summary: T("운동과 휴식이 바뀔 때 기기에서 만든 신호음이 울립니다. 운동 중에는 광고 없이 남은 시간과 다음 구간을 보여 줍니다.",
      "Locally synthesized cues mark the switch between work and rest. The ad-free timer shows time remaining and what comes next, even offline.",
      "運動と休憩の切り替えを端末で合成した音で知らせます。オフラインでも残り時間と次の区間を広告なしで表示します。"),
    features: [
      f(T("기본 루틴", "Presets", "プリセット"), T("타바타, HIIT 또는 복싱 루틴을 선택합니다.", "Start with Tabata, HIIT or boxing.", "タバタ、HIIT、ボクシングから選べます。")),
      f(T("맞춤 타이머", "Custom timers", "カスタムタイマー"), T("운동·휴식 시간과 반복 횟수를 저장합니다.", "Save work time, rest time and rounds.", "運動時間、休憩時間、回数を保存します。")),
      f(T("구간 신호", "Interval cues", "切り替えの合図"), T("비프음, 복싱 벨 또는 진동을 선택합니다.", "Choose beeps, a boxing bell or vibration.", "電子音、ゴング、振動から選べます。")),
      f(T("실행 기록", "Session history", "実行履歴"), T("지난 운동을 기록 탭에서 다시 봅니다.", "Review previous workouts in History.", "履歴で過去のトレーニングを振り返れます。")),
    ],
    vs: T("구독형 운동 타이머", "Subscription workout timers", "サブスク型の運動タイマー"),
    compare: utilityComparison(row(T("루틴 저장", "Saved routines", "ルーティンの保存"), T("무료로 기기에 저장", "Save locally for free", "端末に無料で保存"), T("유료 플랜에 포함되기도 함", "May require a paid plan", "有料プランに含まれる場合がある"))),
    faq: [
      q(T("소리 파일을 내려받아야 하나요?", "Do I need to download audio files?", "音声ファイルのダウンロードは必要ですか？"),
        T("아니요. 기기에서 신호음을 합성합니다. 운동 중에는 타이머 화면을 열어 두세요.", "No. The phone synthesizes cues locally. Keep the timer in the foreground to hear them.", "いいえ。端末で合図の音を作るため、運動中はタイマー画面を開いたままにしてください。")),
      q(T("운동 중 배너가 나오나요?", "Will a banner interrupt a round?", "運動中にバナーが出ますか？"),
        T("실행 화면에는 광고가 없습니다. 광고가 켜진 경우 기록 탭 하단에만 배너가 나옵니다.", "The running timer has no ads. When enabled, banners appear only at the bottom of History.", "実行画面に広告はありません。広告が有効な場合も履歴の下部だけに表示します。")),
    ],
    queries: ["offline HIIT interval timer with audio", "Tabata boxing round timer", "복싱 인터벌 타이머", "タバタ タイマー 音"],
  },
  {
    ...offlineUtility("subradar", "SubRadar"),
    category: T("구독·고정비 관리", "Subscriptions and recurring costs", "サブスク・固定費管理"), schemaCategory: "FinanceApplication",
    h1: T("무료 체험 종료일과 다음 구독 결제일을 미리 확인하세요",
      "Get reminders before free trials end and subscriptions renew", "無料体験の終了日とサブスクの更新日を事前に確認"),
    summary: T("은행 로그인 없이 구독료와 결제 주기를 직접 기록하세요. 체험이 끝나는 날과 다음 결제일을 기기 알림으로 받고 월·연 고정비를 비교합니다.",
      "Enter prices and billing cycles without a bank login. Local reminders flag trial deadlines and renewals, and offline totals show monthly and annual costs.",
      "銀行にログインせず、料金と請求周期を入力。体験終了や更新を端末の通知で確認し、月間と年間の固定費をオフラインで比較できます。"),
    features: [
      f(T("무료 체험", "Free trials", "無料体験"), T("종료가 임박한 체험부터 봅니다.", "See which trial ends first.", "終了が近い体験から表示します。")),
      f(T("사전 알림", "Local reminders", "事前通知"), T("결제일 전에 기기에서 알림을 받습니다.", "Schedule a device alert before renewal.", "更新前に端末で通知を受け取れます。")),
      f(T("고정비 환산", "Cost breakdown", "固定費の換算"), T("다른 결제 주기를 월·연 기준으로 맞춰 봅니다.", "Compare billing cycles on a monthly or yearly basis.", "異なる請求周期を月額・年額に換算します。")),
      f(T("가격 이력", "Price history", "料金の履歴"), T("가격이 바뀐 구독의 이전 금액을 확인합니다.", "Look back at earlier prices after a change.", "料金改定前の金額を確認できます。")),
    ],
    vs: T("구독형 가계 관리 앱", "Subscription budgeting apps", "サブスク型の家計管理アプリ"),
    compare: utilityComparison(row(T("결제 내역", "Billing data", "請求データ"), T("은행 연결 없이 직접 입력", "Manual entry without bank access", "銀行連携なしで手入力"), T("계좌 연동을 제공하기도 함", "May import bank transactions", "口座連携に対応する場合がある"))),
    faq: [
      q(T("은행 비밀번호가 필요한가요?", "Do I need online banking credentials?", "銀行のパスワードは必要ですか？"),
        T("아니요. 직접 입력한 금액과 날짜를 기기에 저장합니다.", "No. SubRadar stores the amounts and dates you enter on your device.", "いいえ。自分で入力した金額と日付を端末に保存します。")),
      q(T("목록에서 지우면 구독이 해지되나요?", "Does removing an entry cancel my subscription?", "一覧から削除すると解約できますか？"),
        T("아니요. 실제 해지는 결제한 서비스나 스토어에서 진행해야 합니다.", "No. Cancel with the provider or store where you signed up.", "いいえ。契約したサービスやストアで解約してください。")),
    ],
    queries: ["offline subscription tracker without bank login", "free trial renewal reminder", "구독 갱신 알림", "無料体験 終了 通知"],
  },
  {
    ...offlineUtility("unitcraft", "UnitCraft"),
    category: T("여행 환율·단위 변환", "Travel and unit converter", "旅行・単位換算"), schemaCategory: "TravelApplication",
    h1: T("여행지에서 환율과 팁, 단위와 옷 사이즈를 오프라인으로 계산하세요",
      "Convert currencies, tips, units and clothing sizes offline", "旅先の通貨・チップ・単位・服のサイズをオフラインで換算"),
    summary: T("현지 가격을 익숙한 통화로 바꾸고 세금과 팁을 더해 각자 낼 금액을 확인하세요. 통신이 끊겨도 참고 환율과 국제 사이즈표를 볼 수 있습니다.",
      "Convert a local price, add tax and a tip, then split the bill. Stored reference rates and international size charts work without roaming data.",
      "現地価格を換算し、税とチップを加えて割り勘に。通信できない場所でも参考レートや各国のサイズ表を確認できます。"),
    features: [
      f(T("환율 설정", "Custom rates", "レートの設定"), T("저장된 참고 환율을 직접 바꿀 수 있습니다.", "Replace a stored reference rate with your own.", "保存済みの参考レートを変更できます。")),
      f(T("팁과 세금", "Tips and tax", "チップと税"), T("팁과 세금을 더한 합계를 인원수로 나눕니다.", "Split the total including tax and tip.", "税とチップを含む合計を人数で割ります。")),
      f(T("단위 변환", "Unit conversion", "単位換算"), T("온도와 길이 등 자주 쓰는 단위를 바꿉니다.", "Convert everyday units such as temperature and length.", "温度や長さなど身近な単位を換算します。")),
      f(T("신발과 의류", "Shoes and clothing", "靴と衣類"), T("국가마다 다른 사이즈 표기를 비교합니다.", "Compare size labels across countries.", "国ごとに異なるサイズ表記を比較します。")),
    ],
    vs: T("구독형 환산 앱", "Subscription converters", "サブスク型の換算アプリ"),
    compare: utilityComparison(row(T("환율 기준", "Exchange rates", "為替レート"), T("오프라인 참고값·직접 수정", "Stored or manually edited rates", "保存済みの参考値・手入力"), T("온라인 시세를 제공하기도 함", "May offer online rate feeds", "オンライン配信を使う場合がある"))),
    faq: [
      q(T("실시간 환율인가요?", "Are these live exchange rates?", "リアルタイムの為替レートですか？"),
        T("저장된 참고 환율입니다. 실제 적용 환율은 은행이나 카드사에 확인하세요.", "These are reference rates. Check the applicable rate with your bank or card issuer.", "保存された参考値です。適用レートは銀行やカード会社にご確認ください。")),
      q(T("계산 도중 광고가 키패드를 가리나요?", "Do ads appear on the keypad?", "テンキーに広告が出ますか？"),
        T("키패드에는 광고가 없습니다. 광고가 켜져도 프리셋 목록 하단에만 표시합니다.", "The keypad stays ad-free. Optional banners appear only below the presets list.", "テンキーには表示しません。広告が有効な場合もプリセット一覧の下部だけです。")),
    ],
    queries: ["offline travel currency tip calculator", "international shoe clothing size converter", "여행 환율 팁 계산기", "海外 靴 サイズ 換算"],
  },
  {
    ...offlineUtility("levelkit", "LevelKit"),
    category: T("수평계·각도기·나침반·눈금자", "Level, angle gauge, compass and ruler", "水平器・分度器・コンパス・定規"), schemaCategory: "UtilitiesApplication",
    h1: T("휴대폰으로 선반의 수평과 기울기, 방향과 길이를 확인하세요",
      "Check level, slope, direction and length with your phone", "スマホで棚の水平や傾き、方角、長さを確認"),
    summary: T("선반이 기울었는지 살피거나 작은 물건을 잴 때 필요한 도구를 한곳에 모았습니다. 센서 값은 기기에서 바로 처리하고 측정 중에는 광고가 없습니다.",
      "Level a shelf or size a small part with an offline toolkit. Sensor readings are processed on your phone in real time, with no ads on measurement screens.",
      "棚の傾きや小物の長さを調べる道具をひとつに。センサーの値は端末でリアルタイムに処理し、計測画面に広告は表示しません。"),
    features: [
      f(T("기포 수평계", "Bubble level", "気泡式水平器"), T("두 축의 기울기를 보며 수평을 맞춥니다.", "Check tilt along two axes.", "2軸の傾きを見ながら水平を合わせます。")),
      f(T("각도기", "Angle gauge", "分度器"), T("영점을 맞춘 뒤 각도와 경사율을 봅니다.", "Set a zero point and read degrees or percent grade.", "ゼロ点を合わせ、角度や勾配を確認します。")),
      f(T("나침반", "Compass", "コンパス"), T("자기장 센서가 있는 기기에서 방향을 확인합니다.", "Read headings on devices with a magnetometer.", "磁気センサー搭載端末で方角を確認します。")),
      f(T("화면 눈금자", "Screen ruler", "画面定規"), T("화면에 맞게 보정한 눈금으로 cm와 인치를 잽니다.", "Calibrate the scale to read centimeters and inches.", "目盛りを補正してセンチとインチで測れます。")),
    ],
    vs: T("구독형 측정 앱", "Subscription measuring apps", "サブスク型の計測アプリ"),
    compare: utilityComparison(row(T("측정 도구", "Tool access", "ツールの利用"), T("네 가지 도구를 무료로 사용", "Four tools included for free", "4つの道具を無料で利用"), T("일부 도구가 유료일 수 있음", "Some tools may need a plan", "一部の機能が有料の場合がある"))),
    faq: [
      q(T("평평한 곳에서 기울기가 표시되면 어떻게 하나요?", "Why does a flat surface show a tilt?", "平らな面でも傾きが出るときは？"),
        T("케이스의 돌출부를 확인하고 평평한 기준면에서 영점을 다시 맞추세요. 정확도는 기기와 보정 상태에 따라 달라집니다.", "Check for a raised case edge and reset zero on a flat reference surface. Accuracy varies by device and calibration.", "ケースの出っ張りを確認し、平らな基準面でゼロ点を調整してください。精度は端末や補正状態で変わります。")),
      q(T("나침반 방향이 왜 바뀌나요?", "Why does the compass heading change?", "コンパスの向きがずれるのはなぜですか？"),
        T("주변 자석이나 금속이 센서에 영향을 줄 수 있습니다. 거리를 두고 다시 확인하세요.", "Nearby magnets or metal can affect the sensor. Move away and check again.", "近くの磁石や金属が影響することがあります。離れて再度確認してください。")),
    ],
    queries: ["offline bubble level and protractor", "phone compass calibrated screen ruler", "기포 수평계 각도기", "スマホ 水平器 定規"],
  },
  {
    ...offlineUtility("shiftflow", "ShiftFlow"),
    category: T("교대 근무표·급여 추정", "Shift calendar and pay estimates", "シフト表・給与の試算"), schemaCategory: "BusinessApplication",
    h1: T("3교대와 아르바이트 근무표를 짜고 야간·주휴수당을 예상하세요",
      "Plan rotating shifts and estimate night and weekly holiday pay", "3交替やアルバイトのシフトを組み、夜勤手当を試算"),
    summary: T("반복하는 교대 패턴을 달력에 채우고 바뀐 날만 수정하세요. 근무 시간과 시급으로 급여를 추정하고 근무표는 ICS 파일로 옮길 수 있습니다.",
      "Fill an offline calendar with a repeating rotation and edit individual shifts. Estimate pay from hours and rates, then export your schedule as an ICS file.",
      "オフラインのカレンダーに交替パターンを入れ、変更日だけ修正。勤務時間と時給から給与を試算し、予定をICSファイルに書き出せます。"),
    features: [
      f(T("교대 패턴", "Rotations", "交替パターン"), T("주간·야간·휴무 순서를 정해 달력에 채웁니다.", "Repeat day, night and rest days on the calendar.", "日勤・夜勤・休みの順番をカレンダーに反映します。")),
      f(T("자정 넘는 근무", "Overnight shifts", "日をまたぐ勤務"), T("다음 날 끝나는 근무의 야간 시간을 집계합니다.", "Count night hours even when a shift ends the next day.", "翌日に終わるシフトも夜間の時間を集計します。")),
      f(T("수당 추정", "Allowance estimates", "手当の目安"), T("설정한 시급으로 야간·주휴수당을 추정합니다.", "Estimate night premiums and Korean weekly holiday pay using your hourly rate.", "時給をもとに夜勤手当や韓国の週休手当を試算します。")),
      f(T("ICS 내보내기", "ICS export", "ICS書き出し"), T("근무표 파일을 다른 캘린더에 가져올 수 있습니다.", "Import a schedule file into another calendar.", "シフト表を別のカレンダーに取り込めます。")),
    ],
    vs: T("구독형 근무표 앱", "Subscription shift planners", "サブスク型のシフト管理アプリ"),
    compare: utilityComparison(row(T("일정 공유", "Calendar sharing", "予定の共有"), T("ICS 파일 내보내기", "Export an ICS file", "ICSファイルで書き出し"), T("팀 계정을 쓰기도 함", "May use team accounts", "チームアカウントを使う場合がある"))),
    faq: [
      q(T("예상 급여가 실제 지급액과 같나요?", "Is the pay estimate my final paycheck?", "試算額は実際の支給額と同じですか？"),
        T("입력한 시간과 수당 설정에 따른 참고 금액입니다. 실제 지급액은 급여명세서로 확인하세요.", "The estimate uses your hours and allowance settings. Check your payslip for the actual amount.", "勤務時間と手当の設定に基づく目安です。実際の金額は給与明細で確認してください。")),
      q(T("가족에게 근무표를 보낼 수 있나요?", "Can I share shifts with family?", "家族にシフトを共有できますか？"),
        T("근무표를 ICS로 내보내 원하는 사람에게 파일을 보내세요. 받은 사람이 캘린더에 가져올 수 있습니다.", "Export an ICS file and send it to the person you choose. They can import it into their calendar.", "ICSファイルを書き出して相手に送ると、相手のカレンダーに取り込めます。")),
    ],
    queries: ["offline rotating shift calendar ICS export", "night shift pay estimate", "3교대 근무표 주휴수당 계산기", "シフト表 夜勤手当"],
  },
];

export const landing = (slug: string) => landings.find(app => app.slug === slug);

export const availabilityFaq = (app: Landing): { q: Tri; a: Tri } => {
  const n = app.name;
  const qq = T(`${n[0]} 앱은 App Store나 Google Play에서 받을 수 있나요?`, `Is ${n[1]} on the App Store or Google Play?`, `${n[2]}はApp StoreやGoogle Playで入手できますか?`);
  const a: Record<Status, Tri> = {
    dev: T(`아직은 아닙니다. ${n[0]} 앱은 개발 중이며 App Store와 Google Play 출시를 준비하고 있습니다. 출시 소식과 지원은 이 페이지에서 안내합니다.`,
      `Not yet. ${n[1]} is in development and being prepared for the App Store and Google Play. Release news and support are posted on this page.`,
      `まだです。${n[2]}は開発中で、App StoreとGoogle Playでの配信を準備しています。配信のお知らせとサポートはこのページで案内します。`),
    prestore: T(`아직은 아닙니다. ${n[0]} 앱은 App Store와 Google Play 출시를 준비하고 있으며, 출시되면 이 페이지에서 안내합니다.`,
      `Not yet. ${n[1]} is being prepared for release on the App Store and Google Play; this page will announce it.`,
      `まだです。${n[2]}はApp StoreとGoogle Playでの配信を準備中で、配信時にこのページでお知らせします。`),
    apk: T(`스토어 출시 전입니다. 지금은 이 홈페이지에서 Android APK를 직접 받을 수 있습니다.`,
      `Not in the stores yet. You can download the Android APK directly from this website.`,
      `ストア配信前です。現在はこのサイトからAndroid APKを直接ダウンロードできます。`),
    web: T(`${n[0]}는 지금 웹에서 사용할 수 있고, 모바일 앱은 별도로 개발 중입니다.`,
      `${n[1]} is available on the web now; the mobile app is in separate development.`,
      `${n[2]}は現在Webで利用でき、モバイルアプリは別途開発中です。`),
  };
  return { q: qq, a: a[app.status] };
};

export const pricingFaq = (app: Landing): { q: Tri; a: Tri } => ({
  q: T(`${app.name[0]} 앱은 무료인가요? 구독이 있나요?`, `Is ${app.name[1]} free? Is there a subscription?`, `${app.name[2]}は無料ですか? サブスクはありますか?`),
  a: modelText[app.model],
});

/** The four FAQ entries shown on each page and in FAQPage JSON-LD. */
export const faqs = (app: Landing) => [...app.faq, pricingFaq(app), availabilityFaq(app)];

export const hubCopy = {
  title: T(`산다 앱 ${landings.length}종 · 오프라인·계정 없는 유틸리티 앱`, `${landings.length} SANDA apps — offline, account-free utility apps`, `SANDAのアプリ${landings.length}本・オフライン&アカウント不要のユーティリティ`),
  h1: T("계정 없이, 기기 안에 기록을 남기는 산다 앱", "Utility apps that keep your data on your device", "アカウント不要、記録は端末の中に。SANDAのアプリ"),
  lead: T("단식·복약·튜너부터 가계부·주기 기록·성경 묵상까지. 산다 앱은 가입 없이 쓰고, 기록은 기기 안에 두며, 광고는 한 번 구매로 없앨 수 있게 만듭니다. 각 앱의 출시 상태를 그대로 표시합니다.",
    "From fasting, medication and tuning to budgeting, cycle tracking and Bible journaling. SANDA apps work without sign-up, keep records on your device, and let you remove ads with one purchase. Each app's real release status is shown.",
    "断食・服薬・チューナーから家計簿・周期記録・聖書の黙想まで。SANDAのアプリは登録なしで使え、記録は端末内に保存し、広告は買い切りで消せます。各アプリの実際の配信状況をそのまま表示しています。"),
  description: T(`FastWell, TuneBeat, MileVault, PassDeck, ShiftFlow 등 산다 앱 ${landings.length}종의 기능과 출시 상태, 개인정보 처리방침을 확인하세요.`,
    `Explore ${landings.length} SANDA apps including FastWell, TuneBeat, MileVault, PassDeck and ShiftFlow. Check features, release status and privacy policies.`,
    `FastWell、TuneBeat、MileVault、PassDeck、ShiftFlowなどSANDAのアプリ全${landings.length}本の機能、配信状況、プライバシーポリシーを確認できます。`),
};

export const ui = {
  apps: T("앱", "Apps", "アプリ"),
  home: T("홈", "Home", "ホーム"),
  allApps: T("산다 앱 전체", "All SANDA apps", "SANDAのアプリ一覧"),
  features: T("핵심 기능", "Key features", "主な機能"),
  compare: T("구독형 앱과 무엇이 다른가요", "How it differs from subscription apps", "サブスク型アプリとの違い"),
  item: T("항목", "", "項目"),
  compareNote: T("비교 열은 같은 분야 앱에서 흔한 구조를 설명하며 특정 제품의 현재 조건이 아닙니다.",
    "The comparison column describes common structures in this category, not any specific product's current terms.",
    "比較欄はこの分野でよくある仕組みを示すもので、特定製品の現在の条件ではありません。"),
  faq: T("자주 묻는 질문", "Frequently asked questions", "よくある質問"),
  get: T("다운로드와 출시 알림", "Download and release updates", "ダウンロードと配信のお知らせ"),
  notify: T("출시 알림 요청", "Ask for a release notice", "配信のお知らせを受け取る"),
  support: T("고객지원", "Support", "サポート"),
  privacy: T("개인정보 처리방침", "Privacy policy", "プライバシーポリシー"),
  deletion: T("데이터 삭제 안내", "Data deletion", "データ削除"),
  apk: T("Android APK 다운로드", "Download the Android APK", "Android APKをダウンロード"),
  openWeb: T("웹에서 열기", "Open on the web", "Webで開く"),
  tryTool: T("무료 웹 도구로 먼저 써 보기", "Try the free web tool first", "無料のWebツールで試す"),
  toolsHub: T("산다 무료 웹 도구 모음", "SANDA free web tools", "SANDAの無料Webツール"),
  guide: T("대안 비교 가이드", "Alternatives guide", "代替アプリ比較ガイド"),
  offlineNote: T("핵심 기능은 인터넷 없이 동작합니다. 광고가 켜진 스토어 빌드는 광고 표시와 구매 확인에만 네트워크를 사용합니다.",
    "Core features work without internet. Store builds with ads enabled use the network only to show ads and verify purchases.",
    "主な機能はインターネットなしで動作します。広告が有効なストア版は、広告表示と購入確認にのみ通信を使います。"),
  policyNote: T("정책 문서는 한국어와 영어로 제공합니다.", "Policy documents are available in Korean and English.", "ポリシー文書は韓国語と英語で提供しています。"),
  language: T("언어", "Language", "言語"),
  details: T("자세히 보기", "View details", "詳しく見る"),
};

export const langLabel: Record<Lang, string> = { ko: "KO", en: "EN", ja: "JA" };
export const langName: Record<Lang, string> = { ko: "한국어", en: "English", ja: "日本語" };
export const ogLocale: Record<Lang, string> = { ko: "ko_KR", en: "en_US", ja: "ja_JP" };

/** hreflang map for one route; x-default points at the English (global) page. */
export function alternates(pathFor: (lang: Lang) => string) {
  return {
    ko: absoluteUrl(pathFor("ko")), en: absoluteUrl(pathFor("en")), ja: absoluteUrl(pathFor("ja")),
    "x-default": absoluteUrl(pathFor("en")),
  };
}
