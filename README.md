# SANDA INC · 주식회사 산다

SANDA INC 공식 기업 홈페이지. 회사소개, 사업영역, 브랜드 소개, 전자공고, 제휴 문의로 구성합니다.

- 운영 저장소: https://github.com/sanda-kr/homepage
- 공개 홈페이지: https://sanda-kr.github.io/homepage/
- 공식 문의: official.sanda.kr@gmail.com
- 배포: GitHub Actions → GitHub Pages

## 개발

Node.js 22를 사용합니다. 의존성은 `package-lock.json`으로 고정합니다.

```bash
npm ci
npm run dev
```

로컬 개발 주소는 실행 로그에서 확인합니다. GitHub Pages 경로까지 확인하려면 아래 정적 검증을 사용합니다.

## 정적 빌드와 검증

```bash
npm run typecheck
NEXT_PUBLIC_BASE_PATH=/homepage npm run build
NEXT_PUBLIC_BASE_PATH=/homepage npm run verify:static
npm run preview:pages
```

`build`는 Next.js 정적 내보내기 결과를 `out/`에 생성합니다. `postbuild`는 `.nojekyll`을 준비하고, `verify:static`은 모든 주요 페이지, 내부 링크·앵커·로컬 자산, 공식 이메일, canonical·Open Graph 메타데이터와 공유 이미지 파일을 확인합니다. 프리뷰 서버의 포트와 URL은 실행 로그를 따릅니다.

현재 사이트는 정적 웹사이트입니다. 문의 버튼은 사용자의 이메일 앱을 열며, 서버에서 이메일을 발송하거나 문의를 저장하지 않습니다.

## 배포 흐름

Pull request에는 `Validate website`가 실행됩니다. `main` 변경 시 `Deploy GitHub Pages`가 설치, 타입 검사, 정적 빌드, 산출물 검증을 통과한 뒤 Pages에 배포합니다. 저장소의 Pages source는 **GitHub Actions**입니다.

`NEXT_PUBLIC_BASE_PATH`는 Pages 워크플로의 설정 출력을 사용합니다. 공개 이미지와 파일 경로는 `assetPath()`, canonical과 공유 URL은 `absoluteUrl()`로 생성합니다. 새 페이지를 만들 때 sitemap과 검증 대상도 함께 갱신합니다.

`vercel.json`은 이 저장소의 자동 Git 배포를 비활성화합니다. Vercel 프로젝트를 삭제하거나 연결을 해제하는 설정은 아닙니다. 이 홈페이지의 공개 배포는 GitHub Pages를 사용합니다.

## 내용과 디자인 유지보수

| 파일 | 역할 |
| --- | --- |
| `lib/site.ts` | 확정된 회사명, 법인명, 연락처, 공개 주소 |
| `lib/portfolio.ts` | 사업영역, 브랜드 목록, 공개 상태, 공식 외부 링크 |
| `lib/brand-stories.ts` | 브랜드 상세 소개 |
| `app/notices/page.tsx` | 실제 전자공고 데이터와 공고 화면 |
| `components/SiteHeader.tsx`, `SiteFooter.tsx` | 공통 기업 메뉴와 법인 정보 |
| `app/globals.css` | 타이포그래피, 컬러, 반응형 레이아웃 |
| `docs/brand-and-content.md` | 기업 표기와 콘텐츠 기준 |

공개 서비스와 준비 중인 프로젝트를 구분하고, 확정되지 않은 브랜드명이나 실적 수치를 공식 정보로 게시하지 않습니다. 전자공고에는 실제 승인된 공고만 게시합니다. 상세한 검수 기준은 [릴리스 체크리스트](docs/release-checklist.md)를 참고하세요.

## 주요 경로

`/` · `/about/` · `/business/` · `/contact/` · `/notices/`

브랜드 상세: `/projects/linkmarry/`, `/projects/highland/`, `/projects/mimo/`, `/projects/commerce/`, `/projects/education/`, `/projects/stay/`, `/projects/newzip/`, `/projects/media/`, `/projects/damsojeong/`, `/projects/mandeulbom/`, `/projects/routeone/`, `/projects/zipnote/`.

`/projects/commerce/`는 SANDA Connect 공동구매·유통 사업의 준비 중인 서비스 소개이며 사이트맵에 포함합니다. 같은 이름의 숙소 일정·청소 관리 도구가 보관 대상이며 공개 목록에 포함하지 않습니다. 앞선 공동구매 보관 오해는 [정정 기록](docs/archive/sanda-connect.md)에 남겼습니다.

사업 목록 동기화 기준: [공개 포트폴리오 관리](docs/portfolio-sync.md).

서버 API, 결제, 예약, 회원 가입 기능은 이 기업 홈페이지의 범위에 포함되지 않습니다. 개별 서비스로 이동하는 외부 링크는 새 창으로 열림을 명시합니다.
