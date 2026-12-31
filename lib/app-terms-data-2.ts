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
 * Group 2 (30 apps):
 * - Security / System / Network (8)
 * - Utility / Productivity / Game / Religion (22)
 */
export const TERMS_PROFILES_GROUP_2: Record<string, TermsProfile> = {
  // ─── SECURITY / SYSTEM / NETWORK (8) ───
  rowdoro: {
    slug: "rowdoro",
    domain: "security",
    version: "v1.1.0",
    revisions: upgradedRevisions("2026-12-18", "2026-12-18", "초기 한국어 이용약관 게시", "Initial Korean terms published"),
    releaseStatus: [
      "개발 중(버전 0.1.0)이며 공개 설치본은 아직 없습니다. 광고·인앱결제·분석 SDK가 없는 무료 앱입니다.",
      "In development (v0.1.0) with no public installer yet. Provided free with no ads, in-app purchases, or analytics SDKs.",
    ],
    billingModel: "free_no_iap",
    npaOnly: false,
    purpose: [
      "이 약관은 Rowdoro에서 권한 있는 PostgreSQL·MariaDB 서버 및 로컬 SQLite 파일을 안전하게 조회하고 허용된 테이블의 개별 행을 확인 후 수정하는 조건을 정합니다.",
      "These Terms govern browsing authorized PostgreSQL and MariaDB servers and local SQLite copies, and editing single rows on user-permitted tables in Rowdoro.",
    ],
    keyTerms: [
      "‘직접 연결’이란 Rowdoro가 회사 중계 서버 없이 이용자 기기에서 사용자가 입력한 데이터베이스 서버로 TLS 인증서를 검증해 직접 접속하는 방식을 말합니다.",
      "“Direct Connection” means Rowdoro connecting straight from your device to the database server you specify after TLS certificate verification, with zero SANDA relay servers.",
    ],
    liveFeatures: [
      "PostgreSQL·MariaDB TLS 인증서 검증 기반 직접 조회(기본 조회 전용), 25MiB 이하 단일 SQLite 파일 임시 사본 읽기(원본 비수정), 허용 테이블 단건 행 안전 확인 수정, 백그라운드 전환 시 메모리 비밀번호 삭제 및 Android 화면 캡처 차단.",
      "TLS-verified direct read-only browsing for PostgreSQL/MariaDB, read-only temporary copies for ≤25 MiB SQLite files, confirmed single-row edits on explicitly permitted tables, password wipe on background, and Android screenshot blocking.",
    ],
    plannedFeatures: [
      "공개 배포판 준비 중(임의 SQL 실행·스키마 편집·일괄 변경은 안전 원칙상 제공하지 않습니다).",
      "Public release in preparation (arbitrary SQL execution, schema editing, and bulk mutations are intentionally excluded for safety).",
    ],
    userDuties: [
      "이용자는 정당한 접근 권한을 보유한 데이터베이스와 계정만 사용해야 하며, 조회 전용 계정을 권장합니다. 앱 사용을 위해 데이터베이스 포트를 공용 인터넷에 개방하지 말고 사설망 접속 시 승인된 VPN을 먼저 사용하세요. 행 수정 저장 전 변경 내용을 반드시 재확인해야 합니다.",
      "Use only databases and accounts you are authorized to access (read-only accounts recommended). Never expose DB ports to the public internet; use an approved VPN for private networks, and carefully confirm every single-row edit before saving.",
    ],
    prohibitedConduct: [
      "권한 없는 데이터베이스 무단 접근·조회·변조, 고객 개인정보·영업비밀의 무단 반출, 인증서 검증 우회 시도 및 불법 침투 행위를 엄격히 금지합니다.",
      "Accessing, querying, or modifying any database without authorization, exfiltrating personal/confidential data, or bypassing TLS verification is strictly prohibited.",
    ],
    ugcRule: [
      "이용자가 조회·수정한 데이터베이스 레코드의 모든 권리와 보안 책임은 해당 데이터베이스 운영자 및 이용자에게 있으며 회사는 어떠한 접속 정보나 행 데이터도 수집하지 않습니다.",
      "All rights and security responsibilities for database contents belong to you and the database operator; SANDA never collects credentials or row data.",
    ],
    storageEngine: [
      "Rowdoro는 연결 정보, 비밀번호, 조회한 행을 기기에 영구 저장하지 않는 메모리 전용(Zero-Persistence) 구조입니다. 비밀번호는 연결 중 메모리에만 존재하며 앱이 백그라운드로 가면 즉시 지워집니다. 선택한 SQLite 파일은 임시 사본으로만 읽고 닫거나 재시작 시 자동 삭제합니다.",
      "Rowdoro is memory-only (zero-persistence): connection details, passwords, and viewed rows are never permanently saved, and passwords are wiped immediately when backgrounded. Picked SQLite files are read via temporary copies deleted on close or restart.",
    ],
    thirdPartySpecific: [
      "연결한 외부 데이터베이스 서버는 접속 시각, IP 주소, 실행된 쿼리를 자체 로그로 기록할 수 있으며 이는 해당 서버 운영자의 정책을 따릅니다.",
      "The database server you connect to may log connection times, IP addresses, and queries under its own operator's policies.",
    ],
    domainSpecialTitle: ["권한 있는 DB 전용·즉시 반영 및 메모리 전용 고지", "Authorized DB Only, Immediate Write & Zero-Persistence Notice"],
    domainSpecialClauses: [
      ["적법한 권한 범위 내 이용: 이용자가 정당한 권한을 부여받은 DB·파일에만 접속해야 하며, 행 수정 저장 시 변경 사항은 원격 데이터베이스에 즉시 반영되므로 운영 DB 변경에 각별히 주의해야 합니다.",
        "Authorized access & immediate writes: Connect only to databases and files you are authorized to use. Confirmed single-row edits write immediately to the target database."],
      ["기능 범위 한계: 임의 SQL 실행, 스키마 편집, 일괄 변경은 지원하지 않으며 SQLite는 25MiB 이하 단일 파일만 열 수 있습니다. 미리보기는 열·테이블 수 상한이 있습니다.",
        "Scope limits: Arbitrary SQL, schema edits, and bulk writes are unsupported; SQLite is capped at single files ≤25 MiB with preview row/column limits."],
    ],
  },
  vaultotp: {
    slug: "vaultotp",
    domain: "security",
    version: "v1.0.0",
    revisions: REV_NEW,
    releaseStatus: [
      "출시 준비 중(버전 1.0.0)이며 App Store 및 Google Play 출시를 준비하고 있습니다. 기본 개발 빌드는 광고·결제가 꺼져 있습니다.",
      "Preparing for release (v1.0.0) on the App Store and Google Play; ads and purchases are off by default.",
    ],
    billingModel: "one_time_ad_free",
    productId: "vaultotp_remove_ads",
    entitlement: "ad_free",
    npaOnly: true,
    bannerPlacement: [
      "스토어 버전에서 광고를 켜면 설정 화면 하단(settings-footer-banner)에만 비개인화 배너를 표시합니다.",
      "If ads are enabled in store builds, a non-personalized banner appears only at the bottom of Settings (settings-footer-banner).",
    ],
    protectedScreens: [
      "인증 코드 금고 화면에는 광고가 없습니다.",
      "No ads appear on the code vault screen.",
    ],
    purpose: [
      "이 약관은 VaultOTP에서 TOTP·HOTP 2단계 인증(2FA) 비밀키를 기기 내 AES-256-GCM 암호화 금고에 보관하고 오프라인 인증 코드를 생성하며 암호화 백업을 관리하는 조건을 정합니다.",
      "These Terms govern storing TOTP/HOTP 2FA secret keys in an on-device AES-256-GCM vault, generating offline codes, and managing encrypted backups in VaultOTP.",
    ],
    keyTerms: [
      "‘2FA 비밀키 금고’란 기기 보안 저장소(SecureStore) 난수 키로 AES-256-GCM 봉인된 vaultotp.db를, ‘암호화 백업’이란 12자 이상 암호구와 PBKDF2-HMAC-SHA256 600,000회·AES-256-GCM으로 암호화된 백업 파일을 말합니다.",
      "“2FA Secret Vault” means vaultotp.db sealed with AES-256-GCM using a random device key in SecureStore; “Encrypted Backup” means a backup sealed with a 12+ character passphrase using PBKDF2-HMAC-SHA256 (600,000 iterations) and AES-256-GCM.",
    ],
    liveFeatures: [
      "오프라인 TOTP·HOTP(SHA-1·SHA-256·SHA-512) 코드 생성, AES-256-GCM 로컬 DB 봉인, PIN·생체인증 잠금, 12자 이상 암호구 기반 암호화 백업 내보내기·복원, otpauth:// URI 내보내기.",
      "Offline TOTP/HOTP (SHA-1/256/512) code generation, AES-256-GCM local DB sealing, PIN/biometric lock, 12+ character passphrase encrypted backup/restore, and otpauth:// URI export.",
    ],
    plannedFeatures: [
      "App Store·Google Play 출시, 설정 화면 하단 비개인화 배너 및 1회 평생 광고 제거(vaultotp_remove_ads → ad_free).",
      "App Store / Google Play release with Settings non-personalized banner and one-time ad removal (vaultotp_remove_ads → ad_free).",
    ],
    userDuties: [
      "이용자는 암호화 백업 파일과 12자 이상 암호구, 기기 PIN, 그리고 각 외부 서비스가 발급한 비상 복구 코드를 안전하게 별도 보관해야 하며, 계정을 삭제하거나 앱을 지우기 전에 해당 외부 서비스에서 2FA를 해제하거나 대체 인증 수단을 등록해야 합니다.",
      "You must securely safeguard your encrypted backup file, 12+ character passphrase, PIN, and each service's emergency recovery codes, and disable or migrate 2FA at each service before deleting accounts or uninstalling.",
    ],
    prohibitedConduct: [
      "타인의 2FA 비밀키·otpauth:// URI를 무단 취득·등록하거나 암호화 모듈을 변조하는 행위를 금지합니다.",
      "Importing another person's 2FA secret keys without authorization or tampering with encryption modules is prohibited.",
    ],
    ugcRule: [
      "이용자가 등록한 서비스명·계정 라벨·비밀키의 권리와 보안 책임은 전적으로 이용자에게 있으며, 회사는 클라우드 동기화나 서버 백업을 제공하지 않습니다.",
      "You retain all rights and security responsibility for stored 2FA accounts and keys; SANDA operates no cloud sync or recovery server.",
    ],
    storageEngine: [
      "모든 비밀키·알고리즘·HOTP 카운터는 기기 내 vaultotp.db에 AES-256-GCM으로 봉인되며 난수 키는 기기 보안 저장소(SecureStore)에 보관됩니다. 클라우드 백업·동기화가 없으므로 암호구나 PIN을 분실하면 회사도 절대 복구할 수 없습니다. otpauth:// URI 내보내기에는 비밀키가 평문으로 담기므로 유출에 주의하세요.",
      "All secrets stay AES-256-GCM sealed in vaultotp.db with a random key in SecureStore. With no cloud sync, SANDA CANNOT recover a forgotten passphrase or PIN. Exported otpauth:// URIs contain plaintext secrets — handle them with extreme care.",
    ],
    domainSpecialTitle: ["암호구·PIN 복구 불가 및 2FA 잠김 방지 고지", "Irrecoverable Passphrase/PIN & 2FA Lockout Warning"],
    domainSpecialClauses: [
      ["암호구·PIN 분실 시 복구 불가: VaultOTP는 제로-지식 오프라인 금고로서 회사가 이용자의 비밀키·암호구·PIN을 보관하지 않습니다. 암호구·PIN 분실, 기기 분실·초기화, 백업 미실시로 인해 외부 계정에 접근하지 못하게 되는 위험을 방지하기 위해 반드시 암호화 백업과 서비스별 복구 코드를 별도로 보관하세요.",
        "No passphrase or PIN recovery: VaultOTP is a zero-knowledge offline vault; SANDA never stores your keys, passphrase, or PIN. Always keep offline encrypted backups and provider recovery codes to avoid account lockout."],
      ["기기 시각 동기화: TOTP 코드는 기기 시스템 시각에 의존하므로 기기 설정에서 날짜·시간 자동 설정을 유지해야 합니다.",
        "Device clock accuracy: TOTP codes depend on accurate system time; keep automatic network time enabled on your device."],
    ],
  },
  passdeck: {
    slug: "passdeck",
    domain: "security",
    version: "v1.0.0",
    revisions: REV_NEW,
    releaseStatus: [
      "출시 준비 중(버전 1.0.0)이며 App Store 및 Google Play 출시를 준비하고 있습니다. 기본 개발 빌드는 광고·결제가 꺼져 있습니다.",
      "Preparing for release (v1.0.0) on the App Store and Google Play; ads and purchases are off by default.",
    ],
    billingModel: "one_time_ad_free",
    productId: "passdeck_remove_ads",
    entitlement: "ad_free",
    npaOnly: true,
    bannerPlacement: [
      "스토어 버전에서 광고를 켜면 관리 화면 하단(manage-footer-banner)에만 비개인화 배너를 표시합니다.",
      "If ads are enabled in store builds, a non-personalized banner appears only at the bottom of Manage (manage-footer-banner).",
    ],
    protectedScreens: [
      "스캔 화면에는 광고가 없습니다.",
      "No ads appear on the scan screen.",
    ],
    purpose: [
      "이 약관은 PassDeck에서 멤버십 바코드·QR 코드와 쿠폰을 기기 내 SQLCipher 암호화 지갑에 저장하고 XChaCha20-Poly1305 암호화 백업으로 이전하는 조건을 정합니다.",
      "These Terms govern storing loyalty barcodes, QR codes, and coupons in an on-device SQLCipher wallet and transferring them via XChaCha20-Poly1305 encrypted backups in PassDeck.",
    ],
    keyTerms: [
      "‘멤버십·쿠폰 지갑’이란 SQLCipher로 기기에 암호화 저장되는 카드 번호, 바코드·QR 코드, 쿠폰, 만료일 및 표시 이력을 말합니다.",
      "“Loyalty & Coupon Wallet” means membership numbers, barcodes, QR codes, coupons, expiry dates, and display history encrypted locally via SQLCipher.",
    ],
    liveFeatures: [
      "카메라 스캔 또는 수동 입력을 통한 바코드·QR 등록, SQLCipher 로컬 암호화 저장, 만료일 관리, 비밀번호 기반 XChaCha20-Poly1305 이전 백업 내보내기·복원.",
      "Camera scan or manual barcode/QR entry, local SQLCipher encryption, expiry tracking, and password-protected XChaCha20-Poly1305 transfer backups.",
    ],
    plannedFeatures: [
      "App Store·Google Play 출시, 관리 화면 하단 비개인화 배너 및 1회 평생 광고 제거(passdeck_remove_ads → ad_free).",
      "App Store / Google Play release with Manage footer non-personalized banner and one-time ad removal (passdeck_remove_ads → ad_free).",
    ],
    userDuties: [
      "이용자는 본인이 적법하게 보유한 멤버십·쿠폰만 등록하고, 쿠폰 유효기간·사용 조건·매장 스캐너 인식 여부를 직접 확인하며, 백업 비밀번호를 안전하게 보관해야 합니다.",
      "Store only memberships and coupons you lawfully hold, verify expiry dates and merchant acceptance yourself, and safeguard your transfer-backup password.",
    ],
    prohibitedConduct: [
      "타인의 유료 기프티콘·쿠폰·멤버십 바코드를 도용하거나 위조 바코드를 생성·행사하는 행위를 금지합니다.",
      "Storing stolen gift cards/coupons or creating/using counterfeit barcodes is strictly prohibited.",
    ],
    ugcRule: [
      "이용자가 등록한 카드 번호, 쿠폰 정보, 메모의 권리와 책임은 이용자에게 있으며 회사 서버로 전송되지 않습니다.",
      "You retain all rights and responsibility for stored cards, coupons, and notes; nothing is sent to SANDA servers.",
    ],
    storageEngine: [
      "카드·쿠폰 데이터는 기기 내 SQLCipher 데이터베이스에 암호화 저장되며, 이전용 백업은 이용자가 정한 비밀번호로 XChaCha20-Poly1305 암호화됩니다. 회사는 백업 비밀번호를 보관하지 않으므로 분실 시 복구할 수 없습니다.",
      "Wallet data is SQLCipher-encrypted locally, and transfer backups use XChaCha20-Poly1305 with your password. SANDA cannot recover lost backup passwords.",
    ],
    domainSpecialTitle: ["백업 비밀번호 복구 불가 및 매장 스캔·유효기간 고지", "Irrecoverable Backup Password & Merchant Acceptance Notice"],
    domainSpecialClauses: [
      ["암호화 백업 비밀번호 복구 불가: 회사는 이용자의 백업 비밀번호나 카드 원본을 저장하지 않으므로 비밀번호 분실 또는 앱 삭제 시 데이터를 복구할 수 없습니다.",
        "No password recovery: SANDA never stores your backup password or card originals and cannot recover lost passwords or deleted wallets."],
      ["발급사 정책 및 스캔 환경 한계: 쿠폰 사용 가능 여부, 잔액, 만료일은 해당 발급사·가맹점 정책을 따르며, 화면 보호필름·밝기·구형 레이저 스캐너 환경에 따라 바코드 인식이 제한될 수 있습니다.",
        "Issuer rules & scanner limits: Coupon validity and balances follow the issuer's terms; screen brightness, protectors, or legacy laser scanners may affect barcode reading."],
    ],
  },
  linkguard: {
    slug: "linkguard",
    domain: "security",
    version: "v1.0.0",
    revisions: REV_NEW,
    releaseStatus: [
      "출시 준비 중(버전 1.0.0)이며 App Store 및 Google Play 출시를 준비하고 있습니다. 기본 개발 빌드는 광고·결제가 꺼져 있습니다.",
      "Preparing for release (v1.0.0) on the App Store and Google Play; ads and purchases are off by default.",
    ],
    billingModel: "one_time_ad_free",
    productId: "linkguard_remove_ads",
    entitlement: "ad_free",
    npaOnly: true,
    bannerPlacement: [
      "스토어 버전에서 광고를 켜면 보안 체크리스트 하단(checklist-footer-banner)에만 비개인화 배너를 표시합니다.",
      "If ads are enabled in store builds, a non-personalized banner appears only at the bottom of the Security checklist (checklist-footer-banner).",
    ],
    protectedScreens: [
      "URL·QR 검사 화면에는 광고가 없습니다.",
      "No ads appear on the URL and QR check screens.",
    ],
    purpose: [
      "이 약관은 LinkGuard에서 URL과 QR 코드를 오프라인 규칙 기반으로 점검하고 추적 파라미터를 정리하며 선택한 사진의 EXIF·GPS 메타데이터를 기기 안에서 제거하는 조건을 정합니다.",
      "These Terms govern checking URLs and QR codes offline with static rules, cleaning tracking parameters, and stripping photo EXIF/GPS metadata locally in LinkGuard.",
    ],
    keyTerms: [
      "‘정적 URL·QR 점검’이란 외부 서버로 링크를 전송하지 않고 기기 내장 규칙으로 동형문자(호모그래프), IP 주소, 단축 URL, 의심 패턴 등을 1차 확인하는 기능을 말합니다.",
      "“Static URL/QR Inspection” means checking entered URLs or scanned QR codes locally with built-in rules (lookalike characters, raw IPs, shorteners, etc.) without sending links to external servers.",
    ],
    liveFeatures: [
      "오프라인 정적 규칙 URL·QR 코드 점검 및 추적 파라미터 제거, 기기 내 사진 EXIF·GPS 메타데이터 조회·제거, 보안 체크리스트, 로컬 점검 이력 저장.",
      "Offline static-rule URL/QR inspection and tracker stripping, local photo EXIF/GPS inspection and removal, security checklist, and local scan history.",
    ],
    plannedFeatures: [
      "App Store·Google Play 출시, 보안 체크리스트 하단 비개인화 배너 및 1회 평생 광고 제거(linkguard_remove_ads → ad_free).",
      "App Store / Google Play release with Security checklist non-personalized banner and one-time ad removal (linkguard_remove_ads → ad_free).",
    ],
    userDuties: [
      "이용자는 정적 점검에서 경고가 없더라도 출처가 불분명한 링크 접속·개인정보 입력·파일 실행에 스스로 주의해야 하며, 금융·공공기관은 공식 앱이나 북마크로 직접 접속해야 합니다.",
      "Even when static checks show no warning, you must exercise independent caution with unfamiliar links and access banks or official services directly via official apps or bookmarks.",
    ],
    prohibitedConduct: [
      "LinkGuard를 공인 백신·악성코드 실시간 차단기로 오인·홍보하거나 피싱 링크 제작·우회 테스트 목적으로 사용하는 행위를 금지합니다.",
      "Misrepresenting LinkGuard as an antivirus or using it to test or craft phishing links is prohibited.",
    ],
    ugcRule: [
      "이용자가 검사한 URL, 정리한 사진 사본의 권리와 관리 책임은 이용자에게 있으며 외부 서버로 전송되지 않습니다.",
      "You retain all rights to inspected URLs and cleaned photo copies; nothing is sent to external servers.",
    ],
    storageEngine: [
      "점검 이력과 설정은 기기 내 SQLite 데이터베이스에 저장됩니다. EXIF·GPS를 제거한 사진 사본은 이용자가 저장한 위치에 남으며, 앱 저장공간을 지워도 저장된 사진 사본은 별도로 삭제해야 합니다.",
      "Scan history and settings stay in on-device SQLite. Cleaned photo copies remain wherever you saved them and must be managed separately.",
    ],
    domainSpecialTitle: ["비백신·정적 점검 한계 및 완벽 탐지 불가 고지", "Not an Antivirus & Static Inspection Limits Notice"],
    domainSpecialClauses: [
      ["비백신·완벽 탐지 불가: LinkGuard는 모바일 백신, 실시간 네트워크 방화벽 또는 악성코드 파일 검사기가 아닙니다. 오프라인 정적 규칙 점검은 최신 피싱 도메인, 정상 도메인 해킹, 단축 URL 최종 목적지 악성코드 등을 완벽히 탐지하거나 안전을 보장할 수 없습니다.",
        "Not an antivirus — no safety guarantee: LinkGuard is not an antivirus, firewall, or malware scanner. Offline static rules cannot detect every new phishing site, compromised legitimate domain, or redirect target, and passing a check never guarantees a link is safe."],
      ["EXIF 정리 사본 확인: 사진 메타데이터 제거 후에도 원본 사진은 사진첩에 남을 수 있으므로 외부 공유 시 EXIF가 제거된 사본을 선택했는지 직접 확인해야 합니다.",
        "Verify cleaned copies: Original photos may remain in your library; always confirm you are sharing the EXIF-stripped copy."],
    ],
  },
  disksweep: {
    slug: "disksweep",
    domain: "security",
    version: "v1.0.0",
    revisions: REV_NEW,
    releaseStatus: [
      "개발 중인 macOS 데스크톱 앱(광고·광고 SDK 없음)이며, 향후 1회 구매 평생 라이선스로 출시할 예정입니다(현재 미판매).",
      "macOS desktop app in development (no ads, no ad SDK), planned as a one-time lifetime license (not yet on sale).",
    ],
    billingModel: "desktop_license_planned",
    npaOnly: false,
    purpose: [
      "이 약관은 macOS 데스크톱 앱 DiskSweep에서 사용자가 직접 선택한 폴더의 용량·캐시·중복 파일을 로컬 분석하고 Dry-Run 미리보기 후 macOS 휴지통으로만 안전하게 정리하는 조건을 정합니다.",
      "These Terms govern analyzing folder sizes, caches, and duplicate files locally on your Mac, previewing via Dry-Run, and safely moving confirmed items only to the macOS Trash in DiskSweep.",
    ],
    keyTerms: [
      "‘Dry-Run(미리보기)’이란 실제 파일을 옮기지 않고 정리 대상과 예상 확보 용량을 먼저 확인하는 기본 실행 모드를, ‘정리 영수증(receipts)’이란 휴지통으로 옮긴 항목을 되살리기 위해 로컬 폴더에 저장하는 기록을 말합니다.",
      "“Dry-Run” means the default preview mode that changes no files; “Cleanup Receipts” means local logs saved to help put Trash items back.",
    ],
    liveFeatures: [
      "사용자 선택 폴더 로컬 용량·캐시·중복 분석(외부 전송 0), 기본 Dry-Run 미리보기, macOS 휴지통 이동 전용(영구 삭제 없음), 시스템 경로(/System, /usr 등) 및 홈·문서 폴더 자체 보호, 127.0.0.1 로컬 대시보드, 복구용 영수증 기록 및 JSON·CSV 보고서 내보내기.",
      "Local folder/cache/duplicate scan (zero uploads), Dry-Run by default, macOS Trash-only cleanup (no permanent delete), hard blocks on /System, /usr, Home, and Documents roots, localhost-only (127.0.0.1) dashboard, recovery receipts, and JSON/CSV reports.",
    ],
    plannedFeatures: [
      "macOS 공증 배포판 및 1회 구매 평생 라이선스 판매 개시(현재 미판매·구독 없음).",
      "Notarized macOS distribution and one-time lifetime license sales (not yet on sale; no subscription).",
    ],
    userDuties: [
      "이용자는 정리 실행 전 Dry-Run 목록을 직접 검수해야 하며, 중요 파일은 Time Machine 등 별도 백업을 유지하고, macOS 휴지통을 비우기 전에 복구 필요 여부를 최종 확인해야 합니다.",
      "Review every Dry-Run preview carefully before running cleanup, maintain independent backups (such as Time Machine), and verify Trash contents before emptying the macOS Trash.",
    ],
    prohibitedConduct: [
      "권한 없는 타인 계정·공용 Mac의 파일을 무단 정리하거나, 시스템 경로 보호 로직을 우회·변조하는 행위를 금지합니다.",
      "Cleaning files on another user's Mac without authorization or bypassing protected system-path safeguards is prohibited.",
    ],
    ugcRule: [
      "스캔 대상 파일 및 내보낸 JSON·CSV 보고서의 권리와 보안 책임은 이용자에게 있으며, 파일 이름·경로·해시 등 어떠한 정보도 외부로 전송되지 않습니다.",
      "You retain all rights to your files and exported reports; file names, paths, sizes, hashes, and scan results are never transmitted.",
    ],
    storageEngine: [
      "정리 영수증과 설정은 Mac의 ~/Library/Application Support/DiskSweep/receipts에 로컬 저장됩니다. 파일은 macOS 휴지통으로만 이동되며 영구 삭제 기능은 없습니다. 앱 제거 후 해당 Application Support 폴더를 지우면 영수증이 삭제됩니다.",
      "Receipts and settings are saved locally under ~/Library/Application Support/DiskSweep/receipts. Files are moved only to the macOS Trash (never permanently deleted by the app). Delete that folder after removing the app to erase receipts.",
    ],
    domainSpecialTitle: ["Dry-Run 기본·휴지통 이동 전용 및 백업 권장 고지", "Dry-Run Default, Trash-Only & Backup Notice"],
    domainSpecialClauses: [
      ["영구 삭제 미지원·휴지통 비우기 주의: DiskSweep는 항목을 macOS 휴지통으로만 옮기며 앱 자체에서 영구 삭제하지 않습니다. 다만 이용자가 Finder에서 휴지통을 비우면 파일이 영구 삭제되어 복구할 수 없으므로 반드시 영수증·휴지통을 먼저 확인하세요.",
        "Trash-only & user Trash emptying: DiskSweep moves items only to the macOS Trash and never permanently deletes them. Once you empty Trash in Finder, files cannot be recovered — always check receipts and Trash first."],
      ["중복·캐시 판정 검토 책임: 캐시나 중복 파일 정리 시 특정 앱의 설정·작업 캐시가 초기화될 수 있으므로 실행 중인 앱을 닫고 Dry-Run 결과를 직접 확인해야 합니다.",
        "Review cache/duplicate hits: Cleaning app caches or duplicates may reset app states; close running apps and inspect Dry-Run previews before confirming."],
    ],
  },
  keythock: {
    slug: "keythock",
    domain: "security",
    version: "v1.0.0",
    revisions: REV_NEW,
    releaseStatus: [
      "출시 준비 중(버전 1.0.0)이며 App Store 및 Google Play 출시를 준비하고 있습니다. 기본 개발 빌드는 광고·결제가 꺼져 있습니다.",
      "Preparing for release (v1.0.0) on the App Store and Google Play; ads and purchases are off by default.",
    ],
    billingModel: "one_time_ad_free",
    productId: "keythock_remove_ads",
    entitlement: "ad_free",
    npaOnly: true,
    bannerPlacement: [
      "스토어 버전에서 광고를 켜면 호스트 앱의 설정 화면 하단(settings-footer-banner)에만 비개인화 배너를 표시합니다.",
      "If ads are enabled in store builds, a non-personalized banner appears only at the bottom of the host app's Setup screen (settings-footer-banner).",
    ],
    protectedScreens: [
      "키보드 확장과 타건 스튜디오·키캡 공방·상용구 화면에는 광고가 없습니다.",
      "No ads appear on the keyboard extension or the Studio, Workshop, or Snippets screens.",
    ],
    purpose: [
      "이 약관은 KeyThock(키톡 기계식 키보드)에서 8종 자판·기계식 스위치 타건음·햅틱·테마·상용구 및 카오모지 키보드 확장을 오프라인으로 이용하는 조건을 정합니다.",
      "These Terms govern using KeyThock's eight keyboard layouts, mechanical switch sounds, haptics, themes, snippets, and kaomoji keyboard extension offline.",
    ],
    keyTerms: [
      "‘키보드 확장’이란 iOS·Android 시스템 키보드로 동작하는 네트워크 코드 없는 입력기를, ‘iOS 전체 접근(Full Access)’이란 기기 내 스위치별 WAV 타건음과 Taptic 진동을 켜기 위한 선택적 OS 설정을 말합니다.",
      "“Keyboard Extension” means the network-free iOS/Android system keyboard; “iOS Full Access” means the optional OS toggle that unlocks local switch WAV sounds and Taptic feedback.",
    ],
    liveFeatures: [
      "네트워크 코드 없는 iOS·Android 키보드 확장(자판 8종, 테마, 상용구 최대 40개·카오모지 최대 40개 로컬 공유), 타건 스튜디오·키캡 공방, 선택적 iOS 전체 접근 기반 로컬 스위치 WAV 타건음 및 Taptic 진동, JSON 백업.",
      "Network-free iOS/Android keyboard (8 layouts, themes, up to 40 snippets & 40 kaomoji shared locally), Studio & Workshop, optional iOS Full Access local switch WAV & Taptic feedback, and JSON backup.",
    ],
    plannedFeatures: [
      "App Store·Google Play 출시, 호스트 앱 설정 화면 하단 비개인화 배너 및 1회 평생 광고 제거(keythock_remove_ads → ad_free).",
      "App Store / Google Play release with Setup footer non-personalized banner and one-time ad removal (keythock_remove_ads → ad_free).",
    ],
    userDuties: [
      "이용자는 비밀번호·신용카드 번호·주민등록번호 등 고위험 민감정보를 상용구에 저장하지 않는 것을 권장하며, 평문 JSON 백업 파일의 보관 장소를 신중히 선택해야 합니다.",
      "Avoid saving passwords, payment card numbers, or government IDs in Snippets, and safeguard plain-text JSON backups.",
    ],
    prohibitedConduct: [
      "키보드 확장을 변조해 타인의 입력 내용을 수집하거나 불법 스팸 자동 입력 도구로 악용하는 행위를 금지합니다.",
      "Modifying the keyboard extension to harvest keystrokes or using it for unlawful automated spam is prohibited.",
    ],
    ugcRule: [
      "이용자가 저장한 상용구·카오모지·테마 설정의 권리는 이용자에게 귀속됩니다. 입력한 글은 이용자가 타이핑하는 대상 앱으로만 전달되며 해당 앱의 정책을 따릅니다.",
      "You own your snippets, kaomoji, and themes. Typed text goes solely to the app you type in under that app's own policy.",
    ],
    storageEngine: [
      "자판·스위치·테마·상용구·카오모지 설정은 기기 내 SQLite 및 로컬 앱 그룹에 저장됩니다. iOS·Android 키보드 확장에는 네트워크 코드가 없어 키 입력을 서버로 전송하지 않습니다. JSON 백업에는 상용구가 평문으로 포함됩니다.",
      "Layouts, themes, snippets, and kaomoji stay on-device in SQLite/local shared storage. The keyboards contain zero networking code and never transmit keystrokes. JSON backups include snippets in plain text.",
    ],
    domainSpecialTitle: ["키보드 전체 접근(Full Access) 범위 및 키 입력 미전송 고지", "Keyboard Full Access Scope & Zero-Keystroke-Transmission Notice"],
    domainSpecialClauses: [
      ["키 입력 외부 미전송·네트워크 코드 없음: KeyThock의 iOS·Android 키보드 확장에는 네트워크 통신 코드가 없으며 입력 내용을 회사나 외부 서버로 전송·저장하지 않습니다.",
        "Zero keystroke transmission: KeyThock's iOS and Android keyboard extensions contain no networking code and never log or transmit keystrokes to SANDA or any external server."],
      ["iOS 전체 접근은 선택 사항: iOS에서 ‘전체 접근’을 꺼도 자판 8종, 테마, 상용구, 시스템 기본 클릭음을 모두 사용할 수 있습니다. ‘전체 접근’은 기기 내 스위치별 WAV 타건음과 Taptic 진동 재생을 위해서만 선택적으로 사용되며, 켠 상태에서도 키보드는 통신하지 않습니다.",
        "Optional iOS Full Access: With Full Access off, all 8 layouts, themes, snippets, and system clicks work. Turning Full Access on solely unlocks local switch WAV audio and Taptic haptics — the keyboard still makes zero network requests."],
    ],
  },
  sociallens: {
    slug: "sociallens",
    domain: "security",
    version: "v1.0.0",
    revisions: REV_NEW,
    releaseStatus: [
      "출시 준비 중(버전 1.1.0)이며 App Store 및 Google Play 출시를 준비하고 있습니다. 기본 개발 빌드는 광고·결제가 꺼져 있습니다.",
      "Preparing for release (v1.1.0) on the App Store and Google Play; ads and purchases are off by default.",
    ],
    billingModel: "pro_lifetime",
    entitlement: "pro_lifetime",
    npaOnly: false,
    purpose: [
      "이 약관은 SocialLens에서 SNS 공식 내보내기 파일(ZIP/JSON)을 오프라인 분석하거나 Bluesky·Mastodon·GitHub 공개 API를 기기에서 직접 조회해 팔로우 변화를 살펴보는 조건을 정합니다.",
      "These Terms govern analyzing official SNS export files (ZIP/JSON) offline and querying public Bluesky, Mastodon, and GitHub APIs directly from your device in SocialLens.",
    ],
    keyTerms: [
      "‘내보내기 분석’이란 Instagram·TikTok·X·Facebook에서 이용자가 직접 내려받은 공식 ZIP/JSON 파일을 기기에서 오프라인 파싱하는 기능을, ‘공개 API 조회’란 비밀번호·토큰 없이 공개 계정 이름으로 Bluesky·Mastodon·GitHub 공식 공개 엔드포인트에 기기가 HTTPS 직접 연결하는 기능을 말합니다.",
      "“Export Analysis” means offline parsing of official Instagram/TikTok/X/Facebook ZIP/JSON exports; “Public API Lookup” means direct device HTTPS calls to official public Bluesky, Mastodon, or GitHub endpoints using a public handle without passwords or tokens.",
    ],
    liveFeatures: [
      "Instagram·TikTok·X·Facebook 공식 내보내기 ZIP/JSON 오프라인 분석(SNS 로그인·비밀번호 불필요), Bluesky·Mastodon·GitHub 공식 공개 API 기기 직접 조회(SANDA 중계 서버 없음), 스냅샷 비교, 자동 보관 기간 정리, 생체 잠금, CSV 내보내기.",
      "Offline ZIP/JSON export analysis for Instagram/TikTok/X/Facebook (no social login), direct device public API lookups for Bluesky/Mastodon/GitHub (no SANDA relay), snapshot diffs, retention cleanup, biometric lock, and CSV export.",
    ],
    plannedFeatures: [
      "App Store·Google Play 출시, 스토어 빌드 내 선택적 광고(AdMob/UMP) 및 1회 Pro 평생소장 구매(pro_lifetime).",
      "App Store / Google Play release with optional store ads (AdMob/UMP) and one-time Pro lifetime purchase (pro_lifetime).",
    ],
    userDuties: [
      "이용자는 본인의 계정 내보내기 파일이나 당사자의 명시적 동의를 받아 전달받은 파일만 분석해야 하며, Bluesky·Mastodon·GitHub 공개 API 조회 시 각 플랫폼의 이용약관과 호출 한도를 준수해야 합니다.",
      "Analyze only your own export files or files explicitly provided by another person with their consent, and comply with each platform's terms and rate limits when using public API lookups.",
    ],
    prohibitedConduct: [
      "동의 없는 타인 계정·팔로워 정보의 스토킹·괴롭힘·프로파일링, 외부 플랫폼 공개 API에 대한 과도한 자동 요청, 비공개 정보를 우회 수집하려는 행위를 금지합니다.",
      "Using SocialLens for stalking, harassment, unauthorized profiling, abusive API request flooding, or attempting to bypass private-account controls is prohibited.",
    ],
    ugcRule: [
      "이용자가 불러온 내보내기 파일, 스냅샷 및 내보낸 CSV의 권리와 책임은 이용자에게 있으며 회사 서버로 전송되지 않습니다.",
      "You retain all rights and responsibility for imported exports, snapshots, and exported CSVs; nothing is sent to SANDA servers.",
    ],
    storageEngine: [
      "계정과 분석 스냅샷은 기기 내 SQLite 데이터베이스에 저장되며 Android 자동 백업에서 제외됩니다. 설정의 ‘데이터 보관 및 삭제’에서 전체·계정별·스냅샷별 삭제 및 자동 정리 기간 설정이 가능합니다.",
      "Accounts and snapshots stay in on-device SQLite (excluded from Android auto-backup). Delete all, per-account, or per-snapshot data or set auto-cleanup in Settings.",
    ],
    thirdPartySpecific: [
      "Bluesky, Mastodon, GitHub 공개 API 조회 시 이용자 기기가 해당 플랫폼 공식 엔드포인트에 직접 HTTPS 요청을 보내므로 해당 플랫폼은 IP 주소·요청 경로 등 일반 접속 정보를 자체 정책에 따라 처리할 수 있습니다. 각 플랫폼의 API 정책 변경·장애·속도 제한에 따라 조회가 제한될 수 있습니다.",
      "Public API lookups connect directly from your device to Bluesky, Mastodon, or GitHub, which receive standard connection metadata (e.g., IP address) under their own policies. Platform API changes, outages, or rate limits may restrict lookups.",
    ],
    domainSpecialTitle: ["SNS 비로그인·외부 공개 API 정책 및 비공개 목록 한계 고지", "No Social Login, Public API Policy & Private-List Limit Notice"],
    domainSpecialClauses: [
      ["SNS 로그인 미요구·독립 서비스: SocialLens는 Instagram, TikTok, X, Facebook, Bluesky, Mastodon, GitHub와 제휴·후원 관계가 없으며, 어떠한 SNS 비밀번호·쿠키·인증 토큰도 요구하지 않습니다.",
        "No social logins & independent app: SocialLens is not affiliated with or endorsed by Instagram, TikTok, X, Facebook, Bluesky, Mastodon, or GitHub, and never requests passwords, cookies, or auth tokens."],
      ["외부 공개 API·내보내기 형식 변동 한계: 비공개로 설정된 팔로우 목록은 추측하지 않고 누락으로 표시합니다. 외부 플랫폼이 내보내기 파일 구조나 공개 API 정책을 변경하면 일부 조회·파싱 기능이 제한되거나 업데이트가 필요할 수 있습니다.",
        "API & export format changes: Private lists are never guessed and appear as missing. Changes to external platforms' export schemas or public APIs may temporarily limit functionality."],
    ],
  },
  "sanda-pocket": {
    slug: "sanda-pocket",
    domain: "security",
    version: "v1.1.0",
    revisions: upgradedRevisions("2026-12-22", "2026-12-22", "초기 한국어 이용약관 게시", "Initial Korean terms published"),
    releaseStatus: [
      "홈페이지에서 Android 0.1.1 APK를 무료(무광고·무결제)로 직접 배포 중이며, App Store 및 Google Play 스토어 출시를 준비 중입니다.",
      "Android 0.1.1 APK (no ads or purchases) is distributed directly on this website; App Store / Google Play release is in preparation.",
    ],
    billingModel: "one_time_ad_free",
    productId: "sanda_pocket_remove_ads",
    entitlement: "ad_free",
    npaOnly: false,
    purpose: [
      "이 약관은 산다포켓(SANDA Pocket)에서 다운로드가 허용된 HTTPS 웹 자료(영상·오디오·PDF 등)를 묶음 단위로 기기에 내려받아 오프라인으로 열람·재생하는 조건을 정합니다.",
      "These Terms govern downloading permitted HTTPS web files (video, audio, PDF, etc.) into offline bundles on your device for local playback and access in SANDA Pocket.",
    ],
    keyTerms: [
      "‘오프라인 묶음’이란 이용자가 직접 입력한 HTTPS 주소나 배포 페이지 링크에서 기기로 직접 내려받아 보관하는 파일 묶음을 말합니다.",
      "“Offline Bundle” means a group of files downloaded directly by your device from HTTPS URLs or distribution pages you enter.",
    ],
    liveFeatures: [
      "HTTPS 파일 주소 직접 입력 및 배포 페이지 파일 선택 다운로드, 묶음별 전송 상태 관리, 저장 영상·음악 오프라인 재생, 문서 공유 메뉴 전달(Android 0.1.1 APK 기준 무광고·무결제).",
      "Direct HTTPS file and page-link downloads, per-bundle transfer status, offline video/audio playback, and system share-sheet handoff (no ads/IAP in Android 0.1.1 APK).",
    ],
    plannedFeatures: [
      "App Store·Google Play 출시, 스토어 빌드 내 선택적 광고(AdMob/UMP) 및 1회 평생 광고 제거(ad_free).",
      "App Store / Google Play release with optional store ads (AdMob/UMP) and one-time ad removal (ad_free).",
    ],
    userDuties: [
      "이용자는 기기에 내려받아 보관하거나 공유할 적법한 권한이 있는 HTTPS 자료만 사용해야 하며, 파일을 공유하기 전에 배포자의 이용 조건과 파일에 포함된 개인정보·보안 위험을 직접 확인해야 합니다.",
      "Download and keep only HTTPS materials you are legally authorized to save or share, and check publisher license terms, malware risks, and personal data before sharing any file.",
    ],
    prohibitedConduct: [
      "저작권·DRM·접근 통제를 우회한 불법 콘텐츠 다운로드 및 재배포, 악성코드·불법 촬영물 보관·유포, 외부 서버에 과부하를 유발하는 대량 자동 다운로드를 엄격히 금지합니다.",
      "Circumventing copyright, DRM, or access controls, downloading/distributing unlawful content or malware, or overloading third-party servers is strictly prohibited.",
    ],
    ugcRule: [
      "이용자가 생성한 묶음 이름 및 내려받은 파일의 권리와 적법성 책임은 이용자 및 원본 배포자에게 있으며, 회사는 이용자 보관함을 회사 서버로 동기화하지 않습니다.",
      "You and the original publishers remain solely responsible for downloaded files and bundle names; SANDA never syncs your library to SANDA servers.",
    ],
    storageEngine: [
      "묶음 정보와 다운로드한 파일은 기기 내 SQLite 데이터베이스 및 로컬 저장소에 보관됩니다. 보관함에서 개별 삭제하거나 앱을 삭제해 지울 수 있으며, 외부 공유 사본과 원본 서버 파일은 별도로 관리해야 합니다.",
      "Bundle metadata (SQLite) and downloaded files stay on your device. Delete items in-app or uninstall to erase local storage; manage shared copies separately.",
    ],
    thirdPartySpecific: [
      "이용자가 입력한 URL에 연결할 때 기기가 해당 외부 서버에 직접 요청을 보내며, 해당 서버 및 페이지가 불러오는 외부 서비스는 IP 주소, 요청 경로, 접속 시각 등을 자체 정책에 따라 처리할 수 있습니다. 예제 페이지와 파일은 회사의 GitHub Pages에서 제공합니다.",
      "Opening a URL or downloading contacts the target host directly; that host and its embedded services may log your IP address, path, and time under their own policies. Sample files are hosted on SANDA's GitHub Pages.",
    ],
    domainSpecialTitle: ["적법 다운로드 권한 및 외부 파일 보안 고지", "Lawful Download Authority & Third-Party File Security Notice"],
    domainSpecialClauses: [
      ["배포자 권한 및 저작권 준수: 산다포켓은 다운로드를 허용하는 일반 HTTPS 파일 보관을 지원하며, 스트리밍 플랫폼의 기술적 보호조치 우회를 제공하지 않습니다. 내려받은 자료의 저작권·이용 조건 준수 책임은 전적으로 이용자에게 있습니다.",
        "Publisher rights & copyright: SANDA Pocket supports downloading permitted HTTPS files only and does not bypass DRM or streaming restrictions. Ensuring lawful download and reuse rights is solely your responsibility."],
      ["외부 파일 안전성 비보장: 회사는 이용자가 외부 서버에서 직접 내려받는 파일의 진위, 안전성 또는 악성코드 여부를 검증하지 않으므로 신뢰할 수 있는 출처의 파일만 내려받으세요.",
        "External file safety: SANDA does not scan or vouch for third-party files you download; download only from trusted sources."],
    ],
  },

  // ─── UTILITY / PRODUCTIVITY / GAME / RELIGION (22) ───
  mililife: {
    slug: "mililife",
    domain: "utility",
    version: "v1.1.0",
    revisions: upgradedRevisions("2026-12-22", "2026-12-22", "초기 한국어 이용약관 게시", "Initial Korean terms published"),
    releaseStatus: [
      "비공개 개발판(버전 0.1.0)이며 스토어 출시를 준비 중입니다. 기본 개발 빌드는 광고·결제가 꺼져 있습니다.",
      "Private development build (v0.1.0) preparing for store release; ads and purchases are off by default.",
    ],
    billingModel: "one_time_ad_free",
    productId: "mililife_remove_ads",
    entitlement: "ad_free",
    npaOnly: false,
    purpose: [
      "이 약관은 밀리라이프(MiliLife)에서 군 복무 일정·전역일 계산, 급여·적금 계획, 체력 측정 기록 및 휴가 복귀 알림을 오프라인으로 관리하는 조건을 정합니다.",
      "These Terms govern tracking Korean military service dates, discharge estimates, pay/savings plans, fitness logs, and leave-return reminders offline in MiliLife.",
    ],
    keyTerms: [
      "‘복무 생활 기록’이란 이용자가 입력한 별명, 군별·부대 테마, 입대일, 전역일 보정값, 급여·지출·적금 기록, 체력 기록 및 개인 일정을 말합니다.",
      "“Service Life Records” means nickname, branch/theme, enlistment date, discharge adjustments, pay/spending/savings entries, fitness logs, and personal events.",
    ],
    liveFeatures: [
      "군별 복무기간·전역일 계산 및 직접 보정, 예정 급여·지출·적금 만기 계산, 연령대별 체력 기준 측정 기록·루틴, 기기 로컬 알림, JSON 백업 내보내기·복원.",
      "Branch-based discharge calculation and adjustment, pay/spending/savings calculators, age-bracket fitness tracking, local event reminders, and JSON backup export/restore.",
    ],
    plannedFeatures: [
      "App Store·Google Play 출시, 스토어 빌드 내 선택적 광고(AdMob/UMP) 및 1회 평생 광고 제거(ad_free).",
      "App Store / Google Play release with optional store ads (AdMob/UMP) and one-time ad removal (ad_free).",
    ],
    userDuties: [
      "이용자는 공식 전역일·봉급·진급·휴가 복귀 시각을 소속 부대와 병무청 공식 안내로 확인해야 하며, 군사 보안이 필요한 정보는 절대 입력하거나 백업 공유하지 말아야 합니다.",
      "Verify official discharge dates, pay, promotions, and leave-return deadlines with your unit and Military Manpower Administration, and never enter or export sensitive military security information.",
    ],
    prohibitedConduct: [
      "부대 근무표, 인원 현황, 부대 위치·좌표, 작전·훈련 계획 등 군사기밀·보안 정보를 입력하거나 백업 파일로 유출하는 행위를 엄격히 금지합니다.",
      "Entering or sharing military operational security data — including unit rosters, headcounts, coordinates, or operational/training plans — is strictly prohibited.",
    ],
    ugcRule: [
      "이용자가 입력한 복무 메모, 지출, 체력 기록의 권리는 이용자에게 귀속되며 회사 서버로 전송되지 않습니다.",
      "You own all service notes, spending, and fitness entries; nothing is sent to SANDA servers.",
    ],
    storageEngine: [
      "모든 복무·급여·체력·일정 데이터는 기기 내 SQLite 데이터베이스에 저장되며 Android 자동 백업에서 제외됩니다. 설정의 ‘기기 내 모든 기록 삭제하기’로 기록과 예약 알림을 모두 지울 수 있으며, 내보낸 JSON 백업은 안전하게 보관하세요.",
      "All data stays in on-device SQLite (excluded from Android auto-backup). Erase all records and reminders in Settings → Local backup & reset, and safeguard exported JSON backups.",
    ],
    domainSpecialTitle: ["군 비공식 앱·보안정보 입력 금지 및 알림 한계 고지", "Unofficial Military App, OpSec Prohibition & Reminder Limits"],
    domainSpecialClauses: [
      ["군 공식 앱 아님·공개 자료 참고값: 밀리라이프는 국방부·병무청 공식 앱이 아닙니다. 복무기간, 봉급, 적금, 체력 기준은 2026년 12월 17일 확인 공개 자료를 바탕으로 한 참고값이며, 자동 기록되는 급여는 예정 금액이지 실제 입금 확인이 아닙니다.",
        "Not an official military app: MiliLife is unaffiliated with the Ministry of National Defense or MMA. Service lengths, pay, savings, and fitness standards are reference estimates from public data (checked Dec 17, 2026), not official records."],
      ["군 보안정보 입력 금지 및 복귀 알림 한계: 부대 근무표·인원·위치·작전 등 보안 정보는 입력·공유하지 마세요. 휴가 복귀 등 중요한 알림은 기기 절전·방해금지에 따라 지연될 수 있으므로 반드시 다른 수단으로도 확인하세요.",
        "OpSec ban & reminder limits: Never enter unit rosters, personnel counts, locations, or operational details. Leave-return alerts depend on OS settings — always verify critical deadlines independently."],
    ],
  },
  packready: {
    slug: "packready",
    domain: "utility",
    version: "v1.1.0",
    revisions: upgradedRevisions("2026-12-22", "2026-12-22", "초기 한국어 이용약관 게시", "Initial Korean terms published"),
    releaseStatus: [
      "비공개 개발판(버전 0.1.0)이며 스토어 출시를 준비 중입니다. 기본 개발 빌드는 광고·결제가 꺼져 있습니다.",
      "Private development build (v0.1.0) preparing for store release; ads and purchases are off by default.",
    ],
    billingModel: "one_time_ad_free",
    productId: "packready_remove_ads",
    entitlement: "ad_free",
    npaOnly: false,
    purpose: [
      "이 약관은 짐챙김(Packready)에서 여행 일정·활동에 따른 준비물 목록을 작성하고 체크 상태와 출발 직전 준비물을 오프라인으로 관리하는 조건을 정합니다.",
      "These Terms govern creating trip-based packing lists, tracking quantities and check-offs, and cloning past lists offline in Packready.",
    ],
    keyTerms: [
      "‘여행 준비물 기록’이란 이용자가 입력한 여행명, 숙박 일수, 활동, 준비물·수량 및 체크 상태를 말합니다.",
      "“Packing Records” means trip names, dates, activities, items, quantities, and check states saved locally.",
    ],
    liveFeatures: [
      "일정·활동 기반 준비물 제안, 수량·항목 편집 및 체크 관리, 출발 직전 항목 구분, 지난 여행 목록 복제.",
      "Schedule/activity packing suggestions, item/quantity editing, departure-day reminders, and past-trip cloning.",
    ],
    plannedFeatures: [
      "App Store·Google Play 출시, 스토어 빌드 내 선택적 광고(AdMob/UMP) 및 1회 평생 광고 제거(ad_free).",
      "App Store / Google Play release with optional store ads (AdMob/UMP) and one-time ad removal (ad_free).",
    ],
    userDuties: [
      "이용자는 여권 유효기간, 비자, 처방 의약품, 기내·위탁 수하물 규정 및 세관 제한 품목을 항공사·출입국 당국에서 직접 확인해야 합니다.",
      "You must verify passport validity, visas, prescription medicines, airline baggage rules, and customs restrictions directly with airlines and authorities.",
    ],
    prohibitedConduct: [
      "짐챙김의 제안 목록을 공식 항공사·세관 반입 허용 기준으로 오용하는 행위를 금지합니다.",
      "Treating Packready suggestions as official airline or customs compliance guarantees is prohibited.",
    ],
    ugcRule: [
      "이용자가 작성한 여행 목록과 메모의 권리는 이용자에게 있으며 외부로 전송되지 않습니다.",
      "You retain all rights to your trip lists and notes; nothing is uploaded to SANDA.",
    ],
    storageEngine: [
      "여행과 준비물 데이터는 기기 내 SQLite 데이터베이스에만 저장됩니다. 여행을 삭제하거나 앱을 삭제하면 로컬 목록이 지워집니다.",
      "Trips and items stay in on-device SQLite and are erased when deleted or when the app is uninstalled.",
    ],
    domainSpecialTitle: ["여행 준비물 제안 참고 고지", "Packing Suggestion Reference Notice"],
    domainSpecialClauses: [
      ["제안 목록의 참고성: 짐챙김의 준비물 제안은 입력한 일정·활동 조건에 따른 일반 참고 목록입니다. 여권, 비자, 필수 의약품, 항공사 배터리·액체 반입 규정의 누락이나 변경에 대해서는 여행자가 직접 최종 확인해야 합니다.",
        "Reference suggestions only: Packing items are general suggestions based on your trip inputs; travelers are solely responsible for verifying passports, visas, essential medicines, and airline/customs rules."],
    ],
  },
  "malsseum-yeobaek": {
    slug: "malsseum-yeobaek",
    domain: "utility",
    version: "v1.0.0",
    revisions: REV_NEW,
    releaseStatus: [
      "출시 준비 중(버전 1.0.0)이며 App Store 및 Google Play 출시를 준비하고 있습니다. 기본 개발 빌드는 광고·결제가 꺼져 있습니다.",
      "Preparing for release (v1.0.0) on the App Store and Google Play; ads and purchases are off by default.",
    ],
    billingModel: "one_time_ad_free",
    productId: "malsseum_yeobaek_remove_ads",
    entitlement: "ad_free",
    npaOnly: true,
    bannerPlacement: [
      "스토어 버전에서 광고를 켜면 ‘오늘’ 화면 하단의 안내 영역(today-guide-footer)에만 하루 최대 2회 비개인화 광고를 요청합니다.",
      "If ads are enabled in store builds, non-personalized ads are requested only in the guide area at the bottom of Today (today-guide-footer), at most twice per day.",
    ],
    protectedScreens: [
      "성경 읽기·일기·기도 작성·잠금 화면에는 광고를 표시하지 않습니다.",
      "No ads appear while reading Scripture, writing entries or prayers, or on the lock screen.",
    ],
    purpose: [
      "이 약관은 말씀여백(Malsseum Yeobaek)에서 오프라인 성경 본문(개역한글판)을 읽고 묵상 일기, 감사·기도 기록, 책갈피를 암호화 저장·백업하는 조건을 정합니다.",
      "These Terms govern reading the bundled offline Korean Revised Version Bible and storing devotional journals, prayers, reflections, and bookmarks in encrypted local storage in Malsseum Yeobaek.",
    ],
    keyTerms: [
      "‘묵상 기록’이란 이용자가 SQLCipher 암호화 데이터베이스에 저장하는 날짜별 묵상 일기, 감사·실천 계획, 연결 성경 구절, 기도·응답 기록, 회고 및 책갈피를 말합니다.",
      "“Devotional Records” means journal entries, gratitude/action plans, linked Bible passages, prayers/answers, reflections, and bookmarks stored in encrypted SQLCipher.",
    ],
    liveFeatures: [
      "오프라인 내장 성경 본문 읽기, 묵상 일기·기도·응답·회고·책갈피 작성, SQLCipher 로컬 암호화 및 생체 잠금, 묵상 알림, 사용자 비밀번호 기반 암호화 백업 내보내기.",
      "Bundled offline Bible reading, devotional/prayer/reflection journaling and bookmarks, SQLCipher local encryption and biometric lock, reminders, and password-encrypted backup export.",
    ],
    plannedFeatures: [
      "App Store·Google Play 출시, 오늘 화면 하단 비개인화 광고(일 최대 2회) 및 1회 평생 광고 제거(malsseum_yeobaek_remove_ads → ad_free).",
      "App Store / Google Play release with limited Today-footer non-personalized ads (max 2/day) and one-time ad removal (malsseum_yeobaek_remove_ads → ad_free).",
    ],
    userDuties: [
      "이용자는 암호화 백업 파일과 직접 정한 비밀번호를 안전하게 보관해야 하며(분실 시 회사 복구 불가), 성경 본문을 인용·공유할 때 대한성서공회의 저작권·출처 표시 기준을 존중해야 합니다.",
      "Safeguard your encrypted backup file and chosen password (SANDA cannot recover forgotten passwords), and respect Korean Bible Society attribution rules when quoting Scripture.",
    ],
    prohibitedConduct: [
      "앱에 내장된 성경 본문을 무단 추출·변조해 상업적으로 재배포하거나 타인의 사적인 묵상·기도 기록을 무단 공개하는 행위를 금지합니다.",
      "Extracting, altering, or commercially redistributing the bundled Bible text or exposing another person's private devotional entries is prohibited.",
    ],
    ugcRule: [
      "이용자가 작성한 묵상 일기, 기도, 회고의 모든 권리는 이용자에게 귀속되며 회사 서버로 전송되지 않습니다.",
      "You retain full ownership of your devotional journals, prayers, and reflections; nothing is sent to SANDA servers.",
    ],
    storageEngine: [
      "묵상·기도·책갈피 기록은 기기 내 SQLCipher 암호화 데이터베이스에 저장되며 암호화 키는 기기 보안 저장소에 둡니다. 내보낸 암호화 백업의 비밀번호를 잊으면 회사도 복구할 수 없습니다.",
      "Entries are stored in on-device SQLCipher with the key in device secure storage. Exported backups are encrypted with your password; SANDA cannot recover a lost password.",
    ],
    ipAttribution: [
      "성경 본문 저작권 고지: 이 앱에 사용된 성경 본문은 「성경전서 개역한글판」(대한성서공회, 1961)이며, 대한성서공회의 안내에 따라 출처를 명시하고 본문을 변경하지 않고 제공합니다.",
      "Scripture attribution: Bible text is the Korean Revised Version (성경전서 개역한글판), Korean Bible Society, 1961, used unaltered with required attribution.",
    ],
    domainSpecialTitle: ["성경 본문 저작권(대한성서공회 1961) 및 백업 비밀번호 고지", "Bible Copyright (Korean Bible Society, 1961) & Backup Password Notice"],
    domainSpecialClauses: [
      ["성경 본문 출처 및 비변경 원칙: 내장된 「성경전서 개역한글판」(대한성서공회 1961)의 저작권은 원권리자 안내를 따르며 이용자는 본문을 임의로 개작하거나 상업적 DB로 추출할 수 없습니다.",
        "Scripture copyright: The bundled Korean Revised Version (Korean Bible Society, 1961) must not be altered or extracted for commercial redistribution."],
      ["암호화 백업 비밀번호 복구 불가: 백업 파일 암호화에 사용한 비밀번호는 회사에 전송되지 않으므로 분실 시 복구가 불가능합니다.",
        "Irrecoverable backup password: Passwords for encrypted backups are never sent to SANDA and cannot be recovered if lost."],
    ],
  },
  tunebeat: {
    slug: "tunebeat",
    domain: "utility",
    version: "v1.0.0",
    revisions: REV_NEW,
    releaseStatus: [
      "출시 준비 중(버전 1.0.0)이며 App Store 및 Google Play 출시를 준비하고 있습니다. 기본 개발 빌드는 광고·결제가 꺼져 있습니다.",
      "Preparing for release (v1.0.0) on the App Store and Google Play; ads and purchases are off by default.",
    ],
    billingModel: "one_time_ad_free",
    productId: "tunebeat_remove_ads",
    entitlement: "ad_free",
    npaOnly: true,
    bannerPlacement: [
      "스토어 버전에서 광고를 켜면 세트리스트 탭 하단(setlist-footer) 한 곳에만 비개인화 배너를 표시합니다.",
      "If ads are enabled in store builds, a single non-personalized banner appears only at the bottom of the Setlist tab (setlist-footer).",
    ],
    protectedScreens: [
      "실시간 튜너와 메트로놈 실행 화면에는 광고를 표시하지 않습니다.",
      "No ads appear on the live tuner or a running metronome.",
    ],
    purpose: [
      "이 약관은 TuneBeat에서 실시간 악기 크로매틱 튜너, 기준음 재생, 메트로놈 및 곡별 세트리스트를 오프라인으로 이용하는 조건을 정합니다.",
      "These Terms govern using TuneBeat's real-time chromatic instrument tuner, reference tone generator, metronome, and setlists offline.",
    ],
    keyTerms: [
      "‘세트리스트 기록’이란 이용자가 저장한 곡명, 아티스트·메모, BPM, 박자표, 튜닝 프리셋 및 A4 기준음 설정을 말합니다.",
      "“Setlist Records” means song titles, artist notes, BPM, time signatures, tuning presets, and A4 reference settings stored locally.",
    ],
    liveFeatures: [
      "마이크 실시간 음높이 분석 튜너(녹음·파일 저장·서버 전송 없음), 기기 합성 기준음 및 메트로놈, 곡별 세트리스트 저장 및 백업.",
      "Real-time microphone pitch tuner (never records, saves, or uploads audio), on-device synthesized reference tones and metronome, and local setlist storage.",
    ],
    plannedFeatures: [
      "App Store·Google Play 출시, 세트리스트 탭 하단 비개인화 배너 및 1회 평생 광고 제거(tunebeat_remove_ads → ad_free).",
      "App Store / Google Play release with Setlist footer non-personalized banner and one-time ad removal (tunebeat_remove_ads → ad_free).",
    ],
    userDuties: [
      "이용자는 주변 소음이 적은 환경에서 기기 마이크 특성 및 A4 기준음(기본 440Hz)을 확인해 조율해야 하며, 현악기 조율 시 과도한 장력으로 인한 줄 끊어짐과 안전에 유의해야 합니다.",
      "Tune in a quiet space checking A4 reference pitch (default 440 Hz) and watch string tension to avoid string breakage or injury.",
    ],
    prohibitedConduct: [
      "TuneBeat의 음향·튜닝 알고리즘을 무단 역설계·재배포하는 행위를 금지합니다.",
      "Reverse engineering or redistributing TuneBeat's audio synthesis or pitch-detection components is prohibited.",
    ],
    ugcRule: [
      "이용자가 입력한 세트리스트 곡명과 메모의 권리는 이용자에게 귀속됩니다.",
      "You own your setlist titles and notes.",
    ],
    storageEngine: [
      "세트리스트와 설정은 기기 내 SQLite 데이터베이스에 저장됩니다. 마이크 입력은 실시간 음높이 계산에만 쓰이고 녹음 파일로 저장되지 않으며 광고·결제 SDK로 전달되지 않습니다.",
      "Setlists and preferences stay in on-device SQLite. Microphone input is analyzed in real time only — no audio is ever recorded, saved, or shared with SDKs.",
    ],
    domainSpecialTitle: ["무녹음 실시간 튜너 및 음향·타이밍 오차 고지", "No-Recording Live Tuner & Audio/Timing Tolerance Notice"],
    domainSpecialClauses: [
      ["실시간 분석·무녹음: TuneBeat는 마이크 소리를 녹음·저장·전송하지 않으며, 마이크 권한 없이도 기준음 재생과 메트로놈을 이용할 수 있습니다.",
        "No recording: TuneBeat never records, saves, or transmits microphone audio; reference tones and metronome work even without microphone permission."],
      ["마이크·Bluetooth 지연 한계: 음높이 정밀도와 메트로놈 타이밍은 기기 마이크 성능, 주변 소음, 블루투스 오디오 지연 및 OS 오디오 버퍼의 영향을 받을 수 있습니다.",
        "Hardware & audio latency: Pitch precision and metronome timing depend on device microphones, ambient noise, Bluetooth latency, and OS audio buffers."],
    ],
  },
  milevault: {
    slug: "milevault",
    domain: "utility",
    version: "v1.0.0",
    revisions: REV_NEW,
    releaseStatus: [
      "출시 준비 중(버전 1.0.0)이며 App Store 및 Google Play 출시를 준비하고 있습니다. 기본 개발 빌드는 광고·결제가 꺼져 있습니다.",
      "Preparing for release (v1.0.0) on the App Store and Google Play; ads and purchases are off by default.",
    ],
    billingModel: "one_time_ad_free",
    productId: "milevault_remove_ads",
    entitlement: "ad_free",
    npaOnly: true,
    bannerPlacement: [
      "스토어 버전에서 광고를 켜면 리포트 화면 하단(reports-footer-banner)에만 비개인화 배너를 표시합니다.",
      "If ads are enabled in store builds, a non-personalized banner appears only at the bottom of Reports (reports-footer-banner).",
    ],
    protectedScreens: [
      "입력·정비 화면에는 광고가 없습니다.",
      "No ads appear on entry and maintenance screens.",
    ],
    purpose: [
      "이 약관은 MileVault에서 차량별 주행거리, 주유·전기차 충전량, 비용 및 정비 주기를 오프라인으로 기록하고 연비·전비와 정비 잔여 수명을 확인하는 조건을 정합니다.",
      "These Terms govern tracking vehicle odometers, fuel and EV charging, costs, efficiency gauges, and maintenance intervals offline in MileVault.",
    ],
    keyTerms: [
      "‘차량 운행 기록’이란 이용자가 수동 입력한 차량 정보, 주행거리계 값, 주유·충전량, 비용 및 정비 주기 이력을 말합니다.",
      "“Vehicle Records” means manually entered vehicles, odometer readings, fuel/EV energy amounts, costs, and service logs.",
    ],
    liveFeatures: [
      "다중 차량 주유·EV 충전·비용 기록, 가득 주유 구간 기반 연비/전비 다이얼 게이지, 소모품·정비 주기 잔여 바, 평문 CSV·JSON 내보내기.",
      "Multi-vehicle fuel/EV/cost logging, full-to-full efficiency dial gauge, service-life bars, and plain-text CSV/JSON export.",
    ],
    plannedFeatures: [
      "App Store·Google Play 출시, 리포트 화면 하단 비개인화 배너 및 1회 평생 광고 제거(milevault_remove_ads → ad_free).",
      "App Store / Google Play release with Reports footer non-personalized banner and one-time ad removal (milevault_remove_ads → ad_free).",
    ],
    userDuties: [
      "이용자는 운전 중 앱을 조작하지 말아야 하며(안전 정차 후 입력), 차량의 실제 정비·점검 주기는 제조사 매뉴얼과 공인 정비소의 안내를 우선 따라야 합니다.",
      "Never operate the app while driving; always follow your vehicle manufacturer's manual and certified mechanics for actual maintenance.",
    ],
    prohibitedConduct: [
      "주행 중 입력 등 도로교통법 위반 사용이나 MileVault 기록을 중고차 공식 정비이력·세무 증빙으로 위조하는 행위를 금지합니다.",
      "Using the app while driving or falsifying logs as official vehicle inspection or tax records is prohibited.",
    ],
    ugcRule: [
      "이용자가 입력한 차량·정비 기록과 내보낸 CSV·JSON 파일의 권리는 이용자에게 귀속됩니다.",
      "You retain all rights to your vehicle logs and exported CSV/JSON files.",
    ],
    storageEngine: [
      "모든 차량·주유·정비 기록은 기기 내 SQLite 데이터베이스에만 저장됩니다(위치 권한 미사용). 앱 저장공간 삭제 시 로컬 기록이 지워지므로 사전에 CSV·JSON으로 백업하세요.",
      "All vehicle records stay in on-device SQLite (no location permission). Back up via CSV/JSON before clearing app storage.",
    ],
    domainSpecialTitle: ["운전 중 조작 금지·연비 및 정비 주기 참고 고지", "No Use While Driving & Maintenance Reference Notice"],
    domainSpecialClauses: [
      ["운전 안전 및 정비 기준: 주행 중에는 절대 앱을 조작하지 마세요. 연비·전비 및 정비 주기 표시는 입력값 기반 참고치이며, 차량 안전 점검·보증 조건은 제조사 매뉴얼 및 정비 전문가의 판단이 우선합니다.",
        "Driving safety & manufacturer manual: Never use MileVault while driving. Efficiency and service bars are estimates from manual inputs; always follow the vehicle manual and certified technicians."],
    ],
  },
  streakgrid: {
    slug: "streakgrid",
    domain: "utility",
    version: "v1.0.0",
    revisions: REV_NEW,
    releaseStatus: [
      "출시 준비 중(버전 1.0.0)이며 App Store 및 Google Play 출시를 준비하고 있습니다. 기본 개발 빌드는 광고·결제가 꺼져 있습니다.",
      "Preparing for release (v1.0.0) on the App Store and Google Play; ads and purchases are off by default.",
    ],
    billingModel: "one_time_ad_free",
    productId: "streakgrid_remove_ads",
    entitlement: "ad_free",
    npaOnly: true,
    bannerPlacement: [
      "스토어 버전에서 광고를 켜면 통계 화면 하단(insights-footer-banner)에만 비개인화 배너를 표시합니다.",
      "If ads are enabled in store builds, a non-personalized banner appears only at the bottom of Insights (insights-footer-banner).",
    ],
    protectedScreens: [
      "다짐·유혹 요인·재시작 기록 화면에는 광고가 없습니다.",
      "No ads appear on pledge, trigger, or restart screens.",
    ],
    purpose: [
      "이 약관은 StreakGrid에서 습관 달성 그리드와 금단·재시작 카운터, 다짐, 유혹 요인 및 절약액 추정을 오프라인으로 기록하는 조건을 정합니다.",
      "These Terms govern tracking habit grids, quit/restart counters, pledges, triggers, and savings estimates offline in StreakGrid.",
    ],
    keyTerms: [
      "‘습관·금단 기록’이란 이용자가 입력한 습관 목표, 요일별 달성 체크, 금단 시작 시각, 재시작 사유, 다짐, 유혹 요인 및 일일 비용·시간 설정을 말합니다.",
      "“Habit & Quit Records” means habit targets, check-ins, quit start times, restart reasons, pledges, triggers, and daily cost/time inputs.",
    ],
    liveFeatures: [
      "습관 달성 그리드 및 주간 목표 관리, 금단 카운터 및 재시작 이력 보존, 다짐·유혹 요인 기록, 절약액·시간 계산, 평문 CSV·JSON 내보내기.",
      "Habit grids and weekly targets, quit counters with preserved restart history, pledges/triggers, savings calculations, and plain-text CSV/JSON export.",
    ],
    plannedFeatures: [
      "App Store·Google Play 출시, 통계 화면 하단 비개인화 배너 및 1회 평생 광고 제거(streakgrid_remove_ads → ad_free).",
      "App Store / Google Play release with Insights footer non-personalized banner and one-time ad removal (streakgrid_remove_ads → ad_free).",
    ],
    userDuties: [
      "이용자는 사적인 다짐과 재시작 사유가 평문으로 포함된 CSV·JSON 백업의 보관 장소를 직접 관리해야 하며, 전문적인 의학적·심리적 지원이 필요한 경우 전문가와 상담해야 합니다.",
      "Keep plain-text CSV/JSON exports private and seek professional support if you need medical or clinical help for habit recovery.",
    ],
    prohibitedConduct: [
      "StreakGrid를 의학적 중독 치료 도구로 오용하거나 타인의 사적인 습관 기록을 무단 공개하는 행위를 금지합니다.",
      "Misrepresenting StreakGrid as clinical addiction treatment or disclosing another person's private habit records is prohibited.",
    ],
    ugcRule: [
      "이용자가 입력한 다짐, 습관 기록 및 내보낸 파일의 권리는 이용자에게 귀속됩니다.",
      "You own all pledges, habit entries, and exported files.",
    ],
    storageEngine: [
      "모든 습관·금단 기록은 기기 내 SQLite 데이터베이스에만 보관됩니다(공개 커뮤니티 없음). 금단 카운터를 재시작해도 이전 이력이 남으며, 전체 삭제는 앱 저장공간을 지워 진행합니다.",
      "All records stay in on-device SQLite with no public community. Restarting preserves prior runs; clear app storage to erase all history.",
    ],
    domainSpecialTitle: ["개인 습관 기록 도구 고지 (비의료·평문 백업 주의)", "Personal Habit Log Notice (Non-Medical & Plain-Text Backups)"],
    domainSpecialClauses: [
      ["비의료 자기관리 도구: StreakGrid는 개인 습관·목표 기록용이며 의학적·심리적 진단이나 치료를 제공하지 않습니다. 절약액·시간은 입력값 기준 참고 추정치입니다.",
        "Personal self-tracking only: StreakGrid provides no medical or psychological treatment; savings and time figures are reference estimates from your inputs."],
    ],
  },
  unitcraft: {
    slug: "unitcraft",
    domain: "utility",
    version: "v1.0.0",
    revisions: REV_NEW,
    releaseStatus: [
      "출시 준비 중(버전 1.0.0)이며 App Store 및 Google Play 출시를 준비하고 있습니다. 기본 개발 빌드는 광고·결제가 꺼져 있습니다.",
      "Preparing for release (v1.0.0) on the App Store and Google Play; ads and purchases are off by default.",
    ],
    billingModel: "one_time_ad_free",
    productId: "unitcraft_remove_ads",
    entitlement: "ad_free",
    npaOnly: true,
    bannerPlacement: [
      "스토어 버전에서 광고를 켜면 프리셋 화면 하단(presets-footer-banner)에만 비개인화 배너를 표시합니다.",
      "If ads are enabled in store builds, a non-personalized banner appears only at the bottom of Presets (presets-footer-banner).",
    ],
    protectedScreens: [
      "키패드 화면에는 광고가 없습니다.",
      "No ads appear on the keypad.",
    ],
    purpose: [
      "이 약관은 UnitCraft에서 여행 환율, 팁·세금, 길이·무게·온도 단위 및 의류·신발 사이즈를 오프라인으로 변환·계산하는 조건을 정합니다.",
      "These Terms govern converting travel currencies, tips, taxes, measurement units, and clothing/shoe sizes offline in UnitCraft.",
    ],
    keyTerms: [
      "‘환산 설정’이란 이용자가 저장한 사용자 지정 환율, 즐겨찾기 단위, 소수점 표시 설정을 말합니다.",
      "“Conversion Settings” means custom exchange rates, favorite units, and decimal display preferences stored locally.",
    ],
    liveFeatures: [
      "저장 참고 환율 및 사용자 환율 기반 오프라인 통화 변환, 팁·세금 계산, 각종 단위·사이즈 환산, 즐겨찾기 프리셋.",
      "Offline currency conversion using stored or custom rates, tip/tax calculator, unit and size conversions, and favorite presets.",
    ],
    plannedFeatures: [
      "App Store·Google Play 출시, 프리셋 화면 하단 비개인화 배너 및 1회 평생 광고 제거(unitcraft_remove_ads → ad_free).",
      "App Store / Google Play release with Presets footer non-personalized banner and one-time ad removal (unitcraft_remove_ads → ad_free).",
    ],
    userDuties: [
      "이용자는 실제 해외 결제 환율·수수료는 은행·카드사에서, 의류·신발 사이즈는 각 브랜드의 실측표에서 직접 확인해야 합니다.",
      "Verify actual transaction exchange rates and fees with your bank/card issuer, and confirm clothing/shoe sizing against each brand's size chart.",
    ],
    prohibitedConduct: [
      "UnitCraft의 오프라인 참고 환율이나 단위 환산 결과를 공학·의료·상거래의 정밀 계측 증빙으로 무단 사용하는 행위를 금지합니다.",
      "Relying on offline reference rates or conversions for safety-critical engineering, medical dosing, or binding commercial settlements is prohibited.",
    ],
    ugcRule: [
      "이용자가 입력한 사용자 환율과 즐겨찾기 설정의 권리는 이용자에게 귀속됩니다.",
      "You own your custom rates and favorite presets.",
    ],
    storageEngine: [
      "사용자 환율·즐겨찾기·표시 설정은 기기 내 SQLite 데이터베이스에만 저장됩니다. 설정에서 사용자 환율을 초기화하거나 앱 저장공간을 지워 삭제할 수 있습니다.",
      "Custom rates, favorites, and preferences stay in on-device SQLite and can be reset in Settings or by clearing app storage.",
    ],
    domainSpecialTitle: ["참고 환율·단위 및 사이즈 환산 오차 고지", "Reference Exchange Rate & Conversion Tolerance Notice"],
    domainSpecialClauses: [
      ["실시간 시세 아님·환산 오차: 오프라인 환율은 저장 참고값 또는 사용자 입력값이며 실시간 외환 시세나 카드사 청구 환율이 아닙니다. 의류·신발 사이즈 및 반올림 오차는 구매·결제 전 현장에서 직접 확인하세요.",
        "Not live FX quotes: Offline rates are reference or user-entered values, not live market or card-issuer rates. Verify brand sizes and rounding before purchase."],
    ],
  },
  levelkit: {
    slug: "levelkit",
    domain: "utility",
    version: "v1.0.0",
    revisions: REV_NEW,
    releaseStatus: [
      "출시 준비 중(버전 1.0.0)이며 App Store 및 Google Play 출시를 준비하고 있습니다. 기본 개발 빌드는 광고·결제가 꺼져 있습니다.",
      "Preparing for release (v1.0.0) on the App Store and Google Play; ads and purchases are off by default.",
    ],
    billingModel: "one_time_ad_free",
    productId: "levelkit_remove_ads",
    entitlement: "ad_free",
    npaOnly: true,
    bannerPlacement: [
      "스토어 버전에서 광고를 켜면 공구 목록 하단(tools-index-footer-banner)에만 비개인화 배너를 표시합니다.",
      "If ads are enabled in store builds, a non-personalized banner appears only at the bottom of Tools (tools-index-footer-banner).",
    ],
    protectedScreens: [
      "계측 화면에는 광고가 없습니다.",
      "No ads appear on measurement screens.",
    ],
    purpose: [
      "이 약관은 LevelKit에서 기기 센서를 이용해 2축 수평계, 각도기, 나침반 및 화면 눈금자를 오프라인으로 사용하는 조건을 정합니다.",
      "These Terms govern using LevelKit's on-device two-axis bubble level, angle gauge, compass, and calibrated screen ruler offline.",
    ],
    keyTerms: [
      "‘센서 계측 및 보정값’이란 기기의 동작·자기장 센서 입력으로 실시간 계산한 기울기·방위와 이용자가 저장한 영점·눈금자 보정 설정 및 메모를 말합니다.",
      "“Sensor Readings & Calibration” means real-time tilt/heading computed from device motion/magnetometer sensors and user-saved zero/ruler calibrations and notes.",
    ],
    liveFeatures: [
      "2축 수평계(0.0° 잠금 표시), 각도기, 자기장 나침반, 화면 보정 눈금자, 측정값 메모 저장 및 공유.",
      "Two-axis bubble level (with 0.0° lock state), angle gauge, magnetic compass, screen-calibrated ruler, and saved measurement notes.",
    ],
    plannedFeatures: [
      "App Store·Google Play 출시, 공구 목록 하단 비개인화 배너 및 1회 평생 광고 제거(levelkit_remove_ads → ad_free).",
      "App Store / Google Play release with Tools footer non-personalized banner and one-time ad removal (levelkit_remove_ads → ad_free).",
    ],
    userDuties: [
      "이용자는 사용 전 평평한 기준면에서 영점을 보정하고, 나침반은 자석·금속·전자기기에서 떨어져 사용하며, 눈금자는 실제 자로 화면 크기를 보정한 뒤 참고용으로만 사용해야 합니다.",
      "Calibrate zero on a flat reference surface, keep the compass away from magnets/metal, calibrate the ruler against a physical ruler, and use results for reference only.",
    ],
    prohibitedConduct: [
      "LevelKit을 건축 구조 안전 검사, 항해·항공·등산 인명 안전 내비게이션 또는 정밀 산업 계측기 대용으로 사용하는 행위를 금지합니다.",
      "Relying on LevelKit for structural engineering safety, aviation/marine/backcountry safety navigation, or certified precision metrology is prohibited.",
    ],
    ugcRule: [
      "이용자가 저장한 측정값과 메모의 권리는 이용자에게 귀속됩니다.",
      "You own all saved measurements and notes.",
    ],
    storageEngine: [
      "센서 입력은 실시간으로 기기 안에서만 처리되며 저장한 측정값·메모·보정값만 로컬 저장소에 보관됩니다. 앱 저장공간을 지우면 모든 측정값과 보정 설정이 삭제됩니다.",
      "Sensor inputs are processed in real time on-device; only saved measurements, notes, and calibrations persist locally and are cleared when erasing app storage.",
    ],
    domainSpecialTitle: ["센서 정밀도 오차 및 안전·항법 미보장 고지", "Sensor Accuracy Tolerance & Non-Safety-Critical Notice"],
    domainSpecialClauses: [
      ["기기 센서·자성 간섭 오차: 수평계·각도기·나침반·눈금자의 정확도는 기기 하드웨어 센서 품질, 카메라 범프·케이스, 보정 상태, 주변 자기장 간섭 및 화면 DPI에 크게 좌우됩니다.",
        "Hardware & magnetic interference limits: Accuracy depends heavily on device sensors, camera bumps/cases, calibration, magnetic interference, and screen DPI."],
      ["전문 계측·안전 용도 불가: 구조 시공, 정밀 가공, 항법 등 오차가 안전·재산 피해로 이어지는 작업에는 반드시 공인된 전용 물리 계측기를 사용하세요.",
        "Not for safety-critical work: Always use certified physical instruments for construction, machining, navigation, or any task where measurement error risks injury or damage."],
    ],
  },
  freshshelf: {
    slug: "freshshelf",
    domain: "utility",
    version: "v1.0.0",
    revisions: REV_NEW,
    releaseStatus: [
      "출시 준비 중(버전 1.0.0)이며 App Store 및 Google Play 출시를 준비하고 있습니다. 기본 개발 빌드는 광고·결제가 꺼져 있습니다.",
      "Preparing for release (v1.0.0) on the App Store and Google Play; ads and purchases are off by default.",
    ],
    billingModel: "one_time_ad_free",
    productId: "freshshelf_remove_ads",
    entitlement: "ad_free",
    npaOnly: true,
    bannerPlacement: [
      "스토어 버전에서 광고를 켜면 ‘절약’ 탭의 통계 하단(stats-footer-banner)에만 비개인화 배너를 표시합니다.",
      "If ads are enabled in store builds, a non-personalized banner appears only at the bottom of the statistics on the Savings tab (stats-footer-banner).",
    ],
    purpose: [
      "이 약관은 FreshShelf에서 냉장·냉동·실온 식재료 재고와 소비기한, 장보기 목록 및 소비·폐기 절약 통계를 오프라인으로 관리하는 조건을 정합니다.",
      "These Terms govern tracking fridge/freezer/pantry inventory, use-by dates, grocery lists, and food-waste savings statistics offline in FreshShelf.",
    ],
    keyTerms: [
      "‘식재료 재고 기록’이란 이용자가 입력한 보관 구역, 품목, 수량, 소비기한, 가격, 소비·폐기 이력 및 장보기 목록을 말합니다.",
      "“Pantry Records” means storage areas, items, quantities, use-by dates, prices, consumption/waste history, and grocery lists.",
    ],
    liveFeatures: [
      "보관 구역별 재고·소비기한 정렬, 소비·폐기 절약 금액 통계, 장보기 목록, 기한 알림, 백업 내보내기.",
      "Per-zone inventory and expiry sorting, savings/waste totals, shopping lists, local expiry reminders, and backup export.",
    ],
    plannedFeatures: [
      "App Store·Google Play 출시, 절약 탭 통계 하단 비개인화 배너 및 1회 평생 광고 제거(freshshelf_remove_ads → ad_free).",
      "App Store / Google Play release with Savings-tab statistics non-personalized banner and one-time ad removal (freshshelf_remove_ads → ad_free).",
    ],
    userDuties: [
      "이용자는 앱의 기본 보관일수 제안 대신 실제 식품 포장에 표시된 소비기한·유통기한을 직접 입력하고, 섭취 전 식품의 냄새·색·보관 상태를 스스로 확인해야 합니다.",
      "Replace preset shelf-life defaults with actual packaging dates and always inspect food condition, smell, and storage temperature before consuming.",
    ],
    prohibitedConduct: [
      "FreshShelf의 기본 보관일수 추정치를 식품 안전 보증 기준으로 오용하는 행위를 금지합니다.",
      "Relying on preset storage estimates as food-safety guarantees is prohibited.",
    ],
    ugcRule: [
      "이용자가 입력한 재고·가격·장보기 목록의 권리는 이용자에게 귀속됩니다.",
      "You own your inventory, price, and shopping-list entries.",
    ],
    storageEngine: [
      "모든 재고·이력·장보기 목록은 기기 내 SQLite 데이터베이스에만 저장됩니다. 앱 저장공간을 지우면 모든 로컬 기록이 삭제됩니다.",
      "All inventory, history, and lists stay in on-device SQLite and are erased when you clear app storage.",
    ],
    domainSpecialTitle: ["식품 안전·소비기한 직접 확인 고지", "Food Safety & Packaging-Date Verification Notice"],
    domainSpecialClauses: [
      ["식품 안전 비보장: FreshShelf의 남은 일수 계산과 보관일수 기본값은 참고용이며 식품의 변질·식중독 안전을 보증하지 않습니다. 항상 제품 포장의 소비기한과 실제 보관 상태를 우선 확인하세요.",
        "No food-safety guarantee: Preset durations and day counters are reminders only and never guarantee that food is safe to eat. Always check package dates and food condition before eating."],
    ],
  },
  taskforge: {
    slug: "taskforge",
    domain: "utility",
    version: "v1.0.0",
    revisions: REV_NEW,
    releaseStatus: [
      "출시 준비 중(버전 1.0.0)이며 App Store 및 Google Play 출시를 준비하고 있습니다. 기본 개발 빌드는 광고·결제가 꺼져 있습니다.",
      "Preparing for release (v1.0.0) on the App Store and Google Play; ads and purchases are off by default.",
    ],
    billingModel: "one_time_ad_free",
    productId: "taskforge_remove_ads",
    entitlement: "ad_free",
    npaOnly: true,
    bannerPlacement: [
      "스토어 버전에서 광고를 켜면 마일스톤 화면 하단(archive-footer-banner)에만 비개인화 배너를 표시합니다.",
      "If ads are enabled in store builds, a non-personalized banner appears only at the bottom of Milestones (archive-footer-banner).",
    ],
    purpose: [
      "이 약관은 TaskForge에서 이슈·하위 작업·칸반 보드·작업 의존성 및 마일스톤을 외부 계정 연결 없이 오프라인으로 관리하는 조건을 정합니다.",
      "These Terms govern managing issues, subtasks, Kanban boards, task dependencies, and milestones offline without external accounts in TaskForge.",
    ],
    keyTerms: [
      "‘작업 기록’이란 이용자가 기기에 저장하는 이슈 제목·설명, 하위 작업, 우선순위, 라벨, 기한, 선행 의존성, 마일스톤 및 활동 이력을 말합니다.",
      "“Project Records” means issue titles/descriptions, subtasks, priorities, labels, due dates, dependencies, milestones, and activity logs.",
    ],
    liveFeatures: [
      "오프라인 이슈·하위작업·칸반 보드, 순환 방지 작업 의존성 관리, 마일스톤·활동 이력, Markdown·JSON 내보내기.",
      "Offline issues, subtasks, Kanban views, cycle-checked dependencies, milestones, activity logs, and Markdown/JSON export.",
    ],
    plannedFeatures: [
      "App Store·Google Play 출시, 마일스톤 화면 하단 비개인화 배너 및 1회 평생 광고 제거(taskforge_remove_ads → ad_free).",
      "App Store / Google Play release with Milestones footer non-personalized banner and one-time ad removal (taskforge_remove_ads → ad_free).",
    ],
    userDuties: [
      "이용자는 업무 비밀이나 고객 정보가 포함된 Markdown·JSON 내보내기 파일의 공유 범위를 직접 관리하고 중요한 프로젝트 데이터는 주기적으로 백업해야 합니다.",
      "Control where Markdown/JSON exports containing work details are shared, and back up important project data regularly.",
    ],
    prohibitedConduct: [
      "소속 조직의 보안 정책을 위반해 기밀 업무 정보를 외부 미승인 저장소로 내보내는 행위를 금지합니다.",
      "Exporting confidential organizational work data to unauthorized destinations in violation of your employer's security policies is prohibited.",
    ],
    ugcRule: [
      "이용자가 작성한 모든 이슈, 설명, 마일스톤 및 내보낸 파일의 권리는 이용자에게 귀속됩니다.",
      "You retain all rights to your issues, descriptions, milestones, and exported files.",
    ],
    storageEngine: [
      "이슈·의존성·마일스톤은 기기 내 SQLite 데이터베이스에만 저장되며 GitHub·Linear 등 외부 계정에 연결하지 않습니다. 앱 저장공간 삭제 전 필요한 데이터를 Markdown·JSON으로 백업하세요.",
      "Issues, dependencies, and milestones stay in on-device SQLite with no GitHub/Linear sync. Export Markdown/JSON backups before clearing app storage.",
    ],
    domainSpecialTitle: ["로컬 업무 관리 및 외부 동기화 없음 고지", "Local-Only Project Data & No External Sync Notice"],
    domainSpecialClauses: [
      ["외부 동기화 없음·백업 책임: TaskForge는 클라우드 팀 동기화를 제공하지 않는 로컬 전용 도구이므로 기기 분실·앱 삭제 시 회사가 작업 내역을 복구할 수 없습니다.",
        "No cloud sync: TaskForge is local-only and never syncs to remote servers; SANDA cannot recover lost project data after device loss or app removal."],
    ],
  },
  recallgrid: {
    slug: "recallgrid",
    domain: "utility",
    version: "v1.0.0",
    revisions: REV_NEW,
    releaseStatus: [
      "출시 준비 중(버전 1.0.0)이며 App Store 및 Google Play 출시를 준비하고 있습니다. 기본 개발 빌드는 광고·결제가 꺼져 있습니다.",
      "Preparing for release (v1.0.0) on the App Store and Google Play; ads and purchases are off by default.",
    ],
    billingModel: "one_time_ad_free",
    productId: "recallgrid_remove_ads",
    entitlement: "ad_free",
    npaOnly: true,
    bannerPlacement: [
      "스토어 버전에서 광고를 켜면 덱 목록 하단(decks-footer-banner)에만 비개인화 배너를 표시합니다.",
      "If ads are enabled in store builds, a non-personalized banner appears only at the bottom of the Decks list (decks-footer-banner).",
    ],
    protectedScreens: [
      "집중 복습 화면에는 광고가 없습니다.",
      "No ads appear on the focused review screen.",
    ],
    purpose: [
      "이 약관은 RecallGrid에서 플래시카드 덱·빈칸(Cloze) 카드를 만들고 간격 반복 복습 일정과 시험일 카운트다운을 오프라인으로 관리하는 조건을 정합니다.",
      "These Terms govern creating flashcard and cloze decks, scheduling spaced-repetition reviews, and tracking exam dates offline in RecallGrid.",
    ],
    keyTerms: [
      "‘학습 카드 기록’이란 이용자가 작성하거나 TSV·CSV에서 가져온 카드 앞뒷면·빈칸 텍스트, 덱, 복습 평가, 다음 복습일 및 시험일 정보를 말합니다.",
      "“Study Deck Records” means authored or TSV/CSV-imported cards, cloze text, decks, review ratings, due dates, and exam dates.",
    ],
    liveFeatures: [
      "플래시카드·빈칸 카드 작성, 오프라인 간격 반복 스케줄링, 시험일 플래너, TSV·CSV 가져오기 및 내보내기.",
      "Flashcard and cloze authoring, offline spaced repetition, exam date planning, and TSV/CSV import/export.",
    ],
    plannedFeatures: [
      "App Store·Google Play 출시, 덱 목록 하단 비개인화 배너 및 1회 평생 광고 제거(recallgrid_remove_ads → ad_free).",
      "App Store / Google Play release with Decks footer non-personalized banner and one-time ad removal (recallgrid_remove_ads → ad_free).",
    ],
    userDuties: [
      "이용자는 저작권이 있는 교재·시험 문제를 무단 복제·배포하지 않도록 주의하고, 중요한 학습 덱은 TSV·CSV로 주기적으로 백업해야 합니다.",
      "Ensure imported or shared study materials respect third-party copyrights, and back up important decks regularly.",
    ],
    prohibitedConduct: [
      "저작권 침해 문제집·기출자료를 불법 유포하거나 타인의 학습 자료를 무단 수집하는 행위를 금지합니다.",
      "Distributing copyright-infringing exam banks or study materials without authorization is prohibited.",
    ],
    ugcRule: [
      "이용자가 작성한 카드와 덱의 권리 및 가져온 TSV·CSV 파일의 저작권 책임은 이용자에게 있습니다.",
      "You retain all rights to your authored cards and responsibility for the copyright legality of imported TSV/CSV decks.",
    ],
    storageEngine: [
      "덱·카드·복습 이력은 기기 내 SQLite 데이터베이스에만 보관됩니다. 앱 저장공간 삭제 시 로컬 덱이 모두 지워지며 가져온 원본 TSV·CSV 파일은 원래 위치에 남습니다.",
      "Decks, cards, and review history stay in on-device SQLite. Clearing app storage erases local decks while leaving original source TSV/CSV files untouched.",
    ],
    domainSpecialTitle: ["학습 효과 비보장 및 학습 자료 저작권 고지", "Study Results & Material Copyright Notice"],
    domainSpecialClauses: [
      ["학습 성과 비보장: 간격 반복 일정은 일반 학습 보조 알고리즘이며 특정 시험 합격이나 성적 향상을 보장하지 않습니다.",
        "No exam guarantee: Spaced-repetition scheduling is a study aid and does not guarantee specific exam scores or outcomes."],
    ],
  },
  leafkeep: {
    slug: "leafkeep",
    domain: "utility",
    version: "v1.0.0",
    revisions: REV_NEW,
    releaseStatus: [
      "출시 준비 중(버전 1.0.0)이며 App Store 및 Google Play 출시를 준비하고 있습니다. 기본 개발 빌드는 광고·결제가 꺼져 있습니다.",
      "Preparing for release (v1.0.0) on the App Store and Google Play; ads and purchases are off by default.",
    ],
    billingModel: "one_time_ad_free",
    productId: "leafkeep_remove_ads",
    entitlement: "ad_free",
    npaOnly: true,
    bannerPlacement: [
      "스토어 버전에서 광고를 켜면 일지 화면 하단(journal-footer-banner)에만 비개인화 배너를 표시합니다.",
      "If ads are enabled in store builds, a non-personalized banner appears only at the bottom of Journal (journal-footer-banner).",
    ],
    purpose: [
      "이 약관은 LeafKeep에서 실내·반려 식물의 공간·채광·화분 재질·계절에 따른 물주기 일정과 가드닝 성장 일지를 오프라인으로 관리하는 조건을 정합니다.",
      "These Terms govern tracking houseplants, room light, pot materials, seasonal watering schedules, and garden journals offline in LeafKeep.",
    ],
    keyTerms: [
      "‘식물 관리 기록’이란 이용자가 등록한 식물명·품종, 공간·채광, 화분 재질, 물주기 일정 및 성장 일지를 말합니다.",
      "“Plant Care Records” means plant names/varieties, rooms, light, pot materials, watering schedules, and growth logs.",
    ],
    liveFeatures: [
      "식물별 공간·채광·화분 재질·계절 반영 물주기 일정 계산, 성장 일지, 기기 로컬 관리 알림, 백업 내보내기.",
      "Season/pot-adjusted watering schedules, growth journals, local care reminders, and manual backup export.",
    ],
    plannedFeatures: [
      "App Store·Google Play 출시, 일지 화면 하단 비개인화 배너 및 1회 평생 광고 제거(leafkeep_remove_ads → ad_free).",
      "App Store / Google Play release with Journal footer non-personalized banner and one-time ad removal (leafkeep_remove_ads → ad_free).",
    ],
    userDuties: [
      "이용자는 실제 흙의 건조 상태·실내 온습도·환기 조건을 직접 확인한 뒤 물을 주어야 하며, 반려동물·영유아에게 독성이 있는 식물은 별도 전문 자료로 확인해야 합니다.",
      "Check actual soil moisture and indoor humidity before watering, and verify plant toxicity to pets or children from authoritative sources.",
    ],
    prohibitedConduct: [
      "LeafKeep의 물주기 추정 일정을 원예 전문 진단이나 식물 독성 안전 보증으로 오용하는 행위를 금지합니다.",
      "Relying on watering estimates as professional horticultural diagnosis or plant-toxicity guarantees is prohibited.",
    ],
    ugcRule: [
      "이용자가 작성한 식물 일지와 메모의 권리는 이용자에게 귀속됩니다.",
      "You own all plant profiles and growth journal notes.",
    ],
    storageEngine: [
      "식물 설정·물주기 일정·성장 이력은 기기 내 SQLite 데이터베이스에만 저장됩니다. 앱 저장공간 삭제 시 로컬 기록이 지워집니다.",
      "Plant records and schedules stay in on-device SQLite and are erased when clearing app storage.",
    ],
    domainSpecialTitle: ["물주기 일정 추정 및 알림 한계 고지", "Watering Estimate & Reminder Limits Notice"],
    domainSpecialClauses: [
      ["환경 차이 및 알림 한계: 계절·화분 재질 기반 물주기 일정은 일반 참고값이며 실제 환경(온도·습도·배수·통풍)에 따라 달라집니다. 알림은 OS 절전 설정에 따라 지연될 수 있으며, 회사는 식물의 고사나 생육 결과에 책임을 지지 않습니다.",
        "Environmental variance: Calculated watering intervals are general estimates and cannot account for every microclimate; SANDA is not responsible for plant health outcomes, and local reminders depend on OS settings."],
    ],
  },
  pagepace: {
    slug: "pagepace",
    domain: "utility",
    version: "v1.0.0",
    revisions: REV_NEW,
    releaseStatus: [
      "출시 준비 중(버전 1.0.0)이며 App Store 및 Google Play 출시를 준비하고 있습니다. 기본 개발 빌드는 광고·결제가 꺼져 있습니다.",
      "Preparing for release (v1.0.0) on the App Store and Google Play; ads and purchases are off by default.",
    ],
    billingModel: "one_time_ad_free",
    productId: "pagepace_remove_ads",
    entitlement: "ad_free",
    npaOnly: true,
    bannerPlacement: [
      "스토어 버전에서 광고를 켜면 통계 화면 하단(stats-footer-banner)에만 비개인화 배너를 표시합니다.",
      "If ads are enabled in store builds, a non-personalized banner appears only at the bottom of Stats (stats-footer-banner).",
    ],
    protectedScreens: [
      "집중 타이머 화면에는 광고가 없습니다.",
      "No ads appear on the focus timer screen.",
    ],
    purpose: [
      "이 약관은 PagePace에서 서재 도서, 독서 타이머, 쪽당 읽기 속도 기반 완독 예상 시간 및 페이지별 문장·메모를 오프라인으로 관리하는 조건을 정합니다.",
      "These Terms govern managing reading libraries, focus timers, reading-speed finish estimates, and page quotes/notes offline in PagePace.",
    ],
    keyTerms: [
      "‘독서 기록’이란 이용자가 입력한 책 제목, ISBN, 읽은 쪽수, 평점, 독서 시간·목표, 문장 발췌, 태그 및 메모를 말합니다.",
      "“Reading Records” means book titles, ISBNs, page counts, ratings, reading sessions/goals, quotes, tags, and notes.",
    ],
    liveFeatures: [
      "오프라인 독서 집중 타이머, 읽기 속도·완독 예상 시간 계산, 서재·평점·목표 관리, 문장 노트 기록 및 백업 내보내기.",
      "Offline reading focus timer, finish-time estimates, library/rating/goal tracking, quote notes, and backup export.",
    ],
    plannedFeatures: [
      "App Store·Google Play 출시, 통계 화면 하단 비개인화 배너 및 1회 평생 광고 제거(pagepace_remove_ads → ad_free).",
      "App Store / Google Play release with Stats footer non-personalized banner and one-time ad removal (pagepace_remove_ads → ad_free).",
    ],
    userDuties: [
      "이용자는 책에서 발췌한 문장을 외부로 공유할 때 저작권법상 허용되는 정당한 인용 범위와 출처 표시를 준수해야 합니다.",
      "Respect copyright fair-quotation limits and cite sources whenever sharing book excerpts externally.",
    ],
    prohibitedConduct: [
      "도서 본문 전체를 무단 전재·유포하는 목적으로 문장 노트 기능을 악용하는 행위를 금지합니다.",
      "Using quote notes to reproduce or distribute full copyrighted books without permission is prohibited.",
    ],
    ugcRule: [
      "이용자가 작성한 독서 메모와 서재 기록의 권리는 이용자에게 있으며, 발췌 문장의 원저작권은 원저작자에게 있습니다.",
      "You own your personal reading notes; original authors retain copyright in any quoted passages.",
    ],
    storageEngine: [
      "서재·독서 이력·문장 노트는 기기 내 SQLite 데이터베이스에만 보관됩니다. 복사·내보낸 사본은 저장 위치에서 별도로 관리하세요.",
      "Library, sessions, and quote cards stay in on-device SQLite; manage copied or exported files separately.",
    ],
    domainSpecialTitle: ["완독 시간 추정 및 도서 인용 저작권 고지", "Finish-Time Estimate & Quote Copyright Notice"],
    domainSpecialClauses: [
      ["추정치 참고: 완독 예상 시간은 기록된 읽기 속도에 따른 참고 계산이며 실제 독서 시간과 다를 수 있습니다. 발췌 문장 공유 시 원저작권자의 권리를 침해하지 않도록 주의하세요.",
        "Reference estimates: Finish-time estimates depend on logged reading speeds and vary with book difficulty; ensure any shared excerpts respect author copyrights."],
    ],
  },
  brewratio: {
    slug: "brewratio",
    domain: "utility",
    version: "v1.0.0",
    revisions: REV_NEW,
    releaseStatus: [
      "출시 준비 중(버전 1.0.0)이며 App Store 및 Google Play 출시를 준비하고 있습니다. 기본 개발 빌드는 광고·결제가 꺼져 있습니다.",
      "Preparing for release (v1.0.0) on the App Store and Google Play; ads and purchases are off by default.",
    ],
    billingModel: "one_time_ad_free",
    productId: "brewratio_remove_ads",
    entitlement: "ad_free",
    npaOnly: true,
    bannerPlacement: [
      "스토어 버전에서 광고를 켜면 원두 화면 하단(beans-footer-banner)에만 비개인화 배너를 표시합니다.",
      "If ads are enabled in store builds, a non-personalized banner appears only at the bottom of Beans (beans-footer-banner).",
    ],
    protectedScreens: [
      "추출 타이머 화면에는 광고가 없습니다.",
      "No ads appear on the brew timer.",
    ],
    purpose: [
      "이 약관은 BrewRatio에서 핸드드립·브루잉 커피 추출 비율, 단계별 물 붓기 타이머, 원두 재고 및 테이스팅 노트를 오프라인으로 관리하는 조건을 정합니다.",
      "These Terms govern calculating coffee brew ratios, running step-by-step pour timers, and tracking bean inventories and tasting notes offline in BrewRatio.",
    ],
    keyTerms: [
      "‘브루잉 기록’이란 이용자가 저장한 레시피·비율, 원두 로스터·원산지·가공법·로스팅일·잔량, 분쇄도·물 온도·추출 시간 및 맛 평가를 말합니다.",
      "“Brewing Records” means recipes, ratios, bean origin/roaster/roast date/stock, grind size, water temperature, brew time, and tasting scores.",
    ],
    liveFeatures: [
      "원두·물 비율 및 단계별 목표 중량 계산, 추출 타이머, 원두 보관함·잔량 추적, 테이스팅 노트, CSV·JSON 내보내기.",
      "Dose/water ratio and step-target calculator, brew timer, bean inventory tracker, tasting logs, and CSV/JSON export.",
    ],
    plannedFeatures: [
      "App Store·Google Play 출시, 원두 화면 하단 비개인화 배너 및 1회 평생 광고 제거(brewratio_remove_ads → ad_free).",
      "App Store / Google Play release with Beans footer non-personalized banner and one-time ad removal (brewratio_remove_ads → ad_free).",
    ],
    userDuties: [
      "이용자는 뜨거운 물·추출 기구 사용 시 화상 안전에 유의하고 추출 시작 전 저울 영점을 직접 확인해야 합니다.",
      "Exercise care with hot water and brewing equipment to prevent burns, and tare your scale before pouring.",
    ],
    prohibitedConduct: [
      "타인의 유료 상업 레시피를 무단 복제·재판매하는 용도로 내보내기 파일을 악용하는 행위를 금지합니다.",
      "Unauthorized commercial resale of third-party proprietary recipes via exports is prohibited.",
    ],
    ugcRule: [
      "이용자가 작성한 커피 레시피, 원두 노트, 맛 평가의 권리는 이용자에게 귀속됩니다.",
      "You own all coffee recipes, bean notes, and tasting logs you enter.",
    ],
    storageEngine: [
      "레시피·원두·추출 기록은 기기 내 SQLite 데이터베이스에만 보관됩니다. 앱 저장공간 삭제 전 필요한 기록을 CSV·JSON으로 백업하세요.",
      "Recipes, beans, and brew logs stay in on-device SQLite; export CSV/JSON backups before clearing app storage.",
    ],
    domainSpecialTitle: ["추출 계산 참고 및 뜨거운 물 안전 고지", "Brew Ratio Reference & Hot-Water Safety Notice"],
    domainSpecialClauses: [
      ["추출 비율 참고 및 화상 주의: 비율·목표 중량 계산은 입력값 기반 참고치이며, 실제 추출 시 뜨거운 물과 기구 취급에 따른 안전 책임은 이용자에게 있습니다.",
        "Reference calculations & burn safety: Ratio and pour targets are reference estimates; handle hot water and brewing hardware safely at your own responsibility."],
    ],
  },
  packgram: {
    slug: "packgram",
    domain: "utility",
    version: "v1.0.0",
    revisions: REV_NEW,
    releaseStatus: [
      "출시 준비 중(버전 1.0.0)이며 App Store 및 Google Play 출시를 준비하고 있습니다. 기본 개발 빌드는 광고·결제가 꺼져 있습니다.",
      "Preparing for release (v1.0.0) on the App Store and Google Play; ads and purchases are off by default.",
    ],
    billingModel: "one_time_ad_free",
    productId: "packgram_remove_ads",
    entitlement: "ad_free",
    npaOnly: true,
    bannerPlacement: [
      "스토어 버전에서 광고를 켜면 장비 보관함 하단(locker-footer-banner)에만 비개인화 배너를 표시합니다.",
      "If ads are enabled in store builds, a non-personalized banner appears only at the bottom of the Gear Locker (locker-footer-banner).",
    ],
    protectedScreens: [
      "패킹·분석 화면에는 광고가 없습니다.",
      "No ads appear on packing and analysis screens.",
    ],
    purpose: [
      "이 약관은 PackGram에서 백패킹·등산 장비의 무게(Base·Worn·Consumable)와 산행별 팩리스트·베이스웨이트를 오프라인으로 계산·관리하는 조건을 정합니다.",
      "These Terms govern managing backpacking gear weights (Base, Worn, Consumable), trip pack lists, and base-weight charts offline in PackGram.",
    ],
    keyTerms: [
      "‘장비·팩리스트 기록’이란 이용자가 입력한 장비명·실측 무게·수량, Base·Worn·Consumable 분류, 산행별 목표 베이스웨이트 및 패킹 체크 상태를 말합니다.",
      "“Gear & Pack List Records” means gear names, weights, quantities, Base/Worn/Consumable categories, trip lists, target base weights, and check states.",
    ],
    liveFeatures: [
      "g·kg·oz·lb 단위 환산 및 카테고리 비중 차트, 장비 보관함 및 산행별 팩리스트, LighterPack 호환 CSV 가져오기·내보내기.",
      "g/kg/oz/lb conversions and category charts, Gear Locker and trip pack lists, and LighterPack-compatible CSV import/export.",
    ],
    plannedFeatures: [
      "App Store·Google Play 출시, 장비 보관함 하단 비개인화 배너 및 1회 평생 광고 제거(packgram_remove_ads → ad_free).",
      "App Store / Google Play release with Gear Locker footer non-personalized banner and one-time ad removal (packgram_remove_ads → ad_free).",
    ],
    userDuties: [
      "이용자는 무게 절감을 위해 필수 안전 장비(보온·우의·식수·구급·조명 등)를 생략하지 않도록 주의하고, 산행 환경·기상 조건에 맞는 장비를 직접 최종 점검해야 합니다.",
      "Never omit essential safety gear (warmth, shelter, water, first aid, light) solely to hit weight targets; always verify gear for trail and weather conditions.",
    ],
    prohibitedConduct: [
      "PackGram의 베이스웨이트 계산을 아웃도어 안전 장비 충족 보증으로 오용하는 행위를 금지합니다.",
      "Treating base-weight calculations as outdoor safety certifications is prohibited.",
    ],
    ugcRule: [
      "이용자가 작성한 장비 목록·팩리스트 및 CSV 내보내기 파일의 권리는 이용자에게 귀속됩니다.",
      "You own your gear lists, pack lists, and exported CSV files.",
    ],
    storageEngine: [
      "장비와 팩리스트는 기기 내 SQLite 데이터베이스에만 저장되며, 직접 선택한 LighterPack 호환 CSV만 오프라인으로 읽습니다. 앱 저장공간 삭제 전 CSV로 백업하세요.",
      "Gear and pack lists stay in on-device SQLite; only LighterPack-compatible CSVs you pick are read locally. Back up via CSV before clearing app storage.",
    ],
    domainSpecialTitle: ["무게 계산 참고 및 아웃도어 안전 장비 고지", "Pack Weight Reference & Outdoor Safety Notice"],
    domainSpecialClauses: [
      ["실측 무게 및 산행 안전: 제조사 표기 무게와 실측 무게는 다를 수 있으며, PackGram은 산행 필수 안전 장비 누락을 판단하지 않습니다. 야외 활동의 안전 준비 책임은 전적으로 이용자에게 있습니다.",
        "Actual weights & trail safety: Manufacturer weights may differ from measured weights, and PackGram does not verify safety-gear completeness; trail safety remains solely your responsibility."],
    ],
  },
  keepsafe: {
    slug: "keepsafe",
    domain: "utility",
    version: "v1.0.0",
    revisions: REV_NEW,
    releaseStatus: [
      "출시 준비 중(버전 1.0.0)이며 App Store 및 Google Play 출시를 준비하고 있습니다. 기본 개발 빌드는 광고·결제가 꺼져 있습니다.",
      "Preparing for release (v1.0.0) on the App Store and Google Play; ads and purchases are off by default.",
    ],
    billingModel: "one_time_ad_free",
    productId: "keepsafe_remove_ads",
    entitlement: "ad_free",
    npaOnly: true,
    bannerPlacement: [
      "스토어 버전에서 광고를 켜면 금고 탭 하단(vault-footer-banner)에만 비개인화 배너를 표시합니다.",
      "If ads are enabled in store builds, a non-personalized banner appears only at the bottom of the Vault tab (vault-footer-banner).",
    ],
    purpose: [
      "이 약관은 KeepSafe에서 가전·가구의 시리얼번호, 구매 정보, 보증 만료일, 필터·소모품 교체 주기 및 공간별 자산 원장을 오프라인으로 관리하는 조건을 정합니다.",
      "These Terms govern recording appliances, serial numbers, purchase prices, warranty expiries, consumable replacement cycles, and home inventory ledgers offline in KeepSafe.",
    ],
    keyTerms: [
      "‘가정 자산·보증 기록’이란 이용자가 입력한 공간별 가전·가구 브랜드·모델·시리얼번호, 구매일·가격·구매처, 보증 개월 수 및 소모품 교체 이력을 말합니다.",
      "“Home Inventory & Warranty Records” means brand, model, serial number, purchase details, warranty length, and consumable replacement logs per room.",
    ],
    liveFeatures: [
      "공간별 자산 원장 및 합계 계산, 보증 만료일·소모품 교체 알림, 보험·청구 참고용 HTML·CSV·JSON 내보내기.",
      "Per-room asset inventory and totals, warranty expiry and filter-change reminders, and HTML/CSV/JSON exports.",
    ],
    plannedFeatures: [
      "App Store·Google Play 출시, 금고 탭 하단 비개인화 배너 및 1회 평생 광고 제거(keepsafe_remove_ads → ad_free).",
      "App Store / Google Play release with Vault footer non-personalized banner and one-time ad removal (keepsafe_remove_ads → ad_free).",
    ],
    userDuties: [
      "이용자는 실제 영수증·제조사 보증서 원본을 별도로 보관해야 하며, 시리얼번호와 구매 가격이 포함된 내보내기 파일의 공유 대상을 사전에 확인해야 합니다.",
      "Retain original receipts and manufacturer warranties separately, and verify recipients before sharing exports containing serial numbers and purchase prices.",
    ],
    prohibitedConduct: [
      "허위 자산 목록·구매 가격을 작성해 보험 청구 사기 등에 악용하는 행위를 엄격히 금지합니다.",
      "Fabricating asset values or receipts for insurance fraud is strictly prohibited.",
    ],
    ugcRule: [
      "이용자가 입력한 자산 원장·시리얼번호·메모 및 내보낸 파일의 권리는 이용자에게 귀속됩니다.",
      "You own your inventory records, serial entries, and exported HTML/CSV/JSON files.",
    ],
    storageEngine: [
      "자산·보증·교체 이력은 기기 내 SQLite 데이터베이스에만 저장됩니다. 앱 저장공간 삭제 전 필요한 기록을 백업하세요.",
      "Inventory, warranty, and replacement logs stay in on-device SQLite; export backups before clearing app storage.",
    ],
    domainSpecialTitle: ["제조사 보증·보험 증빙 효력 고지", "Manufacturer Warranty & Insurance Documentation Notice"],
    domainSpecialClauses: [
      ["실제 보증서 및 보험사 기준 우선: KeepSafe의 보증 만료일과 자산 합계는 입력값 기반 참고 기록입니다. 실제 무상 수리 조건은 제조사 보증서를, 보험금 청구 증빙 요건은 해당 보험사 약관 및 원본 영수증을 따릅니다.",
        "Original warranties & insurer rules control: Expiry dates and totals are personal references; actual warranty coverage follows manufacturer terms and insurance claims require your insurer's accepted proof."],
    ],
  },
  bakescale: {
    slug: "bakescale",
    domain: "utility",
    version: "v1.0.0",
    revisions: REV_NEW,
    releaseStatus: [
      "출시 준비 중(버전 1.0.0)이며 App Store 및 Google Play 출시를 준비하고 있습니다. 기본 개발 빌드는 광고·결제가 꺼져 있습니다.",
      "Preparing for release (v1.0.0) on the App Store and Google Play; ads and purchases are off by default.",
    ],
    billingModel: "one_time_ad_free",
    productId: "bakescale_remove_ads",
    entitlement: "ad_free",
    npaOnly: true,
    bannerPlacement: [
      "스토어 버전에서 광고를 켜면 레시피 목록 하단(recipes-footer-banner)에만 비개인화 배너를 표시합니다.",
      "If ads are enabled in store builds, a non-personalized banner appears only at the bottom of the Recipes list (recipes-footer-banner).",
    ],
    protectedScreens: [
      "발효·굽기 타이머 화면에는 광고가 없습니다.",
      "No ads appear on proofing and baking timers.",
    ],
    purpose: [
      "이 약관은 BakeScale에서 레시피 배율·역산, 베이커스 퍼센트, 수화율·르뱅 계산, 85종 이상 식재료 부피·무게 환산 및 발효·굽기 타이머를 오프라인으로 이용하는 조건을 정합니다.",
      "These Terms govern scaling recipes, computing baker's percentages, hydration and levain, converting volume/weight for 85+ ingredients, and using proofing/baking timers offline in BakeScale.",
    ],
    keyTerms: [
      "‘베이킹 레시피 기록’이란 이용자가 저장한 레시피, 재료·밀도, 배율·기준 재료, 수화율·르뱅 설정 및 타이머 설정을 말합니다.",
      "“Baking Recipe Records” means saved recipes, ingredients, scale/anchor settings, hydration/levain specs, and timer presets.",
    ],
    liveFeatures: [
      "레시피 배율·기준 재료 역산, 베이커스 퍼센트·수화율·르뱅 계산, 85종 이상 식재료 부피·무게 환산, 발효·굽기 타이머 및 알림, Markdown·JSON 내보내기.",
      "Recipe scaling and anchor reverse-scaling, baker's percentages/hydration/levain math, 85+ ingredient volume-to-weight conversion, proofing/baking timers, and Markdown/JSON export.",
    ],
    plannedFeatures: [
      "App Store·Google Play 출시, 레시피 목록 하단 비개인화 배너 및 1회 평생 광고 제거(bakescale_remove_ads → ad_free).",
      "App Store / Google Play release with Recipes footer non-personalized banner and one-time ad removal (bakescale_remove_ads → ad_free).",
    ],
    userDuties: [
      "이용자는 오븐·발효기 등 가열 기구 사용 시 화재·화상 안전을 직접 관리해야 하며(타이머 알림에만 의존 금지), 계량컵 편차가 있으므로 정밀 계량 시 주방 저울 사용을 권장합니다.",
      "Supervise ovens and heating appliances directly (never rely solely on phone timers for fire safety), and use a kitchen scale where exact weights matter.",
    ],
    prohibitedConduct: [
      "타인의 저작권 있는 출판 레시피를 무단 대량 복제·유포하는 행위를 금지합니다.",
      "Reproducing or distributing copyrighted published recipes without authorization is prohibited.",
    ],
    ugcRule: [
      "이용자가 작성한 레시피와 메모의 권리는 이용자에게 귀속됩니다.",
      "You retain all rights to your recipes and notes.",
    ],
    storageEngine: [
      "레시피·재료·타이머 설정은 기기 내 SQLite 데이터베이스에만 저장됩니다. 앱 저장공간 삭제 전 Markdown·JSON으로 백업하세요.",
      "Recipes, ingredients, and timer presets stay in on-device SQLite; export Markdown/JSON backups before clearing app storage.",
    ],
    domainSpecialTitle: ["부피·무게 환산 오차 및 오븐 타이머 안전 고지", "Ingredient Conversion Tolerance & Oven Timer Safety Notice"],
    domainSpecialClauses: [
      ["밀도·계량 오차 및 오븐 안전: 85종 이상 식재료 부피·무게 환산은 평균 밀도 참고값이며 수분·체질 상태에 따라 다릅니다. 발효·굽기 타이머 알림은 OS 절전 설정에 따라 지연될 수 있으므로 오븐 가열 중에는 반드시 직접 확인하세요.",
        "Density variance & oven safety: Volume-to-weight tables use average reference densities. Baking timers depend on OS settings — never leave an active oven unattended relying solely on app alerts."],
    ],
  },
  framelab: {
    slug: "framelab",
    domain: "utility",
    version: "v1.0.0",
    revisions: REV_NEW,
    releaseStatus: [
      "출시 준비 중(버전 1.0.0)이며 App Store 및 Google Play 출시를 준비하고 있습니다. 기본 개발 빌드는 광고·결제가 꺼져 있습니다.",
      "Preparing for release (v1.0.0) on the App Store and Google Play; ads and purchases are off by default.",
    ],
    billingModel: "one_time_ad_free",
    productId: "framelab_remove_ads",
    entitlement: "ad_free",
    npaOnly: true,
    bannerPlacement: [
      "스토어 버전에서 광고를 켜면 감도 화면 하단(presets-footer-banner)에만 비개인화 배너를 표시합니다.",
      "If ads are enabled in store builds, a non-personalized banner appears only at the bottom of the Aim screen (presets-footer-banner).",
    ],
    protectedScreens: [
      "벤치마크·반응속도 측정 화면에는 광고가 없습니다.",
      "No ads appear on benchmark and reaction test screens.",
    ],
    purpose: [
      "이 약관은 FrameLab에서 앱 자체 화면의 프레임 타임(평균 FPS, 1% Low, 지터) 측정, 반응속도 테스트 및 게임 간 eDPI·cm/360° 감도 변환을 오프라인으로 이용하는 조건을 정합니다.",
      "These Terms govern measuring FrameLab's own frame pacing (average FPS, 1% low, jitter), running reaction tests, and converting game eDPI / cm-per-360° sensitivity offline.",
    ],
    keyTerms: [
      "‘성능·감도 기록’이란 FrameLab 자체 화면에서 측정한 프레임 간격 통계, 반응속도 결과 및 게임별 DPI·감도 프로필을 말합니다.",
      "“Benchmark & Sensitivity Records” means FrameLab's own frame-interval metrics, reaction times, and per-game DPI/sensitivity profiles.",
    ],
    liveFeatures: [
      "앱 자체 화면 프레임 타임 측정(평균 FPS·1% Low·지터), 반응속도 테스트, 게임 간 eDPI·cm/360° 감도 변환 및 프로필 저장.",
      "On-device app frame-pacing benchmark (avg FPS, 1% low, jitter), reaction-time test, and offline eDPI / cm-per-360° game sensitivity conversion.",
    ],
    plannedFeatures: [
      "App Store·Google Play 출시, 감도 화면 하단 비개인화 배너 및 1회 평생 광고 제거(framelab_remove_ads → ad_free).",
      "App Store / Google Play release with Aim footer non-personalized banner and one-time ad removal (framelab_remove_ads → ad_free).",
    ],
    userDuties: [
      "이용자는 게임 패치로 감도 계수가 달라질 수 있음을 확인하고, 측정 시 기기 발열·저전력 모드·화면 주사율 설정의 영향을 감안해 참고해야 합니다.",
      "Check sensitivity values after game updates and account for device thermals, low-power mode, and refresh-rate settings when reviewing measurements.",
    ],
    prohibitedConduct: [
      "FrameLab을 타 게임의 FPS 부스터·RAM 정리·치트/매크로 도구로 오인·홍보하는 행위를 금지합니다.",
      "Misrepresenting FrameLab as an FPS booster, RAM cleaner, or game cheat/macro tool is prohibited.",
    ],
    ugcRule: [
      "이용자가 저장한 벤치마크 기록과 감도 프로필의 권리는 이용자에게 귀속됩니다.",
      "You own your benchmark results and sensitivity profiles.",
    ],
    storageEngine: [
      "벤치마크 결과·반응속도·감도 프로필은 기기 내 SQLite 데이터베이스에만 보관됩니다. 앱 저장공간 삭제 시 로컬 기록이 지워집니다.",
      "Results and sensitivity profiles stay in on-device SQLite and are erased when clearing app storage.",
    ],
    domainSpecialTitle: ["타 게임 성능 조정 없음·측정 및 감도 변환 오차 고지", "No External FPS Boosting & Benchmark/Conversion Tolerance Notice"],
    domainSpecialClauses: [
      ["FPS 부스터·RAM 조정 기능 없음: FrameLab은 앱 자체 화면의 프레임 표시 간격을 측정할 뿐, 다른 게임의 FPS를 높이거나 RAM·CPU·GPU를 튜닝하지 않습니다.",
        "No FPS boosting or system tuning: FrameLab measures its own frame intervals only and never boosts FPS or tunes RAM/CPU/GPU in other games."],
      ["측정·감도 계수 변동: 측정값은 기기 발열·저전력 모드·OS 스케줄링의 영향을 받으며, 각 게임사의 업데이트에 따라 감도 변환 계수가 실제 게임과 달라질 수 있습니다.",
        "Measurement & game-patch variance: Benchmarks vary with thermals and power modes, and game updates may change sensitivity conversion factors."],
    ],
  },
  sunarc: {
    slug: "sunarc",
    domain: "utility",
    version: "v1.0.0",
    revisions: REV_NEW,
    releaseStatus: [
      "출시 준비 중(버전 1.0.0)이며 App Store 및 Google Play 출시를 준비하고 있습니다. 기본 개발 빌드는 광고·결제가 꺼져 있습니다.",
      "Preparing for release (v1.0.0) on the App Store and Google Play; ads and purchases are off by default.",
    ],
    billingModel: "one_time_ad_free",
    productId: "sunarc_remove_ads",
    entitlement: "ad_free",
    npaOnly: true,
    bannerPlacement: [
      "스토어 버전에서 광고를 켜면 설정 화면 하단(settings-footer-banner)에만 비개인화 배너를 표시합니다.",
      "If ads are enabled in store builds, a non-personalized banner appears only at the bottom of Settings (settings-footer-banner).",
    ],
    protectedScreens: [
      "오늘·그림자·장소 화면에는 광고가 없습니다.",
      "No ads appear on the Today, Shadow, or Places screens.",
    ],
    purpose: [
      "이 약관은 SunArc에서 위치 권한 없이 선택한 도시나 직접 입력한 좌표·UTC 시차를 바탕으로 태양·달 위치, 골든아워·블루아워 및 그림자 길이를 오프라인으로 계산·계획하는 조건을 정합니다.",
      "These Terms govern calculating sun/moon positions, golden/blue hour times, and shadow lengths offline using built-in cities or custom coordinates without location permission in SunArc.",
    ],
    keyTerms: [
      "‘천문·촬영 계획 기록’이란 이용자가 선택한 도시, 직접 입력한 장소 이름·위도·경도·UTC 시차, 날짜별 촬영 메모 및 설정을 말합니다.",
      "“Solar & Shoot Plan Records” means selected cities, custom place names, coordinates, UTC offsets, dated shoot notes, and preferences.",
    ],
    liveFeatures: [
      "위치 권한 없는 오프라인 태양·달 고도/방위·골든아워·그림자 길이 계산, 사용자 장소·촬영 계획 저장, JSON 백업·교체 복원.",
      "Location-permission-free offline sun/moon, golden-hour, and shadow calculator, custom places and shoot plans, and JSON backup/restore.",
    ],
    plannedFeatures: [
      "App Store·Google Play 출시, 설정 화면 하단 비개인화 배너 및 1회 평생 광고 제거(sunarc_remove_ads → ad_free).",
      "App Store / Google Play release with Settings non-personalized banner and one-time ad removal (sunarc_remove_ads → ad_free).",
    ],
    userDuties: [
      "이용자는 직접 추가한 장소의 좌표와 서머타임(DST)이 반영된 정확한 UTC 시차를 입력해야 하며, 개인 사유지 좌표·일정이 담긴 JSON 백업 공유 대상을 사전에 확인해야 합니다.",
      "Enter accurate coordinates and daylight-saving UTC offsets for custom places, and verify recipients before sharing JSON backups containing private locations or notes.",
    ],
    prohibitedConduct: [
      "SunArc의 천문 근사 계산을 항공·해상 항법, 일조권 법적 감정 또는 위험 지형 안전 판단 기준으로 사용하는 행위를 금지합니다.",
      "Using SunArc astronomical estimates for aviation/marine navigation, legal sunlight-rights assessments, or life-safety terrain planning is prohibited.",
    ],
    ugcRule: [
      "이용자가 저장한 장소·좌표·촬영 메모의 권리는 이용자에게 귀속됩니다.",
      "You own your saved places, coordinates, and shoot notes.",
    ],
    storageEngine: [
      "저장 장소·촬영 계획·메모는 기기 내 SQLite 데이터베이스에만 보관됩니다(위치 권한 미요구). JSON 복원 시 교체를 확인하면 기존 기록이 덮어씌워집니다.",
      "Places, shoot plans, and notes stay in on-device SQLite (no location permission). Confirming a JSON restore replaces existing records.",
    ],
    domainSpecialTitle: ["천문·그림자 계산 오차 및 기상·지형 미반영 고지", "Astronomical Approximation & Terrain/Weather Notice"],
    domainSpecialClauses: [
      ["천문 계산 근사 및 지형·기상 미반영: 태양·달 시각과 그림자 길이는 표준 천문 공식 기반 근사 추정치이며, 산·건물 등 주변 지형 지물, 대기 굴절, 구름·기상 조건, 서머타임 입력 오류에 따라 실제 현장 빛 조건과 다를 수 있습니다.",
        "Astronomical approximations: Sun, moon, and shadow calculations are standard mathematical estimates and do not account for terrain, buildings, atmospheric refraction, weather, or incorrect UTC/DST offsets."],
    ],
  },
  folvilo: {
    slug: "folvilo",
    domain: "utility",
    version: "v1.1.0",
    revisions: REV_NEW,
    releaseStatus: [
      "웹 작업공간(https://folvilo.vercel.app)과 Android 오프라인 앱(kr.sanda.folvilo, 12개 언어)을 무료로 제공합니다. Android 앱과 파일 작업공간에는 유료 결제·광고·분석 도구가 없습니다.",
      "Both the Folvilo web workspace (https://folvilo.vercel.app) and offline Android app (kr.sanda.folvilo, 12 languages) are free. The Android app and file workspace have no paid purchases, ads, or analytics.",
    ],
    billingModel: "free_no_iap",
    npaOnly: false,
    purpose: [
      "이 약관은 Folvilo 웹 작업공간 및 Android 앱(kr.sanda.folvilo)에서 PDF·HWP/HWPX·DOCX·이미지·HEIC·ZIP·JSON 파일을 서버 업로드 없이 기기 안에서 로컬 처리·변환·편집하는 조건을 정합니다.",
      "These Terms govern processing, converting, and editing PDFs, HWP/HWPX, DOCX, images, HEIC, ZIP, and JSON files locally on your device using Folvilo on the web and Android (kr.sanda.folvilo) without uploading files to a server.",
    ],
    keyTerms: [
      "‘온디바이스 로컬 처리’란 이용자가 선택한 파일을 회사 서버로 업로드하지 않고 이용자 기기의 브라우저·앱 메모리와 WebAssembly/Rust 엔진에서 직접 처리해 지정한 위치에 저장하는 방식을 말합니다.",
      "“On-Device Local Processing” means processing files you select inside your browser or app's local memory and WebAssembly/Rust engines without uploading user files to SANDA servers.",
    ],
    liveFeatures: [
      "로컬 PDF 병합·분할·페이지 순서 변경·압축, 이미지 변환·압축 및 HEIC→JPG/PNG 변환, HWP/HWPX 뷰어·텍스트 편집, DOCX 텍스트 교정, 암호 ZIP 해제(알고 있는 비밀번호), JSON 포맷·압축, 12개 언어 UI(서버 업로드·광고·계정 없음).",
      "Local PDF merge/split/reorder/compress, image convert/compress and HEIC to JPG/PNG, HWP/HWPX viewer & text editor, DOCX text correction, known-password ZIP unlock, JSON format/minify, and 12-language UI with zero server uploads, ads, or accounts.",
    ],
    plannedFeatures: [
      "iOS·macOS·Windows 데스크톱 확장 및 추가 오프라인 파일 도구 확대.",
      "Future iOS, macOS, and Windows desktop builds and expanded offline file tools.",
    ],
    userDuties: [
      "이용자는 처리·변환할 파일에 대한 적법한 권리를 보유해야 하며, 대용량 파일 처리 전 원본 파일을 반드시 백업하고 변환 결과의 서식·수식·내용 정확성을 직접 검수해야 합니다.",
      "Process only files you have the right to use, keep backups of original files before conversion, and verify layout, formulas, and output accuracy after processing.",
    ],
    prohibitedConduct: [
      "저작권·개인정보를 침해하는 불법 파일 가공, Folvilo 정적 자산·웹 인프라에 대한 비정상적 과부하 공격 또는 악성 스크립트 유포를 금지합니다.",
      "Processing unlawful or rights-infringing files, abusing Folvilo's web hosting infrastructure, or distributing malicious scripts is prohibited.",
    ],
    ugcRule: [
      "이용자가 기기에서 열고 편집·변환한 모든 문서와 결과 파일의 권리는 전적으로 이용자에게 귀속됩니다. 회사는 이용자 파일을 서버로 수집·열람·저장하지 않습니다.",
      "You retain 100% ownership of all files you open and export; SANDA never uploads, views, or stores your documents on its servers.",
    ],
    storageEngine: [
      "파일은 기기 안에서만 처리되며 결과물은 Android 시스템 저장 선택기 또는 브라우저 다운로드 폴더에 저장됩니다. Android 앱에는 선택한 언어 설정만 로컬 저장되며 앱 삭제 시 지워집니다. 공용 기기 이용 시 저장한 결과 파일과 사이트 데이터를 직접 삭제하세요.",
      "Files run locally on your device and outputs save through the Android system picker or browser Downloads folder. On Android only your language preference is saved locally and cleared on uninstall. Delete saved files after using shared devices.",
    ],
    thirdPartySpecific: [
      "Android 앱과 웹 파일 작업공간에는 광고와 분석 도구가 없습니다. 다만 공개 웹 안내 페이지에는 방문 통계를 위한 Google Analytics가 사용될 수 있으며, 광고(AdSense)는 기본적으로 꺼져 있습니다.",
      "The Android app and web file workspace contain no ads or analytics. Public web informational pages may use Google Analytics for visit statistics, and AdSense ads are off by default.",
    ],
    domainSpecialTitle: ["기기 메모리 한계·원본 백업 및 변환 정확도 고지", "Device Memory Limits, Original Backups & Conversion Accuracy Notice"],
    domainSpecialClauses: [
      ["기기 호환성 및 변환 정확도: 복잡한 글꼴, 매크로, 암호화 PDF, 특수 문서 서식은 기기 RAM 용량·엔진 범위에 따라 변환 결과가 원본과 달라지거나 처리가 제한될 수 있습니다. 중요한 문서 작업 전 반드시 원본을 별도 보관하세요.",
        "Device limits & formatting accuracy: Complex fonts, macros, encrypted PDFs, or very large files may render differently or exceed device memory. Always keep original file backups and review converted outputs."],
      ["플랫폼별 제공 범위: 웹(80개 파일 도구)과 Android 오프라인 앱(PDF·이미지·HEIC·HWP/HWPX·DOCX·ZIP·JSON 핵심 도구)은 플랫폼 특성에 맞게 제공되며 모든 파일은 기기 내에서 처리됩니다.",
        "Platform scope: The web workspace (80 tools) and offline Android app (core PDF, image, HEIC, HWP/HWPX, DOCX, ZIP, and JSON tools) both process files strictly on your device."],
    ],
  },
  nuvipet: {
    slug: "nuvipet",
    domain: "utility",
    version: "v1.1.0",
    revisions: upgradedRevisions("2026-12-19", "2026-12-19", "초기 한국어 이용약관 게시", "Initial Korean terms published"),
    releaseStatus: [
      "비공개 개발판(버전 0.1.0)이며 광고·인앱결제·인터넷 권한이 없는 무료 앱입니다.",
      "Private development build (v0.1.0), provided free with no ads, no in-app purchases, and no internet permission.",
    ],
    billingModel: "free_no_iap",
    npaOnly: false,
    purpose: [
      "이 약관은 Nuvipet에서 가상 새싹 캐릭터를 돌보고 방 꾸미기·미니게임·집중/호흡 타이머·하루 기분 메모를 오프라인으로 이용하는 조건을 정합니다.",
      "These Terms govern caring for a virtual sprout companion, decorating rooms, playing mini-games, and using focus/breathing timers and daily mood notes offline in Nuvipet.",
    ],
    keyTerms: [
      "‘가상 반려 기록’이란 앱 전용 폴더에 저장되는 새싹 이름·상태, 돌봄 추억(최대 100개), 방 가구 배치, 기분·메모, 타이머 및 알림 설정과 내보낸 백업 문자열을 말합니다.",
      "“Virtual Companion Data” means sprout name/state, care memories (up to 100), room furniture layout, daily moods/notes, timer/reminder settings, and exported backup strings.",
    ],
    liveFeatures: [
      "새싹 돌봄(밥 주기·놀아 주기·쓰다듬기·재우기)·성장, 방 꾸미기(가구 6종), 20초 별 잡기 게임, 돌봄 추억, 집중·호흡·스톱워치·퇴근 타이머, 기분·메모, 선택적 저녁 8시 알림, 백업 문자열 내보내기·복원, 데스크톱(macOS/Windows) 트레이 자동 실행(사용자 선택 시).",
      "Sprout care and growth, room decorating (6 furniture types), 20-second star-catching game, memories, focus/breathing/stopwatch/clock-out timers, mood notes, optional 8 PM reminder, backup-string export/restore, and optional desktop tray autostart.",
    ],
    plannedFeatures: [
      "공개 배포판 준비 중(현재 광고·유료 결제 및 원격 동기화 계획 없음).",
      "Public release in preparation (no ads, paid purchases, or cloud sync planned).",
    ],
    userDuties: [
      "이용자는 기기 변경이나 앱 삭제 전 ‘백업과 복원’에서 백업 문자열을 직접 복사해 보관해야 하며, 중요한 기상·일정 알람은 기기 기본 시계 앱을 사용해야 합니다.",
      "Copy and keep your backup string before switching devices or uninstalling, and use your device's built-in clock app for critical wake-up alarms.",
    ],
    prohibitedConduct: [
      "Nuvipet의 가상 캐릭터 돌봄이나 호흡·기분 기능을 실제 식물·동물 관리 지침 또는 의학적 진단 수단으로 오용하는 행위를 금지합니다.",
      "Misusing Nuvipet's virtual companion or breathing/mood tools as real horticulture/veterinary guidance or medical therapy is prohibited.",
    ],
    ugcRule: [
      "이용자가 작성한 새싹 이름, 방 배치, 기분 메모 및 백업 문자열의 권리는 이용자에게 귀속됩니다.",
      "You own your sprout name, room layouts, mood notes, and backup strings.",
    ],
    storageEngine: [
      "모든 기록은 앱 전용 폴더에 암호화되지 않은 로컬 파일로 저장됩니다(인터넷 권한 미요구·서버 동기화 없음). ‘초기화’는 되돌릴 수 없으며, 백업 문자열 복원은 기존 펫과 방 배치를 덮어씁니다.",
      "Data is stored in an unencrypted local file in the app's private folder (no internet permission or server sync). Resetting is irreversible, and restoring a backup string overwrites current progress.",
    ],
    domainSpecialTitle: ["가상 반려 캐릭터·타이머 한계 및 비의료 고지", "Virtual Pet Only, Foreground Timer & Non-Medical Notice"],
    domainSpecialClauses: [
      ["가상 캐릭터 전용·비의료: Nuvipet은 그림 기반 가상 새싹 앱이며 실제 식물·반려동물 관리법이나 건강·심리 진단·치료를 제공하지 않습니다.",
        "Virtual companion only: Nuvipet is an illustrated virtual sprout app and does not provide real plant/pet care advice or medical/psychological diagnosis or treatment."],
      ["포그라운드 타이머 한계: 앱 내 알람과 타이머는 화면이 켜져 있을 때만 동작하며 기기 기본 알람을 대신하지 않습니다. 기기 시계를 변경하면 타이머가 일찍 종료될 수 있습니다.",
        "Foreground timer limits: In-app timers and alarms work only while the app screen is open and cannot replace your OS clock alarm; changing the device clock may end timers early."],
    ],
  },
  coredrill: {
    slug: "coredrill",
    domain: "utility",
    version: "v1.0.0",
    revisions: REV_NEW,
    releaseStatus: [
      "개발 중(버전 1.0.0)이며 App Store 및 Google Play 출시를 준비하고 있습니다. 기본 개발 빌드는 광고·결제가 꺼져 있습니다.",
      "In development (v1.0.0), preparing for the App Store and Google Play; ads and purchases are off by default.",
    ],
    billingModel: "one_time_ad_free",
    productId: "coredrill_remove_ads",
    entitlement: "ad_free",
    npaOnly: true,
    bannerPlacement: [
      "스토어 버전에서 광고를 켜면 설정 화면 하단(settings-footer-banner)에만 비개인화 배너를 표시합니다.",
      "If ads are enabled in store builds, a non-personalized banner appears only at the bottom of Settings (settings-footer-banner).",
    ],
    protectedScreens: [
      "굴착·장비·광산·연구 화면에는 광고가 없습니다.",
      "No ads appear on the Dig, Rig, Mine, or Lab screens.",
    ],
    purpose: [
      "이 약관은 오프라인 아케이드·방치형 게임 코어드릴(CoreDrill: Dig to Earth's Core)의 플레이, 로컬 저장 데이터 관리 및 선택적 1회 광고 제거 구매 조건을 정합니다.",
      "These Terms govern playing the offline arcade/idle game CoreDrill: Dig to Earth's Core, managing local save files, and optional one-time ad removal.",
    ],
    keyTerms: [
      "‘게임 저장 데이터’란 모바일 SQLite(coredrill.db) 또는 웹 미리보기 브라우저 저장소에 보관되는 굴착 깊이, 광석, 장비·채굴대·연구 단계, 양자 코어, 환생 기록 및 마지막 저장 시각을 말합니다.",
      "“Game Save Data” means depth, ores, rig/squad/research levels, Quantum Cores, prestige progress, and last save timestamp stored in mobile SQLite (coredrill.db) or web local storage.",
    ],
    liveFeatures: [
      "계정·게임 서버·스태미나 타이머 없는 오프라인 굴착·장비·채굴대·연구·환생 플레이(6,371km 지구 핵 / 12,742km 관통 목표), 최대 8시간 오프라인 진행(50% 효율), 수동 JSON 저장 내보내기·교체 복원 및 저장 초기화.",
      "Account-free, server-free, stamina-free offline digging, rigs, squads, research, and prestige (6,371 km core / 12,742 km through-Earth), up to 8 hours offline progress (50% rate), manual JSON export/restore, and save reset.",
    ],
    plannedFeatures: [
      "App Store·Google Play 출시, 설정 화면 하단 비개인화 배너 및 1회 평생 광고 제거(coredrill_remove_ads → ad_free; 소모성 뽑기/루트박스 없음).",
      "App Store / Google Play release with Settings footer non-personalized banner and one-time ad removal (coredrill_remove_ads → ad_free; no loot boxes or consumables).",
    ],
    userDuties: [
      "이용자는 기기를 변경하거나 앱을 삭제하기 전에 설정의 ‘저장 내보내기’로 JSON 백업을 직접 보관해야 하며, ‘저장 복원’ 실행 시 현재 진행이 덮어씌워짐을 확인해야 합니다.",
      "Use Export save in Settings to back up your JSON save before switching devices or uninstalling, and note that Restore save overwrites current progress.",
    ],
    prohibitedConduct: [
      "게임 바이너리 무단 복제·재배포, 결제 검증 우회 또는 타인의 기기에서 JSON 저장 파일을 무단 덮어쓰기하는 행위를 금지합니다.",
      "Redistributing the game binary, bypassing purchase verification, or tampering with another user's save files is prohibited.",
    ],
    ugcRule: [
      "내보낸 JSON 게임 저장 파일의 보관 책임은 이용자에게 있으며, 게임 내 가상의 광석·양자 코어·장비는 현금 가치가 없는 게임 플레이 요소입니다.",
      "You are responsible for keeping exported JSON save files; virtual ores, Quantum Cores, and rigs have no real-world monetary value.",
    ],
    storageEngine: [
      "모바일 게임 진행은 기기 내 SQLite(coredrill.db)에, 웹 미리보기는 브라우저 로컬 저장소에 보관되며 게임 서버나 클라우드 세이브가 없습니다. ‘저장 초기화’는 진행만 초기화하고 언어 등 환경설정은 유지하며, 앱 데이터 삭제 시 모든 기록이 지워집니다.",
      "Mobile saves use local SQLite (coredrill.db) and web previews use browser storage with no game server or cloud saves. Reset save clears progress while keeping language preferences; clearing app data removes everything.",
    ],
    domainSpecialTitle: ["오프라인 로컬 세이브·구매 복원 분리 및 가상 아이템 고지", "Offline Save Data, Purchase-Restore Separation & Virtual Items Notice"],
    domainSpecialClauses: [
      ["구매 복원과 게임 진행 분리: ‘구매 복원’은 스토어 결제 권한(ad_free)만 복원하며, 게임 진행 기록(깊이·광석·연구 등)을 복구하지 않습니다. 기기 변경 시 반드시 설정에서 JSON 저장 파일을 직접 내보내고 새 기기에서 복원하세요.",
        "Restore purchases does NOT recover game saves: Restoring purchases only restores your ad_free store entitlement, never game progress. Always export and restore your JSON save manually when changing devices."],
      ["무확률형 아이템·기기 시계 참고: 코어드릴에는 유료 확률형 아이템(루트박스)이나 스태미나 유료 충전이 없습니다. 오프라인 굴착량은 마지막 저장 시각과 기기 시계를 기준으로 계산되며 밸런스 패치에 따라 일부 수치가 조정될 수 있습니다.",
        "No loot boxes & offline clock note: CoreDrill has no paid loot boxes or stamina purchases. Offline progress uses the last save timestamp and device clock, and gameplay balance may be tuned in updates."],
    ],
  },
};
