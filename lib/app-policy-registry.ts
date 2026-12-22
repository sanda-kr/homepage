/**
 * 출시 대상 앱의 한국어·영어 개인정보 처리방침, 고객지원, 데이터 삭제 안내 및 Connect 이용약관.
 * 광고·결제 문구는 각 앱 저장소의 기본값과 ops 원장(ADMOB-REVENUECAT-CONSOLE-INVENTORY, 2026-12-22)을 따른다.
 * 기본 빌드는 commerce `off`이고, 스토어 출시 빌드에서만 AdMob(UMP)·RevenueCat이 켜질 수 있다.
 */
export type Bi = readonly [ko: string, en: string];

/** 스토어 빌드에서 AdMob + RevenueCat을 켤 수 있는 앱. */
type StoreCommerce = { kind: "store"; records: Bi; npa?: boolean; extra?: Bi[] };
/** 광고·결제가 없는 앱, 또는 사실을 그대로 적는 앱. */
type FixedCommerce = { kind: "fixed"; text: Bi[] };

export type PolicyEntry = {
  slug: string;
  name: Bi;
  category: Bi;
  /** 개인정보 처리방침: 앱이 다루는 데이터. */
  data: Bi[];
  children?: Bi;
  /** 권한과 네트워크. */
  permissions: Bi[];
  commerce: StoreCommerce | FixedCommerce;
  connect?: { offline: Bi; sharing: Bi; limitation: Bi };
  bannerScreen?: readonly [ko: string, en: string, ja: string];
  /** 고객지원: 문의 전에 확인할 것. */
  support: Bi[];
  /** 데이터 삭제 방법. */
  deletion: Bi[];
  /** 저작권·출처 고지. */
  notice?: Bi[];
};

export const POLICY_EFFECTIVE: Bi = ["2026년 12월 22일", "December 22, 2026"];

const BACKUP_IOS: Bi = [
  "Android에서는 앱 데이터를 기기 자동 백업에 포함하지 않습니다. iPhone에서는 기기의 iCloud 또는 컴퓨터 백업 설정에 따라 앱 데이터가 백업에 포함될 수 있습니다.",
  "On Android, app data is excluded from automatic device backup. On iPhone, app data may be included in iCloud or computer backups depending on your device settings.",
];
const NO_ACCOUNT: Bi = [
  "회원가입이나 로그인이 없고, 입력한 기록을 회사 서버로 보내지 않습니다.",
  "There is no sign-up or login, and the records you enter are not sent to SANDA servers.",
];
const UNINSTALL: Bi = [
  "앱을 삭제하면 기기 안의 앱 데이터가 함께 지워집니다. 직접 내보내거나 공유한 사본은 보관한 곳에서 따로 삭제해 주세요.",
  "Uninstalling the app removes its data from the device. Delete any copies you exported or shared from wherever you stored them.",
];

/** Offline utilities share the same store identifiers and one optional footer banner. */
function utilityPolicy(app: {
  slug: string; name: string; category: Bi; records: Bi; data: Bi; children?: Bi; permissions: Bi;
  placement: string; screen: Bi | NonNullable<PolicyEntry["bannerScreen"]>; protectedScreen?: Bi; support: Bi; deletion: Bi;
}): PolicyEntry {
  const { slug, name, screen, placement, protectedScreen } = app;
  const product = slug + "_remove_ads";
  const banner: Bi = [
    `스토어 버전에서 광고를 켜면 ${screen[0]} 하단(${placement})에만 비개인화 배너를 표시할 예정입니다.${protectedScreen ? " " + protectedScreen[0] + "에는 광고가 없습니다." : ""}`,
    `If ads are enabled in the store version, the only planned placement is a non-personalized banner at the bottom of ${screen[1]} (${placement}).${protectedScreen ? " No ads appear on " + protectedScreen[1] + "." : ""}`,
  ];
  return {
    slug, name: [name, name], category: app.category,
    bannerScreen: screen.length === 3 ? screen : undefined,
    data: [app.data, NO_ACCOUNT], children: app.children,
    permissions: [app.permissions],
    commerce: { kind: "store", records: app.records, npa: true, extra: [
      banner,
      [`광고 제거(${product}, ad_free)는 한 번 구매하는 상품이며 구독이 아닙니다.`,
        `Ad removal (${product}, ad_free) is a one-time purchase, not a subscription.`],
    ] },
    support: [app.support],
    deletion: [app.deletion, UNINSTALL],
  };
}

