// Independent expectations for the exported routes and store disclosures.
export const bannerSlots = {
  milevault: "reports-footer-banner",
  streakgrid: "insights-footer-banner",
  passdeck: "manage-footer-banner",
  tempohiit: "history-footer-banner",
  subradar: "analytics-footer-banner",
  unitcraft: "presets-footer-banner",
  levelkit: "tools-index-footer-banner",
  shiftflow: "pay-summary-footer-banner",
  cradlelog: "settings-summary-npa-banner",
  pawcare: "records-footer-banner",
  freshshelf: "stats-footer-banner",
  pacebreath: "journal-footer-banner",
  taskforge: "archive-footer-banner",
  macrodock: "trends-footer-banner",
  ironset: "history-footer-banner",
  recallgrid: "decks-footer-banner",
  billcraft: "archive-footer-banner",
  cufflog: "settings-only-npa-banner",
  leafkeep: "journal-footer-banner",
  pagepace: "stats-footer-banner",
};

export const connectApps = ["rosemoon", "sanda-ledger"];
export const policyKindsFor = slug => [
  "privacy", "support", "data-deletion", ...(connectApps.includes(slug) ? ["terms"] : []),
];

export const bannerScreens = {
  cradlelog: ["설정 화면", "Settings", "設定"],
  pawcare: ["병원·기록 화면", "Records", "通院記録"],
  freshshelf: ["‘절약’ 탭의 통계", "the statistics on the Savings tab", "節約タブの統計"],
  pacebreath: ["기록 화면", "Journal", "記録"],
  taskforge: ["마일스톤 화면", "Milestones", "マイルストーン"],
  macrodock: ["추세 화면", "Trends", "推移"],
  ironset: ["기록 화면", "History", "履歴"],
  recallgrid: ["덱 목록", "the Decks list", "デッキ一覧"],
  billcraft: ["보관함 문서 목록", "the Documents list", "書類一覧"],
  cufflog: ["설정 화면", "Settings", "設定"],
  leafkeep: ["일지 화면", "Journal", "日誌"],
  pagepace: ["통계 화면", "Stats", "統計"],
};

export const satelliteTools = {
  fastwell: "fasting-calculator",
  dosedock: "pill-refill-calculator",
  tunebeat: "tuner-tone-metronome",
  cradlelog: "baby-wake-window-calculator",
  pawcare: "pet-food-rer-calculator",
  pacebreath: "box-breathing-pacer",
  macrodock: "tdee-macro-calculator",
  ironset: "barbell-plate-1rm-calculator",
  recallgrid: "spaced-repetition-exam-planner",
  billcraft: "freelance-invoice-tax-calculator",
  cufflog: "blood-pressure-map-checker",
  leafkeep: "plant-watering-schedule-calculator",
  pagepace: "book-reading-speed-eta-calculator",
};

export const appSlugs = [
  "mililife", "rowdoro", "somnilo", "posecut", "hushmark", "nuvipet", "sanda-ledger", "sanda-pocket", "sociallens", "folvilo",
  "rosemoon", "packready", "moimsettle", "hakgisallim", "malsseum-yeobaek", "fastwell", "dosedock", "tunebeat",
  ...Object.keys(bannerSlots),
];
