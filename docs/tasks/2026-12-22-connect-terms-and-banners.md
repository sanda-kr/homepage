# Connect 약관과 배너 위치 검증

2026-12-22 · Track A2 · `feat/homepage-terms-and-banner-sync-20261222` · 기준 `origin/main 45a198a` · gpt-6.3-astra high

홈페이지에서만 수정했다. 로즈문과 산다가계부에 한국어·영어 약관을 제공하고 기존 산다가계부 한국어 URL을 유지한다. 일본어 랜딩은 다른 정책 링크처럼 영어 약관으로 연결한다.

## 구독 안내 근거

- 로즈문 `sanda-cycle@30d9ced`의 `docs/commerce-release.md`, `docs/connect-design.md`
- 산다가계부 `sanda-ledger@a1a05f0`의 `docs/release.md`, `src/CommerceUi.tsx`
- [Apple 구독 심사 지침](https://developer.apple.com/app-store/review/guidelines/#subscriptions)과 [구독 안내](https://developer.apple.com/app-store/subscriptions/)에 따라 구독 혜택과 기간, 가격 확인 방법, 해지 및 복원 경로를 안내한다. 스토어 가격과 판매 개시일은 확정하지 않았다.

## 배너 대조

각 체크아웃의 `src/commerce-policy.ts`와 `src/commerce.native.tsx`에서 슬롯 ID 및 비개인화 요청을 확인했다. 화면은 아래 렌더링 위치와 현지화 문자열을 기준으로 삼았다.

| 앱과 HEAD | 화면 파일 | 한국어 위치 | 슬롯 |
| --- | --- | --- | --- |
| CradleLog db9fa84 | src/screens.tsx | 설정 맨 아래 구매 영역 | settings-summary-npa-banner |
| PawCare d6035cf | src/Records.tsx | 병원·기록 하단 | records-footer-banner |
| FreshShelf 7c3c8c8 | src/Stats.tsx | 절약 탭 통계 하단 | stats-footer-banner |
| PaceBreath d85ee8f | src/pages.tsx | 기록 하단 | journal-footer-banner |
| TaskForge 90c77ab | src/More.tsx | 마일스톤 하단 | archive-footer-banner |
| MacroDock 41884c5 | src/Trends.tsx | 추세 하단 | trends-footer-banner |
| IronSet e659319 | src/History.tsx | 기록 하단 | history-footer-banner |
| RecallGrid 08cbae8 | App.tsx | 덱 목록 하단 | decks-footer-banner |
| BillCraft 2b11585 | src/Tabs.tsx | 보관함 문서 목록 하단 | archive-footer-banner |
| CuffLog 4f5c9ad | src/Settings.tsx | 설정 하단 | settings-only-npa-banner |
| LeafKeep 9bc149f | src/Journal.tsx | 일지 하단 | journal-footer-banner |
| PagePace 875a827 | src/Insights.tsx | 통계 하단 | stats-footer-banner |

## 검증과 인계

Node v24.23.0에서 아래 네 검사를 통과했다. 정적 서버에서 사이트맵 경로 381개 모두 HTTP 200을 확인했고, 약관 4개는 루트와 `/homepage` 양쪽에서 확인했다. 정책 232개와 랜딩 114개를 검사했다.

```sh
nvm use 24
export NEXT_PUBLIC_BASE_PATH=/homepage
npm run typecheck
npm run build
npm run verify:static
node scripts/verify-app-policies.mjs
```

병합·배포 후 운영 약관 URL을 확인한다. 스토어 제출 전 앱 결제 화면과 스토어 메타데이터의 약관·개인정보 링크, 현지 가격, 오퍼 적용, 실기기 광고 노출은 별도 검증 대상이다.
