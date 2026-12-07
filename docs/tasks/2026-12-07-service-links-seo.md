# 서비스 연결 및 검색 진입 개선 — 2026-12-07

## 목적과 승인

대표가 SANDA Ops 정보와 Vercel 실제 배포를 바탕으로 회사 홈페이지에 서비스를 연결하고 각 서비스 SEO를 개선하도록 요청했다. 기존 공개 홈페이지의 가역적인 소개·링크·검색 설정 수정을 진행한다.

## 범위와 첫 행동

1. 기존 portfolio와 브랜드 상세, 배포·검증 문서를 읽고 운영 주소를 대조한다.
2. 현재 배포된 서비스의 정확한 브랜드와 기능을 확인한다. 집노트를 추가하고 숙소 운영 Connect는 내부 도구로 분리한다.
3. RouteOne·MIMO·집노트의 현재 배포 주소를 연결하고 제목·설명·canonical·구조화 데이터·사이트맵과 내부 링크를 검토한다.
4. 현재 공개 기능과 출시 준비 상태를 구분한다. 비공개 Ops 운영 정보·매출·자격정보는 공개하지 않는다.

## 완료 조건

- 공개 서비스 6개의 실제 대표 주소가 회사 홈페이지에서 접근 가능하다.
- 기존 시각 디자인과 반응형을 유지하고 브랜드 상세 설명·검색 메타·sitemap이 일치한다.
- 타입 검사와 기존 정적 빌드/검증을 통과한다.
- 변경·근거·검증과 후속 작업을 기록한다. 순위·색인은 별도 관측이며 1위를 보장하지 않는다.

## 확인된 배포

- Linkmarry: https://www.linkmarry.com/
- 집노트: https://zipnote-alpha.vercel.app/
- MIMO: https://mino-frontend-psi.vercel.app/ (production branch vercel-release)
- 담소정: https://damsojeong.vercel.app/
- RouteOne: https://routeone-theta.vercel.app/ (현재 공개 방향은 개인정보 마스킹 SDK; 최신 코드 확인 필요)
- 만들봄: https://mandeulbom.vercel.app/ (현재 production 사진·자막 영상, AI 드라마 개편과 분리)
- Connect: https://connect-fawn-five.vercel.app/ (로그인 필요 민박 운영 관리 도구)
- 회사 홈페이지: https://sanda-kr.github.io/homepage/ (GitHub Pages)

## 진행 기록

- 조정자: /root, 홈페이지 담당 배정 전 계획 저장.
- 다음 행동: 담당자가 홈페이지와 확인된 서비스 소스·응답을 검토하고 링크 및 SEO 내용을 구현한다.

### 당시 보관 처리 — 대상 오해로 이후 취소

- 작업자는 대표의 Connect 보관 지시를 공동구매 사업에 대한 지시로 잘못 해석했다. 그 결과 활성 포트폴리오·사업영역·문의 분류에서 공동구매를 제거하고 `/projects/commerce/`를 noindex 보관 안내로 변경했다.
- 대표가 보관 대상은 사용하지 않는 숙소 일정·청소 관리 Connect이며 공동구매 SANDA Connect는 보관 대상이 아니라고 정정했다. 공동구매 소개와 검색 허용 상태를 복구하며, 위 보관 처리는 현재 운영 기준이 아니다.
- 숙소 Connect는 공개 목록에 추가하지 않는다. 여섯 서비스 연결과 SEO 개선은 유지한다.
- 기록: [보관 대상 정정](../archive/sanda-connect.md) · [복구 작업](2026-12-07-connect-archive-correction.md).

### 구현

- 공개 서비스 6개의 바로가기를 최초 HTML에서 제공하며, 기존 교육 링크와 확인된 하이랜드 소개팅 가이드를 유지한다.
- 집노트 브랜드 상세·공유 이미지·사이트맵을 추가했다. RouteOne은 실제 공개된 개인정보 마스킹 SDK 방향으로 소개를 갱신했다.
- 미모 무료 대화 카드, 담소정 무료 만세력·리포트 견본을 실제 공개 응답과 맞췄다. 만들봄 미병합 AI 드라마 개편을 운영 기능으로 표시하지 않는다.
- 각 브랜드의 검색 의도와 이름을 포함하는 title, WebPage·BreadcrumbList 구조화 데이터를 추가했다.
- 첫 확인: 2026-12-07 익명 HTTP 응답에서 6개 공개 서비스와 하이랜드 가이드 200, 숙소 Connect는 로그인 이동 확인.

## 검증

- `npm ci --no-audit --no-fund`: 성공. 실행 환경 Node 24.22.3으로 프로젝트의 Node 22.x 요구에 대한 경고는 있었으며, 저장소 CI는 기존 Node 22 설정을 유지한다.
- `npm run typecheck`: 성공.
- `NEXT_PUBLIC_BASE_PATH=/homepage npm run build`: 성공, 33개 정적 산출물 생성.
- `NEXT_PUBLIC_BASE_PATH=/homepage npm run verify:static`: 성공. 색인 대상 16경로, HTML 20개, 공유 이미지 참조 16개, 내부 링크·자산·canonical·OG 확인.
- 이전 변경 당시 검증기는 홈 최초 HTML의 공개 서비스 6개 링크와 숙소 Connect 비노출, 잘못 보관한 공동구매 경로의 noindex·sitemap 제외를 확인했다. 정정 작업에서는 공동구매 정상 소개·검색 허용·sitemap 포함을 확인하도록 갱신한다.
- 로컬 Chromium 실행 파일이 제공되지 않아 브라우저 화면 검수는 수행하지 못했다. 정적 링크·메타와 빌드는 검증 완료이며 실제 Pages 배포 결과는 조정자가 확인한다.

## 이어받을 지점

- 위치: `/workspace/scratch/16acca3a7519/homepage`
- 담당: `/root/homepage_implementation`
- 다음: 조정자가 검증된 변경을 원격 저장소에 반영하고 GitHub Pages 배포와 공개 응답을 확인한다.
- 검색 색인과 순위 변화는 배포 검증과 별도로 측정한다. 현재 검색 1위를 달성했다고 보고하지 않는다.