export const policies: readonly PolicyEntry[] = [
  {
    slug: "mililife", name: ["밀리라이프", "MiliLife"], category: ["한국 군 복무", "Military service in Korea"],
    data: [
      ["별명, 군별과 부대 테마, 화면에 표시할 부대 이름(선택), 입대일, 전역일 보정값, 급여 예정일, 급여·지출 기록, 적금 계획, 체력 측정 기록과 루틴, 개인 일정, 화면 설정을 기기 안의 데이터베이스에 저장합니다.",
        "MiliLife stores your nickname, branch and unit theme, an optional unit name, enlistment date, discharge-date adjustment, payday, pay and spending entries, savings plans, fitness results and routines, personal events and display settings in an on-device database."],
      NO_ACCOUNT,
      ["설정에서 백업을 내보내면 전체 기록이 담긴 JSON 파일을 기기의 공유 메뉴로 전달합니다. 받을 곳은 직접 고르며, 그 사본은 선택한 곳의 정책에 따라 관리됩니다.",
        "Exporting a backup in Settings creates a JSON file with all records and hands it to your device's share sheet. You choose where it goes, and that copy is governed by the destination's policy."],
      BACKUP_IOS,
    ],
    permissions: [["휴가 복귀나 일정 알림을 예약할 때 알림 권한을 요청합니다. 카메라, 마이크, 위치 권한은 사용하지 않습니다.",
      "Notification permission is requested only to schedule leave-return or event reminders. Camera, microphone and location are not used."]],
    commerce: { kind: "store", records: ["복무 일정·급여·지출·체력 기록", "service dates, pay, spending and fitness entries"] },
    support: [["전역일이나 급여가 실제와 다르면 입력값과 기기 시간대를 먼저 확인해 주세요. 앱의 계산은 공개 자료를 바탕으로 한 참고값이며 공식 복무기록이 아닙니다. 부대 근무표, 위치 같은 보안 정보는 문의에 적지 마세요.",
      "If a discharge date or pay looks wrong, check your input and the device time zone first. Calculations are reference values based on public data, not official service records. Do not include unit rosters, locations or other sensitive information in support requests."]],
    deletion: [
      ["설정의 ‘로컬 백업과 초기화’에서 ‘기기 내 모든 기록 삭제하기’를 누르면 저장된 기록과 예약된 알림이 모두 지워집니다.",
        "In Settings → Local backup & reset, tap “Delete all records on this device” to remove saved records and scheduled reminders."],
      UNINSTALL,
    ],
  },
  {
    slug: "rowdoro", name: ["Rowdoro", "Rowdoro"], category: ["모바일 데이터베이스", "Mobile database browser"],
    data: [
      ["Rowdoro는 연결 정보, 비밀번호, 조회한 행을 기기에 영구 저장하지 않습니다. 비밀번호는 연결하는 동안 메모리에만 두고, 앱이 백그라운드로 가면 지웁니다.",
        "Rowdoro does not permanently store connection details, passwords or the rows you view. Passwords stay in memory only while connected and are cleared when the app goes to the background."],
      ["앱은 사용자가 입력한 데이터베이스 서버에만 직접 연결하며 회사 서버나 중계 서버를 거치지 않습니다. 연결한 서버는 접속 시각, IP 주소, 실행된 조회를 기록할 수 있고, 그 기록은 해당 서버의 운영자가 관리합니다.",
        "The app connects directly to the database server you enter, never through SANDA or a relay. That server may log access time, IP address and queries; those logs are controlled by its operator."],
      ["시스템 파일 선택기로 고른 SQLite 파일은 앱의 임시 폴더에 사본을 만들어 읽고, 원본은 쓰기 모드로 열지 않습니다. 임시 사본은 작업을 닫거나 앱을 다시 시작하면 삭제합니다.",
        "SQLite files you pick are copied to the app's temporary folder and read from there; the original is never opened for writing. The temporary copy is deleted when you close it or restart the app."],
    ],
    permissions: [["iPhone에서는 같은 로컬 네트워크의 데이터베이스에 연결할 때 로컬 네트워크 권한을 요청합니다. Android에서는 화면 캡처를 막고 기기 자동 백업에 앱 데이터를 포함하지 않습니다.",
      "On iPhone, local network permission is requested when you connect to a database on your local network. On Android, screen capture is blocked and app data is excluded from automatic backup."]],
    commerce: { kind: "fixed", text: [["Rowdoro에는 광고, 인앱 결제, 분석·오류 수집 도구가 없으며 SANDA 계정도 없습니다.",
      "Rowdoro has no ads, in-app purchases, analytics or crash-reporting tools, and no SANDA account."]] },
    support: [["연결 문제는 데이터베이스 종류(PostgreSQL, MariaDB, SQLite 등)와 앱 버전만 알려 주세요. 비밀번호, 호스트 주소, 화면에 표시된 행 데이터는 보내지 마세요. 연결에서 편집을 허용해도 안전 검사를 통과한 행만 바꿀 수 있습니다.",
      "For connection issues, tell us only the database engine (PostgreSQL, MariaDB, SQLite, etc.) and app version. Never send passwords, hostnames or row data. Even when a connection allows edits, only rows that pass the safety check can be changed."]],
    deletion: [
      ["Rowdoro는 연결 정보와 조회 결과를 저장하지 않으므로 앱을 닫으면 지울 기록이 남지 않습니다. 연결을 닫아도 원격 데이터베이스나 원본 SQLite 파일은 삭제되지 않습니다.",
        "Rowdoro keeps no connection details or results, so nothing remains to delete after you close the app. Closing a connection never deletes the remote database or the original SQLite file."],
      UNINSTALL,
    ],
  },
  {
    slug: "somnilo", name: ["Somnilo", "Somnilo"], category: ["수면 사운드와 알람", "Sleep sounds and alarm"],
    data: [
      ["저장한 프리셋(이름, 사운드와 볼륨 구성), 알람(시각, 반복 요일, 다시 알림, 소리, 이름), 최근 재생 기록(시작·종료 시각, 재생한 사운드, 최대 30건), 앱 설정을 기기 안의 데이터베이스에 저장합니다.",
        "Somnilo stores presets (name, sounds and volumes), alarms (time, repeat days, snooze, sound, label), recent playback history (start/end time and sounds, up to 30 entries) and settings in an on-device database."],
      ["사운드는 녹음 음원 없이 기기에서 합성하고, 기상 알람은 운영체제의 알람으로 따로 등록합니다. 계정과 서버가 없으며 수면을 측정하지 않습니다.",
        "Sounds are synthesized on the device, and the wake alarm is registered separately with the operating system. There is no account or server, and sleep is not measured."],
      BACKUP_IOS,
    ],
    permissions: [
      ["기상 알람을 등록할 때 iPhone에서는 알람 권한(지원하지 않는 iOS에서는 알림 권한), Android에서는 알림과 정확한 알람 권한을 요청합니다. Android의 전체 화면 알람 권한은 잠금 화면에서 알람 화면을 띄우는 데 사용합니다.",
        "To schedule wake alarms, Somnilo asks for alarm permission on iPhone (notification permission on older iOS) and notification and exact-alarm permission on Android. Android's full-screen permission is used to show the alarm over the lock screen."],
      ["광고·결제 SDK가 포함되어 Android 앱에는 인터넷·네트워크 상태 권한이 있습니다. 광고·결제가 꺼진 빌드에서는 SDK를 시작하지 않습니다.",
        "Because the ad and purchase SDKs are included, the Android app declares internet and network-state permissions. Builds with commerce off do not start those SDKs."],
    ],
    commerce: { kind: "store", records: ["알람·프리셋·재생 기록", "alarms, presets and playback history"],
      extra: [["광고는 사운드 목록과 설정 화면에만 표시하며, 재생 중·알람·다시 알림 화면에는 표시하지 않습니다.",
        "Ads appear only on the sound list and settings screens, never during playback or on alarm and snooze screens."]] },
    support: [["알람이 울리지 않았다면 알람 화면의 상태를 확인해 주세요. 예약에 실패한 알람은 ‘예약됨’으로 표시하지 않습니다. Android는 정확한 알람과 전체 화면 알람 허용이 필요합니다. 계속되면 기기 모델과 OS 버전을 함께 알려 주세요. Somnilo는 의료기기가 아닙니다.",
      "If an alarm did not ring, check its status on the Alarms screen; alarms that failed to schedule are never shown as scheduled. Android needs exact-alarm and full-screen permission. If it keeps happening, tell us your device model and OS version. Somnilo is not a medical device."]],
    deletion: [
      ["설정의 ‘모든 데이터 지우기’를 누르면 알람, 프리셋, 기록, 설정이 삭제되고 예약된 알람이 취소됩니다. 최근 재생 기록만 따로 지울 수도 있습니다.",
        "Tap “Erase all data” in Settings to delete alarms, presets, history and settings and cancel scheduled alarms. You can also clear only the recent playback history."],
      UNINSTALL,
    ],
  },
  {
    slug: "posecut", name: ["포즈컷", "Posecut"], category: ["셀프 포토부스", "Photo booth"],
    data: [
      ["카메라 권한을 허용하면 네컷에 쓸 사진을 촬영합니다. 사진첩의 사진은 기기의 사진 선택기로 직접 고른 것만 사용합니다. 촬영본과 편집용 사본, 보정과 합성은 모두 기기 안에서 처리합니다.",
        "With camera permission, Posecut takes photos for your strip. Library photos are used only when you pick them with the system photo picker. Captures, editing copies, adjustments and compositing all happen on the device."],
      ["회원가입이나 로그인이 없고, 사진을 회사 서버로 올리거나 얼굴 인식 정보를 만들지 않습니다. 편집 중인 사본은 앱의 임시 폴더에 두고 편집을 마치면 지웁니다. 즐겨찾는 프레임 목록은 앱 폴더에 저장합니다.",
        "There is no sign-up, no photo upload to SANDA and no face-recognition data. Editing copies live in the app's temporary folder and are removed when you finish. Favorite frames are stored in the app folder."],
      BACKUP_IOS,
    ],
    permissions: [["카메라는 촬영 화면에서, 사진 추가 권한은 완성한 사진을 저장할 때 요청합니다. 마이크, 위치, 사진 위치정보 권한은 사용하지 않습니다.",
      "Camera permission is requested on the capture screen and photo-add permission when you save. Microphone, location and photo-location access are not used."]],
    commerce: { kind: "store", records: ["사진·촬영본·편집값", "photos, captures and edits"] },
    support: [["사진 저장이 안 되면 사진 권한과 남은 저장 공간을 확인하거나, 공유 버튼으로 보내 주세요. 문의에 실제 인물 사진을 첨부하지 마세요.",
      "If saving fails, check photo permission and free space, or send the strip with the share button instead. Please don't attach photos of people to support requests."]],
    deletion: [
      ["앱 안에는 따로 보관함이 없으며 편집용 사본은 편집을 마치면 지워집니다. 앱을 삭제하면 즐겨찾기 등 기기 안의 앱 데이터가 함께 지워집니다.",
        "There is no in-app library; editing copies are removed when you finish. Uninstalling removes favorites and other app data from the device."],
      ["사진첩에 저장했거나 공유한 사본은 해당 사진 앱이나 받은 앱에서 따로 삭제해 주세요.",
        "Delete copies saved to Photos or shared with other apps from those apps."],
    ],
  },
  {
    slug: "hushmark", name: ["Hushmark", "Hushmark"], category: ["생활 소음 일지", "Noise journal"],
    data: [
      ["소음 일지(발생 일시, 소음 종류, 지속 시간이나 횟수, 메모, 연결한 영상), 녹화한 원본 영상, 영상별 기록 파일(파일 해시, 크기, 녹화 시각, 기기 시간대, 길이), 언어 설정을 앱 전용 폴더에 저장합니다.",
        "Hushmark stores journal entries (time, noise type, duration or count, notes, linked video), original recordings, a record file per video (hash, size, recording time, time zone, length) and language settings in the app's private folder."],
      ["소리는 영상 파일 안에만 들어가며 소리 크기를 측정하거나 저장하지 않습니다. 계정과 서버 전송이 없고, 영상을 사진첩이나 서버에 저장하지 않습니다.",
        "Audio exists only inside video files, and loudness is never measured or stored. There is no account or upload, and videos are not saved to Photos or any server."],
      ["Android에서는 앱 데이터를 기기 자동 백업에 포함하지 않습니다. iPhone에서는 기록 폴더를 iCloud와 컴퓨터 백업에서 제외합니다.",
        "On Android, app data is excluded from automatic backup. On iPhone, the records folder is excluded from iCloud and computer backups."],
    ],
    permissions: [
      ["카메라와 마이크는 ‘촬영·녹음 동의를 받았어요’를 확인하고 ‘녹화 시작’을 누를 때만 켜지며, 녹화는 최대 60초입니다. 백그라운드·자동 녹화와 통화 녹음은 하지 않습니다.",
        "Camera and microphone turn on only after you confirm recording consent and tap Start recording, for up to 60 seconds. There is no background or automatic recording and no call recording."],
      ["광고·결제 SDK가 켜진 스토어 빌드에는 SDK가 인터넷·네트워크 상태·광고 ID(Android) 권한을 추가합니다. 일지와 영상은 계속 기기 안에만 있습니다.",
        "Store builds with the ad and purchase SDKs enabled add internet, network-state and (on Android) advertising-ID permissions through those SDKs. Journal entries and videos stay on the device."],
    ],
    commerce: { kind: "store", records: ["소음 일지·녹화 영상·음성", "noise journal entries, video and audio recordings"] },
    support: [["카메라·마이크 권한은 기기 설정에서 관리해 주세요. 다른 사람을 촬영하려면 동의가 필요하며, 문의에 원본 녹화물을 첨부하지 마세요. Hushmark는 공인 소음 측정기가 아니며 법적 효력을 보장하지 않습니다.",
      "Manage camera and microphone permissions in device settings. Get consent before recording others, and don't send original recordings to support. Hushmark is not a calibrated sound meter and does not guarantee legal validity."]],
    deletion: [
      ["현재 버전에는 앱 안에서 영상이나 일지를 지우는 기능이 없습니다. 기록을 모두 지우려면 앱을 삭제해 주세요. 앱을 삭제하면 기기 안의 앱 데이터가 함께 지워집니다.",
        "The current version has no in-app deletion for videos or entries. To remove everything, uninstall the app; uninstalling deletes its data from the device."],
      ["공유한 영상과 기록 파일은 받은 곳에서 따로 삭제해 주세요.",
        "Delete shared videos and record files at their destination."],
    ],
  },
  {
    slug: "nuvipet", name: ["Nuvipet", "Nuvipet"], category: ["디지털 반려 식물", "Digital plant companion"],
    data: [
      ["새싹의 이름과 상태, 돌봄 추억, 방 꾸미기 배치, 날짜별 기분, 메모, 진행 중인 타이머, 알림 설정을 앱 전용 폴더의 파일로 저장합니다. 이 파일은 암호화하지 않습니다.",
        "Nuvipet saves your sprout's name and state, care memories, room layout, daily moods, notes, running timers and reminder settings in a file in the app's private folder. The file is not encrypted."],
      NO_ACCOUNT,
      BACKUP_IOS,
    ],
    permissions: [["Nuvipet은 인터넷 권한을 요청하지 않습니다. 매일 돌봄 알림을 켤 때만 알림 권한을 요청하며, 기본값은 꺼짐입니다.",
      "Nuvipet does not request internet access. Notification permission is requested only if you turn on the daily care reminder, which is off by default."]],
    commerce: { kind: "fixed", text: [["이 버전은 광고 요청, 인앱 결제, 분석·오류 수집 도구를 사용하지 않습니다.",
      "This version makes no ad requests and has no in-app purchases, analytics or crash-reporting tools."]] },
    support: [["진행 기록이 보이지 않으면 같은 기기와 설치본인지 확인해 주세요. 기록은 기기에만 있으므로 백업 문자열 없이는 복구할 수 없습니다.",
      "If your progress is missing, check that you're on the same device and install. Records live only on the device, so they can't be recovered without a backup string."]],
    deletion: [
      ["‘백업과 복원’에서 ‘초기화’를 누르고 확인하면 펫, 방 가구, 저장된 기록이 모두 지워지고 새싹으로 돌아갑니다. 되돌릴 수 없습니다.",
        "In Backup & restore, tap Reset and confirm to erase your pet, furniture and all saved records. This cannot be undone."],
      UNINSTALL,
    ],
  },
  {
    slug: "sanda-ledger", name: ["산다가계부", "SANDA Ledger"], category: ["일상 가계부", "Personal budgeting"],
    connect: {
      offline: ["수입과 지출을 기록하고 예산과 잔액을 확인할 수 있습니다. 홈페이지에서 배포한 Android 1.1.0 APK에는 광고와 결제가 없습니다.",
        "Record income and expenses and check budgets and balances. The Android 1.1.0 APK from this website has no ads or purchases."],
      sharing: ["가족과 공유 장부에 거래를 함께 기록하고 기기 간에 동기화할 수 있습니다.",
        "You and your family can record transactions in a shared ledger and sync it across devices."],
      limitation: ["잔액과 통계는 사용자가 입력한 기록을 바탕으로 계산합니다. 앱은 실제 이체나 결제를 실행하지 않으며 재무 진단이나 투자 자문을 제공하지 않습니다.",
        "Balances and statistics are based on your entries. The app does not transfer money, make payments, assess your financial health or provide investment advice."],
    },
    data: [
      ["계좌 이름과 시작 잔액, 날짜별 거래·금액·분류·메모, 월 예산을 기기 안에 저장합니다. 입력한 장부와 실제 금융기관 잔액은 별개입니다.",
        "SANDA Ledger stores account names and starting balances, dated transactions with amounts, categories and notes, and monthly budgets on the device. Your ledger is separate from actual bank balances."],
      NO_ACCOUNT,
      ["장부를 내보내면 계좌와 거래가 포함됩니다. 공유 대상은 직접 선택하며, 사본은 선택한 앱이나 서비스에서 관리합니다.",
        "Exported ledgers contain accounts and transactions. You choose where to share them, and copies are managed by that app or service."],
    ],
    permissions: [["가계부 기본 기능에는 카메라, 위치, 연락처 권한이 필요하지 않습니다.",
      "Core ledger features need no camera, location or contacts permission."]],
    commerce: { kind: "store", records: ["가계부 계좌·거래·금액·메모·예산", "ledger accounts, transactions, amounts, notes and budgets"],
      extra: [["홈페이지에서 직접 배포한 Android 1.1.0 APK에는 광고와 결제가 없습니다. 기기 간 연결 공유 구독은 기능이 준비되어 별도로 안내하기 전에는 판매하지 않습니다.",
        "The Android 1.1.0 APK distributed on this website contains no ads or purchases. The device-sharing subscription will not be sold until that feature is ready and announced."]] },
    support: [["잔액이 맞지 않으면 계좌의 시작 잔액과 거래 날짜를 확인해 주세요. 실제 금액이나 계좌 번호를 문의에 적지 마세요.",
      "If balances don't match, check each account's starting balance and transaction dates. Please don't send real amounts or account numbers."]],
    deletion: [
      ["거래를 열어 삭제할 수 있습니다. 기기에서 앱 데이터를 지우거나 앱을 삭제하면 장부 전체가 지워집니다.",
        "Open a transaction to delete it. Clearing the app's data or uninstalling removes the entire ledger."],
      ["직접 내보낸 장부와 운영체제가 보관하는 기기 백업은 해당 위치에서 따로 관리해 주세요.",
        "Manage exported ledgers and operating-system backups where they are stored."],
    ],
  },
  {
    slug: "sanda-pocket", name: ["산다포켓", "SANDA Pocket"], category: ["오프라인 자료 보관", "Offline file library"],
    data: [
      ["묶음 이름, 파일 이름과 종류, 원본 주소, 전송 상태와 다운로드한 파일을 기기에 저장합니다. 회원가입 없이 사용할 수 있습니다.",
        "SANDA Pocket stores bundle names, file names and types, source URLs, transfer status and downloaded files on the device. No sign-up is needed."],
      ["입력한 주소를 열거나 파일을 받으면 기기가 해당 서버에 직접 요청하며, 그 서버와 페이지가 불러오는 외부 서비스는 IP 주소, 요청 경로, 접속 시각을 받을 수 있습니다. 예제 페이지와 파일은 회사의 GitHub Pages에서 제공합니다.",
        "Opening a URL or downloading contacts that host directly; it and any services its page loads may receive your IP address, request path and time. Sample pages and files are served from SANDA's GitHub Pages."],
    ],
    permissions: [["파일 다운로드를 위해 인터넷을 사용합니다. 카메라, 위치, 연락처 권한은 사용하지 않습니다.",
      "Internet access is used to download files. Camera, location and contacts are not used."]],
    commerce: { kind: "store", records: ["보관한 파일·주소·묶음", "saved files, URLs and bundles"],
      extra: [["홈페이지에서 배포한 Android 0.1.1에는 광고 요청, 스토어 결제, 회사 서버로의 보관함 동기화가 없습니다.",
        "The Android 0.1.1 build distributed on this website has no ad requests, store purchases or library sync to SANDA servers."]] },
    support: [["다운로드가 안 되면 HTTPS 주소인지, 배포자가 다운로드를 허용했는지 확인해 주세요. 사적인 링크나 실제 파일을 문의에 첨부하지 마세요.",
      "If a download fails, check that the address is HTTPS and that the publisher allows downloading. Please don't send private links or files to support."]],
    deletion: [
      ["앱 보관함에서 받은 파일과 묶음을 삭제할 수 있습니다. 기기에서 앱과 데이터를 삭제해도 됩니다.",
        "Delete downloaded files and bundles from the in-app library, or remove the app and its data from the device."],
      ["다른 앱으로 공유한 사본과 외부 서비스의 원본 파일은 해당 위치에서 따로 관리해 주세요.",
        "Manage shared copies and original files on external services where they are stored."],
    ],
  },
  {
    slug: "sociallens", name: ["SocialLens", "SocialLens"], category: ["SNS 팔로우 분석", "Social follow insights"],
    data: [
      ["Instagram, TikTok, X, Facebook에서 직접 받은 공식 내보내기 파일을 기기 안에서 분석하고, 계정과 분석 스냅샷을 기기 데이터베이스에 저장합니다. SNS 로그인이나 비밀번호를 받지 않습니다.",
        "SocialLens analyzes official export files you download from Instagram, TikTok, X and Facebook on the device, and saves accounts and analysis snapshots in an on-device database. It never asks for social logins or passwords."],
      ["다른 사람의 기록은 그 사람이 직접 파일을 보내고 동의한 경우에만 추가할 수 있습니다. 분석 결과는 회사 서버로 보내지 않으며, 설정한 보관 기간이 지나면 기기에서 정리합니다.",
        "Another person's data can be added only from a file they sent you with their consent. Results are never sent to SANDA servers and are cleaned up on the device after the retention period you set."],
      ["Android에서는 앱 데이터를 기기 자동 백업에서 제외합니다.", "On Android, app data is excluded from automatic backup."],
    ],
    permissions: [["파일은 시스템 파일 선택기로 직접 고른 것만 읽습니다. 연락처, 위치, 카메라 권한은 사용하지 않습니다.",
      "Only files you pick with the system file picker are read. Contacts, location and camera are not used."]],
    commerce: { kind: "store", records: ["SNS 내보내기 파일·팔로워 목록·분석 결과", "social export files, follower lists and analysis results"] },
    support: [["먼저 앱의 예시 데이터로 사용해 보세요. 실제 팔로워 목록이나 원본 내보내기 파일을 지원팀에 보내지 마세요. 문의에는 SNS 종류, 앱 버전, 오류 메시지만 적어 주세요.",
      "Try the in-app sample first. Don't send actual follower lists or export files to support; include only the platform, app version and any error message."]],
    deletion: [
      ["설정의 ‘데이터 보관 및 삭제’에서 전체 삭제, ‘계정’에서 계정별 삭제, ‘저장된 기록’에서 스냅샷별 삭제를 할 수 있습니다.",
        "Delete everything in Settings → Data retention & deletion, remove one account under Accounts, or delete individual snapshots under Saved snapshots."],
      ["SNS에서 받은 원본 파일과 직접 내보낸 CSV는 각 저장 위치에서 따로 지워 주세요. " + UNINSTALL[0],
        "Remove original export files and any CSVs you exported where they are stored. " + UNINSTALL[1]],
    ],
  },
  {
    slug: "folvilo", name: ["Folvilo", "Folvilo"], category: ["문서·파일 도구", "Document and file tools"],
    data: [
      ["Folvilo 웹 작업공간에서 여는 문서와 파일은 브라우저 안에서 처리하며 회사 서버로 업로드하지 않습니다. 일부 도구는 처음 사용할 때 모델·글꼴 같은 정적 리소스를 내려받습니다.",
        "Documents and files you open in the Folvilo web workspace are processed in your browser and not uploaded to SANDA servers. Some tools download static resources such as models and fonts on first use."],
      ["작업 초안과 설정은 브라우저의 사이트 데이터에 저장될 수 있습니다. 모바일 앱은 별도로 개발 중이며, 출시할 때 이 방침을 갱신합니다.",
        "Drafts and settings may be kept in your browser's site data. The mobile app is in separate development, and this policy will be updated when it launches."],
    ],
    permissions: [["웹에서는 직접 고른 파일만 읽고, 받은 결과는 브라우저의 다운로드 위치에 저장합니다.",
      "On the web, only files you choose are read, and results are saved to your browser's download location."]],
    commerce: { kind: "fixed", text: [["파일을 다루는 작업공간에는 광고와 분석 도구를 두지 않습니다. 공개 안내 페이지에는 방문 통계를 위한 Google Analytics가 쓰일 수 있으며, 광고(AdSense)는 기본적으로 꺼져 있습니다. 유료 결제는 제공하지 않습니다.",
      "The file workspace has no ads or analytics. Public information pages may use Google Analytics for visit statistics, and ads (AdSense) are off by default. There are no paid purchases."]] },
    support: [["문의에는 사용한 도구, 파일 형식, 브라우저와 기기만 적어 주세요. 원본 파일이나 고객 문서는 보내지 마세요.",
      "Tell support the tool, file type, browser and device only. Please don't send original files or customer documents."]],
    deletion: [
      ["브라우저의 사이트 데이터를 지우면 Folvilo의 로컬 초안과 설정이 삭제됩니다. 받은 파일은 다운로드 위치에서 따로 삭제해 주세요.",
        "Clearing your browser's site data removes Folvilo's local drafts and settings. Delete downloaded files from your download location."],
    ],
  },
  {
    slug: "rosemoon", name: ["로즈문", "Rosemoon"], category: ["생리 주기 기록", "Period tracker"],
    connect: {
      offline: ["생리일과 증상을 기록하고 주기 예상일을 확인할 수 있습니다.",
        "Log periods and symptoms and view estimated cycle dates."],
      sharing: ["연결한 파트너와 선택한 주기 요약을 공유하고 동기화할 수 있습니다.",
        "You can share selected cycle summaries with a paired partner and keep them in sync."],
      limitation: ["주기 예상일은 입력한 기록으로 계산한 참고값입니다. 피임이나 의학적 진단에 사용하지 마세요. 건강 문제는 의료 전문가와 상담해 주세요.",
        "Cycle predictions are estimates based on your entries. Do not rely on them for contraception or medical diagnosis. Consult a healthcare professional about health concerns."],
    },
    data: [
      ["생리 시작·종료일, 증상, 출혈량, 기초체온, 메모와 앱 설정을 기기 안에 저장합니다. 예측은 입력한 기록으로 계산한 참고값이며 피임이나 진단에 쓰면 안 됩니다.",
        "Rosemoon stores period start and end dates, symptoms, flow, basal body temperature, notes and settings on the device. Predictions are reference estimates from your entries and must not be used for contraception or diagnosis."],
      [NO_ACCOUNT[0] + " 앱 잠금(PIN·생체 인증)을 켜면 앱을 열 때 확인합니다.", NO_ACCOUNT[1] + " If you turn on app lock (PIN or biometrics), it is checked whenever the app opens."],
      ["커플 공유는 현재 기기 안의 미리보기 단계이며 기록을 서버로 보내지 않습니다. 공유를 시작할 때에는 종단간 암호화된 요약만 전송하고 서버가 평문 건강 기록을 받지 않도록 설계했으며, 제공 전에 이 방침을 갱신합니다.",
        "Partner sharing is currently an on-device preview and sends nothing to a server. When sharing launches, only an end-to-end encrypted summary will be sent so the server never receives plaintext health records, and this policy will be updated first."],
      ["백업을 내보내면 기록이 담긴 파일을 기기의 공유 메뉴로 전달합니다. 그 사본은 직접 고른 곳의 정책에 따라 관리됩니다.",
        "Exporting a backup hands a file with your records to the share sheet; that copy is governed by the destination you choose."],
    ],
    permissions: [["알림을 켜면 예정일 알림을 위해 알림 권한을 요청합니다. 위치, 연락처, 카메라 권한은 사용하지 않습니다.",
      "Notification permission is requested only if you enable reminders. Location, contacts and camera are not used."]],
    commerce: { kind: "store", npa: true, records: ["생리 주기·증상·기초체온·메모", "cycle dates, symptoms, temperature and notes"],
      extra: [["앱 잠금, 알림, PIN, 백업, 삭제, 기록, 달력, 공유 화면에는 광고를 표시하지 않습니다. 건강 정보와 메모는 광고 타기팅에 쓰지 않습니다.",
        "Ads never appear on lock, reminder, PIN, backup, deletion, logging, calendar or sharing screens. Health data and notes are never used for ad targeting."],
        ["커플 연결 구독은 공유 기능이 준비되어 별도로 안내하기 전에는 판매하지 않습니다.",
          "The partner-sharing subscription will not be sold until sharing is ready and announced."]] },
    support: [["예정일이 이상하면 최근 기록의 시작일과 주기 길이를 확인해 주세요. 문의에 실제 날짜, 증상, 메모를 적지 마세요. 건강 문제는 의료 전문가와 상담해 주세요.",
      "If a predicted date looks wrong, check recent start dates and cycle length. Please don't include real dates, symptoms or notes in support requests. For health concerns, consult a medical professional."]],
    deletion: [
      ["설정에서 전체 데이터 삭제를 실행하면 기기 안의 기록과 설정이 지워집니다.", "Run Delete all data in Settings to erase records and settings on the device."],
      UNINSTALL,
    ],
  },
  {
    slug: "packready", name: ["짐챙김", "Packready"], category: ["여행 준비물", "Packing lists"],
    data: [
      ["여행 이름·일정·활동, 준비물과 수량, 체크 상태를 기기 안의 SQLite 데이터베이스에 저장합니다.",
        "Packready stores trip names, dates and activities, items and quantities, and check status in an on-device SQLite database."],
      NO_ACCOUNT,
      BACKUP_IOS,
    ],
    permissions: [["카메라, 위치, 연락처 권한은 사용하지 않습니다.", "Camera, location and contacts are not used."]],
    commerce: { kind: "store", records: ["여행 일정·준비물 목록", "trips and packing lists"] },
    support: [["준비물은 입력한 조건에 따른 제안입니다. 여권, 비자, 의약품과 항공사 반입 조건은 직접 확인해 주세요. 문의에는 앱 버전과 기기만 적어 주세요.",
      "Suggestions are based on the trip details you enter. Check passport, visa, medicine and airline rules yourself. Include only your app version and device when contacting support."]],
    deletion: [
      ["여행을 열어 삭제하면 그 여행의 준비물이 함께 지워집니다.", "Delete a trip to remove it together with its items."],
      UNINSTALL,
    ],
  },
  {
    slug: "moimsettle", name: ["모임정산", "Moimsettle"], category: ["공동 경비 정산", "Group expense splitting"],
    data: [
      ["모임과 참여자 이름, 지출 항목·금액, 결제자, 상환 기록을 기기 안의 SQLite 데이터베이스에 저장합니다.",
        "Moimsettle stores groups and participant names, expenses and amounts, payers and repayment records in an on-device SQLite database."],
      NO_ACCOUNT,
      BACKUP_IOS,
    ],
    permissions: [["연락처, 위치, 카메라 권한은 사용하지 않습니다. 참여자 이름은 직접 입력합니다.",
      "Contacts, location and camera are not used; you type participant names yourself."]],
    commerce: { kind: "store", records: ["모임·참여자 이름·지출·상환 기록", "groups, participant names, expenses and repayments"] },
    support: [["앱의 상환 완료는 사용자가 남기는 기록이며 실제 송금이 아닙니다. 문의에 참여자 실명이나 실제 금액을 적지 마세요.",
      "Marking a repayment complete is only a record, not an actual transfer. Please don't send participants' real names or amounts to support."]],
    deletion: [
      ["모임을 열어 삭제하면 그 모임의 지출과 상환 기록이 함께 지워집니다.", "Delete a group to remove its expenses and repayments."],
      UNINSTALL,
    ],
  },
  {
    slug: "hakgisallim", name: ["학기살림", "Hakgisallim"], category: ["생활비 가계부", "Student budget"],
    data: [
      ["예산, 환율, 원화·달러 거래 금액과 메모, 예정지출을 기기 안의 SQLite 데이터베이스에 저장합니다.",
        "Hakgisallim stores budgets, exchange rates, KRW and USD transactions with notes, and planned expenses in an on-device SQLite database."],
      NO_ACCOUNT,
      BACKUP_IOS,
    ],
    permissions: [["카메라, 위치, 연락처 권한은 사용하지 않습니다.", "Camera, location and contacts are not used."]],
    commerce: { kind: "store", records: ["예산·거래·환율·메모", "budgets, transactions, exchange rates and notes"] },
    support: [["생활비 계산은 입력한 환율과 기간을 사용합니다. 실제 잔액과 환율은 금융기관에서 확인해 주세요. 문의에 실제 금액이나 계좌 정보를 적지 마세요.",
      "Calculations use the exchange rates and dates you enter; check actual balances and rates with your bank. Please don't send real amounts or account details."]],
    deletion: [
      ["거래를 열어 삭제할 수 있습니다. 기기에서 앱 데이터를 지우거나 앱을 삭제하면 모든 기록이 지워집니다.",
        "Open a transaction to delete it. Clearing the app's data or uninstalling removes all records."],
      UNINSTALL,
    ],
  },
  {
    slug: "malsseum-yeobaek", name: ["말씀여백", "Malsseum Yeobaek"], category: ["성경과 묵상 일기", "Bible and devotional journal"],
    data: [
      ["묵상 일기(날짜, 본문, 감사, 실천 계획), 연결한 성경 구절, 기도와 응답 기록, 회고, 책갈피를 기기 안의 암호화된 SQLite(SQLCipher) 데이터베이스에 저장하고, 암호화 키는 기기의 보안 저장소에 둡니다. 성경 본문은 앱에 포함되어 인터넷 없이 읽을 수 있습니다.",
        "Malsseum Yeobaek stores journal entries (date, text, gratitude, action plan), linked Bible passages, prayers and answers, reflections and bookmarks in an encrypted on-device SQLite (SQLCipher) database, with the key kept in the device's secure storage. The Bible text is bundled so it can be read offline."],
      NO_ACCOUNT,
      ["백업을 내보내면 직접 정한 비밀번호로 암호화한 파일을 만들어 기기의 공유 메뉴로 전달합니다. 비밀번호를 잊으면 회사도 복구할 수 없습니다.",
        "Exported backups are encrypted with a password you choose and handed to the share sheet. If you forget the password, SANDA cannot recover it."],
    ],
    permissions: [["묵상 알림을 켜면 알림 권한을, 앱 잠금을 켜면 생체 인증을 사용합니다. 카메라, 위치, 연락처 권한은 사용하지 않습니다.",
      "Notification permission is used if you turn on reminders, and biometrics if you turn on app lock. Camera, location and contacts are not used."]],
    commerce: { kind: "store", npa: true, records: ["일기·기도·묵상·구절 기록", "journal, prayers, reflections and passages"],
      extra: [["광고는 ‘오늘’ 화면 하단의 안내 영역에만 하루 최대 2회 요청하며, 성경 읽기·일기·기도 작성·잠금 화면에는 표시하지 않습니다.",
        "Ads are requested only in the guide area at the bottom of the Today screen, at most twice a day, and never while reading Scripture, writing entries or prayers, or on the lock screen."]] },
    support: [["문의에 일기나 기도 내용을 적지 마세요. 앱 버전, 기기, 문제가 생긴 화면만 알려 주시면 됩니다.",
      "Please don't include journal or prayer text in support requests; the app version, device and screen are enough."]],
    deletion: [
      ["일기 화면에서 ‘일기 삭제’를 누르면 그 일기에 연결된 회고, 기도, 수정 중인 초안이 함께 지워집니다. " + UNINSTALL[0],
        "Tap Delete entry on a journal entry to remove it together with its reflections, prayers and unsaved draft. " + UNINSTALL[1]],
      ["내보낸 암호화 백업 파일은 보관한 곳에서 따로 삭제해 주세요.", "Delete exported encrypted backups from wherever you stored them."],
    ],
    notice: [["성경 본문: 성경전서 개역한글판 · 대한성서공회 1961. 대한성서공회의 안내에 따라 성명을 표시하고 본문을 변경하지 않고 사용합니다.",
      "Bible text: Korean Revised Version (성경전서 개역한글판), Korean Bible Society, 1961. Used unaltered with attribution, as the Korean Bible Society requires."]],
  },
  {
    slug: "fastwell", name: ["FastWell", "FastWell"], category: ["간헐적 단식·수분 기록", "Intermittent fasting and hydration"],
    data: [
      ["단식 기록(프로토콜, 목표 시간, 시작·종료 시각, 메모, 달성 여부), 수분 기록(시각, 음료 종류, 용량, 수분 환산 계수와 환산량, 단식 해제 여부, 메모), 날짜별 전해질 체크, 체중·활동량·일일 목표·단위·언어·알림 설정을 기기 안의 SQLite 데이터베이스(fastwell.db)에 저장합니다.",
        "FastWell stores fasting sessions (protocol, target length, start and end times, notes, completion), hydration logs (time, beverage, volume, hydration factor and effective amount, whether it breaks a fast, notes), daily electrolyte checks, and your weight, activity level, daily goal, units, language and reminder settings in an on-device SQLite database (fastwell.db)."],
      NO_ACCOUNT,
      ["JSON 백업이나 CSV를 내보내면 기록이 담긴 파일을 기기의 공유 메뉴로 전달합니다. 받을 곳은 직접 고르며, 그 사본은 선택한 곳의 정책에 따라 관리됩니다. 대사 단계 안내는 일반 참고 정보이며 의학적 조언이 아닙니다.",
        "Exporting a JSON backup or CSV hands a file with your records to the share sheet. You choose where it goes, and that copy is governed by the destination's policy. Metabolic-stage guidance is general information, not medical advice."],
      BACKUP_IOS,
    ],
    permissions: [["단식 목표 도달 알림을 켤 때만 알림 권한을 요청합니다. 카메라, 마이크, 위치, 연락처, 건강 앱 연동 권한은 사용하지 않습니다.",
      "Notification permission is requested only if you turn on fasting-goal reminders. Camera, microphone, location, contacts and health-app access are not used."]],
    commerce: { kind: "store", records: ["단식·수분·전해질 기록과 체중", "fasting, hydration and electrolyte records and body weight"],
      extra: [["광고는 기록 탭 요약 하단(summary-footer) 한 곳에만 표시하며, 타이머 조작 화면과 음료 기록 창에는 표시하지 않습니다. 광고 제거(ad_free)는 한 번 구매하는 상품이며 구독이 아닙니다.",
        "Ads appear only below the summary on the History tab (summary-footer), never on the timer controls or the drink-logging sheet. Ad removal (ad_free) is a one-time purchase, not a subscription."]] },
    support: [["단식 시간이 이상하면 시작·종료 시각과 기기 시간대를 확인해 주세요. 과거 시각은 기록을 열어 고칠 수 있습니다. FastWell은 의료기기가 아니며, 지병이 있거나 임신·수유 중이라면 단식 전에 의료 전문가와 상담해 주세요. 문의에 실제 체중이나 건강 정보를 적지 마세요.",
      "If a fast length looks wrong, check its start and end times and the device time zone; you can edit past times by opening the entry. FastWell is not a medical device. If you have a medical condition or are pregnant or breastfeeding, talk to a healthcare professional before fasting. Please don't include your real weight or health details in support requests."]],
    deletion: [
      ["기록을 열어 단식이나 수분 기록을 하나씩 삭제할 수 있습니다. 기기에서 앱 데이터를 지우면 모든 기록과 설정이 지워집니다.",
        "Open a fasting or hydration entry to delete it. Clearing the app's data removes all records and settings."],
      UNINSTALL,
    ],
  },
  {
    slug: "dosedock", name: ["DoseDock", "DoseDock"], category: ["복약·영양제 알림", "Medication and supplement reminders"],
    data: [
      ["약과 영양제(이름, 종류, 1회 용량과 단위, 식전·식후 시점, 복용 시각과 요일, 재고 수량, 리필 기준일, 주의 메모), 복용 기록(예정 일시, 복용·미룸·건너뜀 상태, 복용 시각, 메모), 언어·알림·글자 크기 설정을 기기 안의 SQLite 데이터베이스(dosedock.db)에 저장합니다. 복약 기록은 민감한 건강 정보로 취급합니다.",
        "DoseDock stores medications and supplements (name, type, dose and unit, meal timing, schedule times and days, stock count, refill threshold, caution notes), dose logs (scheduled date and time, taken/snoozed/skipped status, time taken, notes) and language, reminder and text-size settings in an on-device SQLite database (dosedock.db). Medication records are treated as sensitive health information."],
      NO_ACCOUNT,
      ["CSV나 인쇄용 요약, JSON 백업을 내보내면 파일을 기기의 공유 메뉴로 전달합니다. 의사나 보호자에게 보낼 곳은 직접 고르며, 그 사본은 선택한 곳의 정책에 따라 관리됩니다. DoseDock은 복용 기록 보조 도구이며 의학적 진단·처방이나 조언을 대신하지 않습니다.",
        "Exporting a CSV, printable summary or JSON backup hands the file to the share sheet. You choose whether it goes to a doctor or caregiver, and that copy is governed by the destination's policy. DoseDock is a dose-logging aid and does not replace medical diagnosis, prescriptions or advice."],
      BACKUP_IOS,
    ],
    permissions: [["복약 알림을 켤 때만 알림 권한을 요청합니다. 잠금 화면 알림에는 기본적으로 약 이름 대신 ‘복용할 항목이 있어요’라고 표시합니다. 카메라, 마이크, 위치, 연락처 권한은 사용하지 않습니다.",
      "Notification permission is requested only if you turn on dose reminders. By default, lock-screen notifications say “You have a dose due” instead of the medication name. Camera, microphone, location and contacts are not used."]],
    commerce: { kind: "store", npa: true, records: ["약 이름·용량·복용 시각·복용 기록·재고", "medication names, doses, schedules, dose logs and stock"],
      extra: [["광고는 설정 화면 요약 하단의 비개인화 배너 한 곳에만 표시하며, 오늘 복용·알림·약통·리포트 화면에는 표시하지 않습니다. 약 이름, 용량, 복용 기록은 광고나 분석 도구로 보내지 않습니다. 광고 제거(ad_free)는 한 번 구매하는 상품이며 구독이 아닙니다.",
        "Ads appear only as a non-personalized banner below the summary on the Settings screen, never on the Today, reminder, Medicine cabinet or Report screens. Medication names, doses and dose logs are never sent to ad or analytics tools. Ad removal (ad_free) is a one-time purchase, not a subscription."]] },
    support: [["알림이 오지 않으면 알림 권한과 기기의 배터리 절약 설정을 확인해 주세요. 재고가 맞지 않으면 약통에서 현재 수량을 직접 고칠 수 있습니다. 복용량이나 약 변경은 반드시 의사·약사와 상의해 주세요. 문의에 실제 약 이름이나 복용 기록을 적지 마세요.",
      "If reminders don't arrive, check notification permission and the device's battery-saving settings. If stock counts are off, edit the current quantity in the medicine cabinet. Always talk to your doctor or pharmacist before changing doses or medications. Please don't include real medication names or dose logs in support requests."]],
    deletion: [
      ["약통에서 항목을 삭제하면 그 약의 예정 알림이 함께 취소됩니다. 설정의 ‘전체 삭제’를 누르면 약, 복용 기록, 설정과 예약된 알림이 모두 지워집니다.",
        "Deleting a medication from the cabinet cancels its scheduled reminders. Tap Delete all in Settings to remove medications, dose logs, settings and scheduled reminders."],
      UNINSTALL,
    ],
  },
  {
    slug: "tunebeat", name: ["TuneBeat", "TuneBeat"], category: ["악기 튜너·메트로놈", "Instrument tuner and metronome"],
    data: [
      ["세트리스트(곡명, 아티스트·메모, BPM, 박자표, 튜닝 프리셋, A4 기준음)와 언어·음이름 표기·A4 기본값·화면 꺼짐 방지 설정을 기기 안에 저장합니다.",
        "TuneBeat stores your setlist (song title, artist or notes, BPM, time signature, tuning preset, A4 reference) and language, note-naming, default A4 and keep-screen-on settings on the device."],
      ["튜너는 마이크 입력을 기기 안에서 실시간으로 분석해 음높이만 계산합니다. 소리를 녹음하거나 파일로 저장하지 않고, 음성이나 분석 결과를 서버로 보내지 않습니다. 기준음과 메트로놈 소리는 기기에서 합성합니다.",
        "The tuner analyzes microphone input on the device in real time to calculate pitch only. It never records or saves audio, and never sends audio or analysis results to a server. Reference tones and metronome clicks are synthesized on the device."],
      NO_ACCOUNT,
      BACKUP_IOS,
    ],
    permissions: [["마이크 권한은 튜너에서 소리를 듣기 시작할 때만 요청합니다. 권한을 허용하지 않아도 기준음 재생과 메트로놈은 사용할 수 있습니다. 카메라, 위치, 연락처 권한은 사용하지 않습니다.",
      "Microphone permission is requested only when you start listening in the tuner. Reference tones and the metronome work without it. Camera, location and contacts are not used."]],
    commerce: { kind: "store", records: ["세트리스트·튜닝·템포 설정", "setlists, tunings and tempo settings"],
      extra: [["광고는 세트리스트 탭 하단(setlist-footer) 한 곳에만 표시하며, 실시간 튜너와 메트로놈 실행 화면에는 표시하지 않습니다. 마이크 입력은 광고·결제 SDK로 보내지 않습니다. 광고 제거(ad_free)는 한 번 구매하는 상품이며 구독이 아닙니다.",
        "Ads appear only at the bottom of the Setlist tab (setlist-footer), never on the live tuner or a running metronome. Microphone input is never passed to the ad or purchase SDKs. Ad removal (ad_free) is a one-time purchase, not a subscription."]] },
    support: [["튜너가 반응하지 않으면 마이크 권한을 확인하고 악기를 휴대폰 가까이에서 한 줄씩 울려 주세요. 다른 악기와 음이 다르면 A4 기준음(기본 440Hz)을 확인해 주세요. 문의에는 앱 버전, 기기, 악기와 튜닝만 적어 주세요.",
      "If the tuner doesn't respond, check microphone permission and pluck one string at a time close to the phone. If you're out of tune with other players, check the A4 reference (440 Hz by default). Tell support only your app version, device, instrument and tuning."]],
    deletion: [
      ["세트리스트에서 곡을 삭제할 수 있습니다. 기기에서 앱 데이터를 지우면 세트리스트와 설정이 모두 지워집니다. 녹음 파일은 만들지 않으므로 지울 음성 기록이 없습니다.",
        "Delete songs from the setlist individually. Clearing the app's data removes the setlist and settings. No recordings are ever created, so there is no audio to delete."],
      UNINSTALL,
    ],
  },
  utilityPolicy({
    slug: "milevault", name: "MileVault", category: ["차량 주유·충전·정비", "Fuel, EV charging and maintenance"],
    records: ["차량·주행·주유·충전·정비 기록", "vehicles, mileage, fuel, charging and service records"],
    data: ["차량별 주행거리계 값, 주유량·충전량, 비용과 정비 주기를 기기 안의 SQLite 데이터베이스에만 보관합니다.",
      "MileVault keeps each vehicle’s odometer readings, fuel and energy amounts, costs and service intervals in a local SQLite database on your device."],
    permissions: ["주행거리는 직접 입력하며 연비 계산에 위치 정보가 필요하지 않습니다. 리포트에서 내보낸 CSV와 JSON은 평문 파일입니다.",
      "You enter mileage manually. Efficiency calculations need no location access. CSV and JSON exports from Reports are plain text."],
    placement: "reports-footer-banner", screen: ["리포트", "Reports"],
    protectedScreen: ["입력·정비 화면", "entry and maintenance screens"],
    support: ["연비가 보이지 않으면 주행거리 단위와 가득 주유한 두 시점의 기록을 확인해 주세요. 중간에 일부만 넣은 양은 다음에 가득 채울 때 합산됩니다.",
      "If efficiency is missing, check the distance unit and the two full fills that define the interval. Partial fills count toward the next full fill."],
    deletion: ["잘못 입력한 주유·충전 기록은 해당 항목에서 삭제하세요. 앱 저장공간을 지우면 모든 차량과 정비 이력이 삭제됩니다.",
      "Delete incorrect fuel or charge entries individually. Clearing app storage removes all vehicles and maintenance history."],
  }),
  utilityPolicy({
    slug: "streakgrid", name: "StreakGrid", category: ["습관·금단 기록", "Habits and quit counters"],
    records: ["습관, 금단·재시작 이력, 다짐, 유혹 요인과 절약액", "habits, quit and restart history, pledges, triggers and savings"],
    data: ["습관 목표와 달성일, 금단 시작 시각, 재시작 사유, 다짐, 유혹 요인, 하루 비용과 시간을 기기에만 저장합니다. 기록을 공개하는 커뮤니티가 없습니다.",
      "Habit targets, check-ins, quit dates, restart reasons, pledges, triggers, daily costs and time stay on your device. There is no public community."],
    permissions: ["기록과 통계는 오프라인으로 처리합니다. 직접 내보낸 CSV·JSON에는 사적인 기록이 평문으로 들어가므로 보관 장소를 확인해 주세요.",
      "Logging and statistics work offline. CSV and JSON exports contain private entries in plain text. Choose a private location for these files."],
    placement: "insights-footer-banner", screen: ["통계", "Insights"],
    protectedScreen: ["다짐·유혹 요인·재시작 기록 화면", "pledge, trigger or restart screens"],
    support: ["달성 기록이 예상과 다르면 요일과 주간 목표를 확인해 주세요. 문의할 때 다짐이나 재시작 사유, PIN은 보내지 마세요.",
      "Check your scheduled days and weekly target if a streak looks wrong. Keep pledges, restart reasons and your PIN out of support messages."],
    deletion: ["습관은 해당 항목에서 삭제하세요. 금단 카운터를 다시 시작해도 이전 이력은 남습니다. 이력까지 모두 지우려면 앱 저장공간을 지우세요.",
      "Delete a habit from its entry. Restarting a quit counter preserves earlier runs. Clear app storage to erase all history."],
  }),
  utilityPolicy({
    slug: "passdeck", name: "PassDeck", category: ["멤버십·쿠폰 지갑", "Loyalty and coupon wallet"],
    records: ["카드 번호, 바코드·QR 코드, 쿠폰과 사용 기록", "card numbers, barcodes, QR codes, coupons and usage history"],
    data: ["멤버십 번호, 바코드·QR 코드, 쿠폰, 만료일과 표시 이력을 기기에서 SQLCipher로 암호화해 보관합니다. 기기 이전용 백업은 별도 비밀번호로 XChaCha20-Poly1305 암호화를 적용합니다.",
      "PassDeck encrypts membership numbers, barcodes, QR codes, coupons, expiry dates and display history on your device with SQLCipher. Transfer backups use XChaCha20-Poly1305 encryption with a separate password."],
    permissions: ["카메라로 코드를 등록할 때 카메라 권한을 요청합니다. 직접 입력할 수도 있습니다. 백업 파일을 저장하거나 공유할 위치는 사용자가 선택합니다.",
      "Camera access is requested for scanning a code into the wallet. You can also type it in. You choose where to save or share a backup."],
    placement: "manage-footer-banner", screen: ["관리", "Manage"],
    protectedScreen: ["스캔 화면", "the scan screen"],
    support: ["인식이 안 되면 원본 코드 형식과 화면 밝기를 확인하세요. 카드 번호, 쿠폰 이미지, 백업 파일이나 비밀번호는 보내지 마세요. 회사는 백업 비밀번호를 복구할 수 없습니다.",
      "If a code fails to scan, check its format against the original and adjust brightness. Never send card numbers, coupon images, backups or passwords. SANDA cannot recover backup passwords."],
    deletion: ["카드를 개별 삭제하거나 설정에서 기기 데이터 전체 삭제를 선택하세요. 이전한 기기의 카드와 암호화 백업 파일은 별도로 지워야 합니다.",
      "Delete individual cards or choose Delete all local data in Settings. Remove cards on other devices and encrypted backups separately."],
  }),
  utilityPolicy({
    slug: "tempohiit", name: "TempoHIIT", category: ["오디오 인터벌 타이머", "Audio interval timer"],
    records: ["타이머 구성·운동 기록·소리 설정", "timer routines, workout history and sound settings"],
    data: ["운동·휴식 시간, 라운드 수, 저장한 타이머와 실행 이력, 소리 설정을 기기에 보관합니다.",
      "Work and rest durations, rounds, saved timers, session history and sound preferences are stored on your device."],
    permissions: ["구간 전환음은 기기에서 자체 합성합니다. 소리 안내에 마이크 권한이나 녹음은 필요하지 않습니다.",
      "TempoHIIT synthesizes interval cues on your device. Playing cues requires no microphone access or recording."],
    placement: "history-footer-banner", screen: ["기록", "History"],
    protectedScreen: ["타이머 실행 화면", "the running timer"],
    support: ["전환음을 들으려면 타이머 화면을 열어 두세요. 소리가 나지 않으면 무음·진동 설정과 미디어 음량, 연결한 이어폰을 확인해 주세요.",
      "Keep the timer in the foreground to hear cues. If cues are silent, check the vibration-only setting, media volume and connected headphones."],
    deletion: ["앱 저장공간을 지우면 직접 만든 타이머, 실행 이력과 설정이 삭제됩니다.",
      "Clearing app storage removes custom timers, session history and preferences."],
  }),
  utilityPolicy({
    slug: "subradar", name: "SubRadar", category: ["구독·무료 체험 관리", "Subscription and trial tracker"],
    records: ["구독 목록·금액·결제 주기·알림 날짜", "subscriptions, prices, billing cycles and reminder dates"],
    data: ["서비스 이름, 가격 변동, 결제 주기, 무료 체험 종료일과 환율 설정을 기기에 저장합니다. 은행 로그인이나 계좌 연결을 요구하지 않습니다.",
      "SubRadar stores service names, price changes, billing cycles, trial end dates and exchange rate settings on your device. No bank login or linked account is required."],
    permissions: ["사전 알림을 켜면 알림 권한을 요청하고 기기에서 알림을 예약합니다. 잠금 화면에 표시되는 내용은 기기 설정에서 관리할 수 있습니다.",
      "Enabling reminders requests notification permission and schedules alerts locally. Your device settings control lock screen previews."],
    placement: "analytics-footer-banner", screen: ["분석", "Analytics"],
    support: ["알림이 오지 않으면 알림 권한, 결제일과 사전 알림 설정을 확인하세요. 실제 구독 해지는 해당 서비스에서 진행해 주세요.",
      "Check notification permission, the renewal date and reminder settings if alerts are missing. Cancel actual subscriptions with the service provider."],
    deletion: ["구독 항목을 삭제하면 해당 가격 이력도 지워집니다. 이 작업으로 실제 정기 결제가 해지되지는 않습니다.",
      "Deleting an entry also removes its price history. The provider will continue billing until you cancel with them."],
  }),
  utilityPolicy({
    slug: "unitcraft", name: "UnitCraft", category: ["여행 환율·단위 변환", "Travel currency and unit converter"],
    records: ["계산 입력값·사용자 환율·즐겨찾기", "calculation inputs, custom rates and favorites"],
    data: ["금액, 팁, 세금, 단위와 사이즈는 기기에서 계산합니다. 직접 입력한 환율, 즐겨찾기와 표시 설정은 기기에 보관합니다.",
      "Amounts, tips, taxes, units and sizes are calculated locally. Custom exchange rates, favorites and display preferences stay on the device."],
    permissions: ["저장된 참고 환율로 오프라인에서 계산합니다. 실제 결제에 적용되는 환율은 은행이나 카드사에서 확인해 주세요.",
      "Offline calculations use stored reference rates. Check with your bank or card issuer for the rate applied to a transaction."],
    placement: "presets-footer-banner", screen: ["프리셋", "Presets"],
    protectedScreen: ["키패드 화면", "the keypad"],
    support: ["환산 결과가 다르면 기준 통화, 직접 입력한 환율과 소수점 설정을 확인하세요. 사이즈는 브랜드별 실측표와 비교해 주세요.",
      "Check the base currency, custom rate and decimal settings if a conversion looks wrong. Compare sizes with the brand’s measurements."],
    deletion: ["설정에서 사용자 환율을 초기화할 수 있습니다. 즐겨찾기와 표시 설정까지 지우려면 앱 저장공간을 지우세요.",
      "Reset custom rates in Settings. Clear app storage to remove favorites and display preferences as well."],
  }),
  utilityPolicy({
    slug: "levelkit", name: "LevelKit", category: ["수평계·각도기·나침반·눈금자", "Level, angle gauge, compass and ruler"],
    records: ["센서 입력·측정값·메모·보정값", "sensor readings, measurements, notes and calibration values"],
    data: ["기울기와 방위 계산에 필요한 센서 입력을 기기 안에서 실시간으로 처리합니다. 직접 저장한 측정값, 메모와 보정 설정은 기기에 보관합니다.",
      "LevelKit processes sensor readings for tilt and heading on the device in real time. Saved measurements, notes and calibration settings stay on the device."],
    permissions: ["수평계와 나침반은 기기의 동작 센서와 자기장 센서를 사용합니다. 사용할 수 있는 기능은 기기 센서와 접근 설정에 따라 달라집니다.",
      "The level and compass use motion and magnetic field sensors. Availability depends on the sensors and access settings on your device."],
    placement: "tools-index-footer-banner", screen: ["공구 목록", "Tools"],
    protectedScreen: ["계측 화면", "measurement screens"],
    support: ["평평한 곳에서 영점을 다시 맞추고 나침반은 자석에서 떨어져 확인하세요. 눈금자는 화면 크기에 맞춰 보정한 뒤 사용해 주세요.",
      "Reset zero on a flat surface and check the compass away from magnets. Calibrate the ruler to your screen before measuring."],
    deletion: ["앱 저장공간을 지우면 저장한 측정값과 메모, 영점과 눈금자 보정 설정이 삭제됩니다.",
      "Clearing app storage erases saved readings, notes, zero offsets and ruler calibration."],
  }),
  utilityPolicy({
    slug: "shiftflow", name: "ShiftFlow", category: ["교대 근무표·급여 추정", "Shift calendar and pay estimates"],
    records: ["근무 일정·시간·시급·예상 수당", "shift schedules, hours, hourly rates and estimated allowances"],
    data: ["근무 유형, 반복 패턴, 근무 시간, 시급과 수당 설정을 기기에 저장합니다. 예상 급여는 입력값을 바탕으로 계산한 참고 금액입니다.",
      "Shift types, rotations, hours, pay rates and allowance settings are stored on your device. Pay amounts are estimates based on your inputs."],
    permissions: ["근무표는 오프라인으로 작성합니다. ICS 내보내기를 선택하면 근무 일정이 파일에 포함되며, 가져온 캘린더의 공유 설정에 따라 다른 사람에게 보일 수 있습니다.",
      "Schedules work offline. ICS exports contain shift details that may be visible to others depending on the sharing settings of the calendar you import them into."],
    placement: "pay-summary-footer-banner", screen: ["급여 요약", "Pay summary"],
    protectedScreen: ["근무표 입력·패턴 편집 화면", "schedule and pattern editors"],
    support: ["급여 추정치가 다르면 자정을 넘긴 근무의 시작·종료 시각, 휴게 시간, 시급과 수당 설정을 확인하세요. 실제 급여는 급여명세서와 대조해 주세요.",
      "Check overnight start and end times, breaks, hourly rates and allowance settings. Compare estimates with your payslip."],
    deletion: ["앱 저장공간을 지우면 근무표와 급여 설정이 삭제됩니다. ICS 파일과 다른 캘린더에 가져온 일정은 해당 위치에서 직접 지워 주세요.",
      "Clearing app storage erases schedules and pay settings. Delete ICS files and imported events from their respective calendars and folders."],
  }),
  utilityPolicy({
    slug: "cradlelog", name: "CradleLog", category: ["육아 기록·깨시", "Baby care and wake windows"],
    records: ["아기 프로필·수유·수면·기저귀·메모", "baby profiles, feeds, sleep, diapers and notes"],
    data: ["보호자가 입력한 아기별 생년월일, 수유 시간과 양, 유축, 기저귀 교체, 수면과 메모를 기기에 저장합니다. 깨시 범위는 월령별 참고값으로 진단에 쓰지 않습니다.", "The app stores each baby’s birth date, feeding times and amounts, pumping, diaper changes, sleep and notes on the device. Wake windows are age-based estimates for reference only."],
    children: ["보호자를 위한 앱입니다. 보호자가 입력한 영유아 민감정보는 기기 안에서 처리하며 회사 서버나 광고·결제 서비스로 전송하지 않습니다. 직접 내보낸 사본은 보호자가 관리합니다.",
      "CradleLog is for caregivers. Sensitive infant data entered by a caregiver is processed on the device and never sent to SANDA servers or advertising or purchase services. Caregivers control any copies they export."],
    permissions: ["기록과 타이머는 오프라인으로 작동합니다. 직접 내보낸 JSON 백업에는 모든 아기의 기록이 포함되므로 저장 위치를 확인하세요.", "Logs and timers work offline. A JSON backup you export includes all babies’ records. Choose its destination carefully."],
    placement: "settings-summary-npa-banner", screen: ["설정 화면", "Settings", "設定"],
    protectedScreen: ["수유·수면·기저귀 기록 화면", "feeding, sleep or diaper screens"],
    support: ["요약이 다르면 선택한 아기와 타이머 종료 시각, mL·oz 단위를 확인하세요. 문의에 아기 이름이나 기록을 첨부하지 마세요.", "Check the selected profile, timer end times and mL or oz units. Do not send a baby’s name or records to support."],
    deletion: ["타임라인에서 항목을 선택해 삭제하세요. 모든 아기의 프로필과 기록을 지우려면 앱 저장공간을 지우세요.", "Select an entry on the timeline to delete it. Clear app storage to erase all profiles and records."],
  }),
  utilityPolicy({
    slug: "pawcare", name: "PawCare", category: ["반려동물 건강 기록·사료량", "Pet care and food portions"],
    records: ["반려동물 프로필·진료 기록·체중·급여량", "pet profiles, vet records, weight and food portions"],
    data: ["반려동물의 생일, 마이크로칩 번호, 알레르기, 예방접종·구충 일정, 진료 메모, 체중과 사료 정보를 기기에 저장합니다.", "Pet birthdays, microchip numbers, allergies, vaccination and deworming schedules, visit notes, weights and food details are stored on your device."],
    permissions: ["급여량은 기기에서 계산합니다. 백업을 공유하면 칩 번호와 진료 메모도 포함될 수 있습니다.", "Food portions are estimated offline. Shared backups may contain chip numbers and vet notes."],
    placement: "records-footer-banner", screen: ["병원·기록 화면", "Records", "通院記録"],
    support: ["가장 최근 체중과 단위, 사료의 kcal/kg, 하루 급여 횟수를 확인하세요. 질환이 있는 반려동물의 급여량은 수의사와 상의하세요.", "Check the latest weight and unit, kcal/kg and meals per day. Consult a vet about portions for a pet with a medical condition."],
    deletion: ["프로필을 삭제하면 해당 동물의 기록도 지워집니다. 전체 기록은 앱 저장공간을 지워 삭제하세요.", "Deleting a profile removes that pet’s records. Clear app storage to remove all profiles and entries."],
  }),
  utilityPolicy({
    slug: "freshshelf", name: "FreshShelf", category: ["소비기한·장보기 목록", "Food expiry and groceries"],
    records: ["재고·기한·가격·장보기 목록", "inventory, dates, prices and shopping lists"],
    data: ["보관 구역, 품목, 수량, 소비기한, 가격, 소비·폐기 이력과 장보기 목록을 기기에 저장합니다.", "Storage areas, items, quantities, use-by dates, prices, usage, discarded items and shopping lists stay on your device."],
    permissions: ["기한 정렬과 금액 집계는 오프라인으로 처리합니다. 내보낸 파일에는 구매 품목과 가격이 포함될 수 있습니다.", "Sorting and totals work offline. Exported files may include purchases and prices."],
    placement: "stats-footer-banner", screen: ["‘절약’ 탭의 통계", "the statistics on the Savings tab", "節約タブの統計"],
    support: ["남은 일수가 다르면 기기 날짜와 입력한 소비기한을 확인하세요. 보관일수 기본값은 포장에 표시된 기한으로 수정하세요.", "Check the device date and entered expiry date. Replace preset dates with the dates on the packaging."],
    deletion: ["앱 저장공간을 지우면 모든 구역의 재고, 소비 이력과 장보기 목록이 삭제됩니다.", "Clearing app storage removes stock in every area, usage history and shopping lists."],
  }),
  utilityPolicy({
    slug: "pacebreath", name: "PaceBreath", category: ["호흡 페이서·명상", "Breathing pacer and meditation"],
    records: ["호흡 패턴·세션·평온도", "breathing patterns, sessions and calmness ratings"],
    data: ["맞춤 호흡 단계와 시간, 소리와 진동 설정, 완료한 세션과 선택한 평온도 점수를 기기에 저장합니다.", "Custom phases and durations, sound and vibration preferences, completed sessions and optional calmness ratings stay on the device."],
    permissions: ["호흡 안내는 기기에서 차임을 재생하고 진동을 사용합니다. 실제 호흡을 녹음하지 않습니다.", "The pacer plays chimes and uses vibration locally. It does not record your breathing."],
    placement: "journal-footer-banner", screen: ["기록 화면", "Journal", "記録"],
    protectedScreen: ["호흡 세션 화면", "the breathing session screen"],
    support: ["진동이나 차임이 없으면 앱과 기기의 소리·햅틱 설정을 확인하세요. 이 앱은 일반 이완용이며 치료를 제공하지 않습니다.", "Check app and device settings for sound and haptics. The app is for general relaxation and provides no medical treatment."],
    deletion: ["앱 저장공간을 지우면 맞춤 패턴, 완료 세션, 평온도 점수와 환경 설정이 삭제됩니다.", "Clearing app storage erases custom patterns, completed sessions, calmness ratings and preferences."],
  }),
  utilityPolicy({
    slug: "taskforge", name: "TaskForge", category: ["할 일·칸반·마일스톤", "Tasks, Kanban and milestones"],
    records: ["이슈·기한·의존성·활동 이력", "issues, deadlines, dependencies and activity logs"],
    data: ["이슈 제목과 내용, 하위 작업, 우선순위, 라벨, 기한, 의존성, 마일스톤과 변경 이력을 기기에 저장합니다.", "Issue titles and descriptions, subtasks, priorities, labels, dates, dependencies, milestones and change history are stored locally."],
    permissions: ["GitHub나 Linear 계정에 연결하지 않습니다. Markdown이나 JSON을 내보낼 때 업무 정보가 포함될 수 있습니다.", "TaskForge does not connect to GitHub or Linear accounts. Markdown or JSON exports may contain work details."],
    placement: "archive-footer-banner", screen: ["마일스톤 화면", "Milestones", "マイルストーン"],
    support: ["작업이 보이지 않으면 필터와 상태를 확인하세요. 의존성을 추가할 수 없다면 선행 작업이 서로를 가리키는지 확인하세요.", "Check filters and status for missing tasks. If a dependency fails, look for a cycle in the linked tasks."],
    deletion: ["앱 저장공간을 지우면 이슈, 의존성, 마일스톤과 활동 이력이 삭제됩니다.", "Clearing app storage removes issues, dependencies, milestones and activity logs."],
  }),
  utilityPolicy({
    slug: "macrodock", name: "MacroDock", category: ["칼로리·탄단지·체중 추세", "Calories, macros and weight trends"],
    records: ["신체 정보·식단·영양 목표·체중", "body measurements, meals, nutrition targets and weight"],
    data: ["신체 정보와 활동량, 영양 목표, 음식별 섭취량, 식단 템플릿과 체중 기록을 기기에 보관합니다.", "Body measurements, activity level, nutrition goals, portions, meal templates and weight entries stay on your device."],
    permissions: ["내장 식품 검색, TDEE 추정과 7일 EMA 계산은 기기에서 처리합니다. 내보낸 파일에 건강 정보가 포함될 수 있습니다.", "Food lookup, TDEE estimates and seven-day EMA calculations run locally. Exports may contain health information."],
    placement: "trends-footer-banner", screen: ["추세 화면", "Trends", "推移"],
    support: ["수치가 다르면 kg·lb 단위, 섭취량과 활동량을 확인하세요. 목표값은 일반적인 영양 참고용입니다.", "Check kg or lb units, portion sizes and activity level. Goals are general nutrition estimates."],
    deletion: ["앱 저장공간을 지우면 신체 정보, 식단, 직접 추가한 음식, 목표와 체중 기록이 삭제됩니다.", "Clearing app storage removes body measurements, meals, custom foods, goals and weight history."],
  }),
  utilityPolicy({
    slug: "ironset", name: "IronSet", category: ["웨이트 루틴·1RM·바벨 원판", "Strength routines, 1RM and plates"],
    records: ["운동 종목·루틴·세트·개인 기록", "exercises, routines, sets and personal records"],
    data: ["운동 순서, 세트별 중량과 반복 횟수, 휴식 시간, 루틴과 개인 기록을 기기에 저장합니다.", "Exercise order, weights and reps per set, rest times, routines and personal records are stored on the device."],
    permissions: ["1RM 추정과 원판 조합 계산은 인터넷 연결 없이 기기에서 처리합니다.", "The app estimates one-rep max and calculates plate combinations offline."],
    placement: "history-footer-banner", screen: ["기록 화면", "History", "履歴"],
    protectedScreen: ["운동 세션 화면", "the workout screen"],
    support: ["원판 조합이 다르면 목표 중량과 바 무게, kg·lb 설정을 확인하세요. 1RM은 반복 횟수에서 추정한 값입니다.", "Check the target weight, bar weight and kg or lb setting. The one-rep max is estimated from your reps."],
    deletion: ["앱 저장공간을 지우면 사용자 종목과 루틴, 세트 이력과 개인 기록이 삭제됩니다.", "Clearing app storage removes custom exercises, routines, set history and personal records."],
  }),
  utilityPolicy({
    slug: "recallgrid", name: "RecallGrid", category: ["간격 반복 플래시카드", "Spaced repetition flashcards"],
    records: ["덱·카드 내용·복습 이력·시험일", "decks, card content, review history and exam dates"],
    data: ["카드 앞뒷면, 빈칸 텍스트, 덱, 평가, 다음 복습일, 시험일과 학습 이력을 기기에 저장합니다.", "Card fronts and backs, cloze text, decks, ratings, review dates, exam dates and study history stay on the device."],
    permissions: ["복습 간격은 기기에서 계산합니다. 직접 선택한 TSV·CSV 파일에서 카드를 읽으며 내보낸 파일에도 카드 내용이 포함됩니다.", "Review intervals are computed locally. Cards are read from TSV or CSV files you select. Exports include card content."],
    placement: "decks-footer-banner", screen: ["덱 목록", "the Decks list", "デッキ一覧"],
    protectedScreen: ["집중 복습 화면", "the focused review screen"],
    support: ["가져오기에 실패하면 TSV·CSV 구분자와 앞면·뒷면 열을 확인하세요. 문의에 실제 학습 자료를 보내지 마세요.", "Check TSV or CSV delimiters and front and back columns. Do not send study materials to support."],
    deletion: ["앱 저장공간을 지우면 덱, 가져온 카드와 복습 이력이 삭제됩니다. 가져온 원본 파일은 그대로 남습니다.", "Clearing app storage removes decks, imported cards and review history. Source files remain where you saved them."],
  }),
  utilityPolicy({
    slug: "billcraft", name: "BillCraft", category: ["견적서·청구서·미수금", "Quotes, invoices and receivables"],
    records: ["사업자·고객 정보·계좌·견적·청구·입금 내역", "business and client details, bank details, quotes, invoices and payment entries"],
    data: ["상호, 사업자번호, 계좌, 고객사, 품목과 단가, 세율, 견적서, 청구서와 입금 기록을 기기에 저장합니다.", "Business names, tax IDs, bank details, clients, items, rates, taxes, estimates, invoices and payment records are stored locally."],
    permissions: ["금액은 오프라인으로 계산하며 자금을 이체하지 않습니다. 인쇄하거나 공유할 문서에 계좌와 고객 정보가 들어갈 수 있으니 수신처를 확인하세요.", "Totals are calculated offline. The app does not move money. Verify the destination before sharing or printing documents with client or bank details."],
    placement: "archive-footer-banner", screen: ["보관함 문서 목록", "the Documents list", "書類一覧"],
    protectedScreen: ["문서 작성·인쇄 화면", "the editor or print screen"],
    support: ["잔액이 다르면 통화, 할인, 세율과 부분 입금을 확인하세요. 문의에 계좌번호, 고객 정보나 청구서 원본을 보내지 마세요.", "Check currency, discounts, tax and partial payments. Never send bank details, client information or original invoices to support."],
    deletion: ["앱 저장공간을 지우면 사업자·고객 정보, 문서와 입금 내역이 삭제됩니다. 발송한 문서나 실제 거래에는 영향을 주지 않습니다.", "Clearing app storage removes business and client details, documents and payment entries. Sent documents and actual transactions are unaffected."],
  }),
  utilityPolicy({
    slug: "cufflog", name: "CuffLog", category: ["혈압·맥박 수동 기록", "Manual blood pressure and pulse log"],
    records: ["혈압·맥박·측정 조건·메모·리포트", "blood pressure, pulse, reading details, notes and reports"],
    data: ["가정용 혈압계로 측정한 혈압과 맥박을 수동으로 입력합니다. 측정 시각, 팔, 자세, 메모와 함께 기기에 보관합니다.", "Manually enter blood pressure and pulse from a home blood pressure monitor. Readings, times, arm, posture and notes are stored on your device."],
    permissions: ["스마트폰 센서로 혈압을 측정하지 않습니다. 평균동맥압(MAP)과 진료용 요약은 기기에서 계산합니다. 건강 정보가 담긴 내보내기 파일은 직접 관리해 주세요.", "CuffLog does not measure blood pressure with phone sensors. It estimates MAP and prepares visit reports locally. Keep exported health files private."],
    placement: "settings-only-npa-banner", screen: ["설정 화면", "Settings", "設定"],
    protectedScreen: ["기록·추세·리포트 화면", "entry, trend or report screens"],
    support: ["입력한 수치와 측정 시각, 선택 기간과 기준을 확인하세요. 앱은 진단을 제공하지 않습니다. 문의에 혈압 기록이나 리포트를 보내지 마세요.", "Check entries, times, period and reference settings. The app provides no diagnosis. Do not send readings or reports to support."],
    deletion: ["앱 저장공간을 지우면 측정 기록, 메모와 설정이 삭제됩니다. 진료용 HTML이나 CSV·JSON 사본도 저장 위치에서 삭제하세요.", "Clearing app storage removes readings, notes and preferences. Delete HTML reports and CSV or JSON backups from their saved locations."],
  }),
  utilityPolicy({
    slug: "leafkeep", name: "LeafKeep", category: ["식물 물주기·가드닝 일지", "Plant watering and garden journal"],
    records: ["식물·공간·물주기 일정·성장 기록", "plants, rooms, watering schedules and growth history"],
    data: ["식물 이름과 품종, 공간과 채광, 화분 재질, 관리 일정과 성장 일지를 기기에 저장합니다.", "Plant names and varieties, room and light conditions, pot material, care schedules and growth logs stay on your device."],
    permissions: ["계절과 화분 재질에 따른 일정은 기기에서 계산합니다. 기기 알림을 사용하려면 알림 권한이 필요합니다.", "Schedules are calculated locally from season and pot material. Local reminders require notification permission."],
    placement: "journal-footer-banner", screen: ["일지 화면", "Journal", "日誌"],
    support: ["물주기 예정일이 다르면 계절과 화분 재질, 마지막 관리일을 확인하세요. 알림이 오지 않으면 기기의 알림 설정을 확인하세요.", "Check the season, pot material and last care date. For missing reminders, check device notification settings."],
    deletion: ["앱 저장공간을 지우면 식물별 설정, 관리 일정과 성장 이력이 삭제됩니다.", "Clearing app storage removes plant settings, care schedules and growth history."],
  }),
  utilityPolicy({
    slug: "pagepace", name: "PagePace", category: ["독서 타이머·완독 예상 시간", "Reading timer and finish estimate"],
    records: ["서재·독서 시간·문장·메모", "library, reading time, quotes and notes"],
    data: ["책 제목, ISBN, 읽은 쪽수, 평점, 독서 시간과 목표, 페이지별 문장, 태그와 메모를 기기에 저장합니다.", "Book titles, ISBNs, page counts, ratings, reading times and goals, quotes, tags and notes are stored on the device."],
    permissions: ["타이머와 완독 시간 계산은 오프라인으로 작동합니다. 복사하거나 내보낸 문장과 메모는 선택한 앱 또는 파일에 남을 수 있습니다.", "Timing and finish estimates work offline. Copied or exported passages and notes may remain in the destination app or file."],
    placement: "stats-footer-banner", screen: ["통계 화면", "Stats", "統計"],
    protectedScreen: ["집중 타이머 화면", "the focus timer screen"],
    support: ["독서 속도가 다르면 시작·종료 쪽수와 일시정지 시간을 확인하세요. 완독 예상 시간은 읽는 속도에 따라 달라집니다.", "Check start and end pages and paused time. The finish estimate changes with your reading speed."],
    deletion: ["앱 저장공간을 지우면 서재, 독서 이력, 목표와 문장 노트가 삭제됩니다.", "Clearing app storage removes your library, reading history, goals and quote cards."],
  }),
];

