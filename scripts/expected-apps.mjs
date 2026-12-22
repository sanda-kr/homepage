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
  cradlelog: "settings-only-npa-banner",
  pawcare: "summary-footer-banner",
  freshshelf: "shopping-footer-banner",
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
