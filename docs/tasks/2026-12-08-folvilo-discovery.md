# Folvilo 공개 서비스 발견 경로 추가 — 2026-12-08

## 목표·범위·첫 행동

SANDA의 공개 홈페이지에서 현재 무료 공개 중인 Folvilo로 이어지는 경로가 빠져 있다. 최신 main과 공개 제품 설명을 읽고 회사 portfolio·브랜드 이야기·공통 아트·아이콘에 Folvilo만 추가한다. 실제 서비스 주소 https://folvilo.vercel.app/ 를 초기 HTML의 서비스 바로가기에서 발견할 수 있어야 한다.

수정 대상: lib/portfolio.ts, lib/brand-stories.ts, components/BrandGlyph.tsx, components/ProjectArtwork.tsx, scripts/verify-static.mjs와 이 작업 기록. 기존 검증기는 등록된 공식 서비스만 Vercel 주소로 허용하므로 Folvilo 공식 주소와 새 브랜드 경로를 기존 목록에 추가한다. 검증 로직을 완화하거나 새 테스트를 별도로 만들지 않는다. 기존 브랜드·가격·출시 상태·MINO 주소는 변경하지 않는다. 파일 도구 전체의 무제한 지원이나 모든 형식의 원본 보존을 보장하지 않고 공개 제품에서 확인한 설명만 사용한다.

## 완료 조건

- Folvilo가 디지털 사업·브랜드 소개·공식 서비스 링크에 들어간다.
- 브랜드 이야기 누락으로 소개 페이지가404가 되거나 SANDA Stay 아트가 출력되지 않는다.
- 가능한 기존 build를 실행하고 생성된 홈/소개 HTML·사이트맵·메타·링크를 확인한다. 검증 범위·제약을 기록한다.
- 최신 main 기반 브랜치/PR에 변경을 보존하고 root가 검토 후 병합한다.

## 인계

담당 /root/linkmarry_audit. /workspace/scratch/d5fcce76cb4d/homepage 작업 폴더. 운영 본부 문서는 root가 관리하므로 수정하지 않는다. 저장소의 재귀 tree에서 AGENTS.md·CLAUDE.md는 관측되지 않았다. 단계별 완료와 검증 근거는 여기에 기록한다.

## 구현과 검증 계획

기준 main은 5d44dca1ef9602a3ae094bcd4349566c2c1c4541, tree b21da430f4be99dcb802b065d787319af2920861이다. Folvilo 공식 README와 공개 한국어 홈을 확인해 실제 무료 도구와 이용 안내 범위만 소개한다. 도구 개수·실적·운영 계정·내부 지표는 새 공개 문구에 넣지 않는다.

portfolio의 새 항목은 기존 ServiceDirectory를 통해 홈 초기 HTML의 직접 링크로 나오고, 기존 정적 경로·사이트맵·OG 생성에 포함된다. brand story를 함께 추가해 상세 페이지404를 방지하고, 기존 공통 아트 분기에 Folvilo를 추가해 Stay 이미지로 떨어지지 않도록 한다. 아이콘은 기존 lucide-react의 FileText를 사용한다.

로컬은 필요한 텍스트 snapshot이다. 새 의존성 없이 데이터와 변경 범위를 확인하고, 기존 GitHub Actions의 Node22 npm ci·typecheck·Next 정적 build·verify:static 게이트에서 실제 전체 소스와 산출물 검증을 받는다. 검증기는 새 Folvilo 경로·홈 초기HTML 공식링크·사이트맵·내부링크·메타·공유이미지까지 확인한다.

상태: 수정 완료, 로컬 확인 및 원격 PR/CI 검증 대기.

## 로컬 확인

2026-12-08 공개 https://folvilo.vercel.app/ko/ 는200이며 무료·가입 없이 이용하는 파일 도구 화면과 안내를 확인했다. Node24의 TypeScript 직접 실행으로 portfolio 13개와 각 story 존재, Folvilo 공식링크·digital분류·공개상태·공통아트·아이콘 연결을 확인했다. 기존12개 portfolio 전체와 기존 story 전체는 원본과 deep equality로 일치하며 MIMO 주소도 그대로다. 전체 앱 빌드는 아래 원격CI 결과로 확인하며 로컬 snapshot 검사와 혼동하지 않는다.