/** AdMob + RevenueCat 고지. 기본 빌드는 off, 스토어 빌드에서만 켜질 수 있다. */
export function commerceText(entry: PolicyEntry): Bi[] {
  const c = entry.commerce;
  if (c.kind === "fixed") return c.text;
  const npaKo = c.npa ? ", 비개인화 광고 전용" : "";
  const npaEn = c.npa ? ", non-personalized ads only" : "";
  const out: Bi[] = [
    [`기본 개발 빌드에서는 광고와 결제가 꺼져 있습니다(off). 스토어 출시 빌드에서는 Google AdMob 광고(Google UMP 동의 절차 적용${npaKo})와 RevenueCat을 통한 인앱 구매·구매 복원이 활성화될 수 있습니다. 앱 안의 개인 기록(${c.records[0]})은 광고·결제 SDK로 전송하지 않습니다.`,
      `Ads and purchases are off in default development builds. Store release builds may enable Google AdMob ads (with Google UMP consent${npaEn}) and in-app purchases and restore through RevenueCat. Your personal records in the app (${c.records[1]}) are never sent to the ad or purchase SDKs.`],
    c.npa
      ? ["이 앱은 관심 기반 맞춤 광고를 요청하지 않고 비개인화 광고만 요청합니다. 비개인화 광고에서도 Google은 빈도 제한, 부정 행위 방지, 집계 보고를 위해 기기 정보와 IP 주소를 처리할 수 있습니다. 유럽경제지역·영국·스위스 등에서는 동의 화면이 표시되며, 앱의 개인정보 선택 메뉴에서 다시 선택할 수 있습니다.",
        "This app never requests interest-based ads, only non-personalized ads. Even then, Google may process device information and IP address for frequency capping, fraud prevention and aggregate reporting. In the EEA, UK, Switzerland and similar regions a consent form is shown, and you can change your choice from the app's privacy options."]
      : ["광고가 켜지면 Google은 광고 제공·측정·부정 행위 방지를 위해 기기 정보, 광고 식별자(동의와 기기 설정에 따름), IP 주소, 광고 상호작용, 진단 정보를 처리할 수 있습니다. 유럽경제지역·영국·스위스 등에서는 동의 화면이 표시되며, 앱의 개인정보 선택 메뉴에서 다시 선택할 수 있습니다. 기기 설정에서 광고 ID를 재설정하거나 맞춤 광고를 끌 수 있습니다.",
        "When ads are on, Google may process device information, the advertising ID (subject to consent and device settings), IP address, ad interactions and diagnostics to serve and measure ads and prevent fraud. In the EEA, UK, Switzerland and similar regions a consent form is shown, and you can change your choice from the app's privacy options. You can reset the advertising ID or opt out of personalized ads in device settings."],
    ["인앱 구매가 켜지면 결제는 App Store 또는 Google Play가 처리하고, RevenueCat은 무작위로 만든 익명 앱 사용자 ID, 구매 상품, 거래 상태와 영수증 정보로 구매 확인과 복원을 처리합니다. 회사는 카드 번호 등 결제수단 정보를 받지 않습니다. 광고 제거를 구매하거나 복원하면 광고를 요청하지 않습니다.",
      "When in-app purchases are on, payment is handled by the App Store or Google Play, and RevenueCat uses a random anonymous app user ID, the product, transaction status and receipt to verify and restore purchases. SANDA never receives card numbers or other payment details. After you buy or restore ad removal, no ads are requested."],
  ];
  return [...out, ...(c.extra ?? [])];
}

