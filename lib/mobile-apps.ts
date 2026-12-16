import type { Metadata } from "next";
import { absoluteUrl } from "@/lib/site";

export const mobileApps = [
  { slug: "sanda-fourcut", name: "산다네컷", category: "셀프 포토부스", image: "산다네컷 프레임으로 만든 네 장의 예시 사진",
    screen: "기기에서 네 장을 찍고 한 컷을 골라 보정하는 네이티브 앱 화면", version: "0.1.0",
    gallery: [
      { file: "sanda-fourcut-studio", title: "프레임 선택", alt: "원하는 프레임을 골라 촬영을 시작하는 화면" },
      { file: "sanda-fourcut-edit", title: "한 컷 보정", alt: "선택한 사진 하나의 밝기와 색감을 조절하는 화면" },
      { file: "sanda-fourcut-result", title: "완성 사진", alt: "보정한 네 장을 한 장의 프레임에 담은 결과" },
    ],
    intro: "프레임을 고르고 네 가지 포즈를 찍어 보세요. 마음에 들지 않는 컷만 다시 찍거나 보정해 한 장의 사진으로 남길 수 있어요.",
    actions: ["프레임별 포즈 안내에 맞춰 카메라로 찍거나 기기의 사진을 고릅니다.", "다른 세 장을 유지하면서 한 컷만 교체하고 밝기와 색감을 조절합니다.", "네 장을 세로 스트립이나 격자 형태의 JPEG로 저장하고 공유합니다."],
    records: "선택한 사진과 촬영본, 컷별 편집값, 완성 이미지",
    limitation: "다른 사람을 촬영하거나 사진을 공유할 때에는 당사자의 동의를 확인해 주세요." },
  { slug: "sanda-pocket", name: "산다포켓", category: "오프라인 자료 보관", image: "산다포켓에서 영상과 PDF를 묶음에 담아 재생하는 화면",
    screen: "배포 페이지에 있는 파일을 선택하고 기기에 보관하는 화면", version: "0.1.1",
    download: "https://github.com/sanda-kr/homepage/releases/download/sanda-pocket-v0.1.1/sanda-pocket-0.1.1.apk",
    gallery: [
      { file: "sanda-pocket-choose", title: "파일 선택", alt: "예제 페이지에서 영상과 PDF를 함께 고르는 화면" },
      { file: "sanda-pocket-library", title: "오프라인 보관함", alt: "두 파일을 모두 내려받은 뒤의 묶음과 파일별 상태" },
      { file: "sanda-pocket-player", title: "동영상 재생", alt: "기기에 보관한 예제 영상을 재생하는 화면" },
    ],
    intro: "여행 안내 영상과 PDF처럼 함께 쓸 자료를 한 묶음에 담아 두고, 인터넷이 끊긴 뒤에도 열어 보세요.",
    actions: ["파일 주소를 붙여 넣거나 배포 페이지에서 받을 파일을 고릅니다.", "묶음마다 받은 파일과 다시 받아야 할 파일을 확인합니다.", "저장한 영상·음악을 재생하고, 문서는 기기의 공유 메뉴로 보냅니다."],
    records: "묶음 이름, 파일명과 종류, 원본 주소, 전송 상태와 다운로드한 파일",
    limitation: "기기에 보관하거나 공유할 권한이 있는 자료만 사용해 주세요. 다운로드를 허용하는 HTTPS 파일과 페이지에 표시된 파일 링크를 지원합니다." },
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
