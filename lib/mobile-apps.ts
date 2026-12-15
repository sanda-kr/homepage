import type { Metadata } from "next";
import { absoluteUrl } from "@/lib/site";

export const mobileApps = [
  { slug: "sanda-ledger", name: "산다가계부", category: "일상 가계부", image: "산다가계부의 거래 내역과 지출 통계 실행 화면",
    screen: "예시 장부에서 이번 달 수입과 지출, 날짜별 거래를 확인하는 화면", version: "1.1.0",
    download: "https://github.com/sanda-kr/homepage/releases/download/sanda-ledger-v1.1.0/sanda-ledger-1.1.0.apk",
    gallery: [
      { file: "sanda-ledger-screen", title: "거래 내역", alt: "월 지출과 최근 거래 금액을 확인하는 예시 장부" },
      { file: "sanda-ledger-stats", title: "지출 통계", alt: "이번 달 지출에서 분류별 금액과 비중을 확인하는 통계 화면" },
      { file: "sanda-ledger-calendar", title: "지출 달력", alt: "날짜를 선택해 해당 일자의 지출과 내역을 확인하는 달력" },
    ],
    intro: "오늘 쓴 돈을 기록하고, 월말에는 통장 잔액과 내 장부가 맞는지 확인하세요.",
    actions: ["지출·수입을 입력하고 자주 쓰는 거래를 다시 불러옵니다.", "현금 인출이나 통장 사이 이체는 두 계좌에 함께 반영합니다.", "달력에서 하루 내역을 보고 월 예산과 분류별 지출을 확인합니다.", "계좌의 실제 잔액을 입력해 차액을 확인하고, 기간을 넘어 거래처나 메모를 검색합니다."],
    records: "계좌 이름과 시작 잔액, 날짜별 거래·금액·분류·메모, 월 예산",
    limitation: "잔액과 통계는 직접 입력한 기록으로 계산합니다. 실제 계좌 잔액은 금융기관에서 확인해 주세요." },
  { slug: "hakgisallim", name: "학기살림", category: "생활비 가계부", image: "학기 예산을 기록하는 장부와 연필",
    screen: "예시 가계부에서 오늘 쓸 수 있는 돈과 예정된 기숙사비를 함께 확인하는 화면", version: "0.2.0",
    intro: "기숙사비를 따로 남겨 두고, 오늘 얼마까지 쓸 수 있는지 확인하세요.",
    actions: ["원화·달러 지출을 기록하고 거래 당시의 환율을 보관합니다.", "예정지출과 결제를 연결해 생활비에서 한 번만 차감합니다.", "월별 달력에서 날짜를 고르고, 지난 거래를 새 지출로 다시 기록합니다."],
    records: "예산, 환율, 거래 금액과 메모, 예정지출", limitation: "입력한 환율과 기간으로 생활비를 계산합니다. 실제 은행 잔액과 환율은 이용 중인 금융기관에서 확인해 주세요." },
  { slug: "moimsettle", name: "모임정산", category: "공동 경비 정산", image: "모임 경비 영수증과 동전",
    screen: "강릉 나들이 예시 장부에서 세 사람의 총 지출과 남은 송금액을 확인하는 화면", version: "0.1.0",
    intro: "같이 먹은 사람만 골라 나누고, 모임이 끝나면 누가 누구에게 얼마를 줄지 확인하세요.",
    actions: ["모임별로 참여자와 결제자를 정합니다.", "각 지출에 참여한 사람을 골라 원 단위로 나눕니다.", "정산할 금액을 확인하고 실제로 주고받은 돈을 기록합니다."],
    records: "모임과 참여자 이름, 지출 항목·금액, 결제자, 상환 기록", limitation: "앱의 상환 완료는 사용자가 남기는 기록입니다. 실제 송금은 이용 중인 결제 수단에서 직접 진행해 주세요." },
  { slug: "packready", name: "짐챙김", category: "여행 준비물", image: "접은 옷이 담긴 파란 여행 가방",
    screen: "제주 2박 3일 예시 여행의 준비율과 출발 직전에 챙길 물건을 보여주는 화면", version: "0.1.0",
    intro: "숙박 일수와 활동으로 짐 목록을 만들고, 출발 직전에 챙길 물건을 따로 확인하세요.",
    actions: ["여행 일정과 활동에 맞는 준비물과 수량을 확인합니다.", "필요한 물건을 추가하고 챙긴 항목을 표시합니다.", "지난 여행 목록을 복제해 다음 여행을 새로 준비합니다."],
    records: "여행 이름·일정·활동, 준비물·수량, 체크 상태", limitation: "준비물은 입력한 조건에 따른 제안입니다. 여권, 비자, 의약품과 항공사 반입 조건은 여행자가 직접 확인해 주세요." },
] as const;
export type MobileApp = (typeof mobileApps)[number];
export function mobileApp(slug: string) { return mobileApps.find(app => app.slug === slug); }
export function appMetadata(path: string, title: string, description: string): Metadata {
  const url = absoluteUrl(path);
  return { title, description, alternates: { canonical: url }, openGraph: { title: title + " | SANDA INC", description, url,
    images: [{url: absoluteUrl("/opengraph-image/sanda-inc.png"), width:1200, height:630, alt:"SANDA INC · 주식회사 산다"}] } };
}