export const thirdPartyLinks = [
  { href: "https://policies.google.com/privacy", label: ["Google 개인정보처리방침", "Google Privacy Policy"] as Bi },
  { href: "https://policies.google.com/technologies/partner-sites", label: ["Google 파트너 사이트·앱의 데이터 사용", "How Google uses data from partner sites and apps"] as Bi },
  { href: "https://www.revenuecat.com/privacy", label: ["RevenueCat 개인정보처리방침", "RevenueCat Privacy Policy"] as Bi },
];

const standardPolicies = ["privacy", "support", "data-deletion"] as const;
const connectPolicies = [...standardPolicies, "terms"] as const;
export type PolicyKind = (typeof connectPolicies)[number];
export type PolicyLang = "ko" | "en";
export const byApp = (slug: string) => policies.find(entry => entry.slug === slug);
export const policyKinds = (slug: string): readonly PolicyKind[] =>
  byApp(slug)?.connect ? connectPolicies : standardPolicies;
export const isPolicy = (slug: string, value: string): value is PolicyKind =>
  policyKinds(slug).some(kind => kind === value);
export const policyHref = (lang: PolicyLang, slug: string, kind: PolicyKind) =>
  (lang === "en" ? "/en" : "") + "/apps/" + slug + "/" + kind + "/";
export const policyLabels: Record<PolicyKind, Bi> = {
  terms: ["이용약관", "Terms of Use"],
  privacy: ["개인정보 처리방침", "Privacy policy"],
  support: ["고객지원", "Support"],
  "data-deletion": ["데이터 삭제 안내", "Data deletion"],
};
