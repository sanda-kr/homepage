# 앱 정책 페이지·통합 고객센터·디스코드 연동 (2026-12-18)

## 대표 원문

> 이거 홈페이지에 앱 정책 페이지나 그런거 추가하다 말았잖아 이거 앱 정책 페이지 만들고 고객센터 만들고 멀티오케스트레이션에 컴터 유즈 써서 통합 고객센터에 버그리포트나 그런거 다 셋업하고 디코안에 오류나 정보 이런거 보내지도록 해줘

2026-12-19 추가: "Revloom, 포즈컷, Hushmark, Nuvipet은 이 맥에 소스가 없어서 정책을 쓰지 않았습니다. 근거 없이 쓰면 이거도 로컬이랑 셋업하고 ㄱㄱ"

## 목표

1. 홈페이지 `/apps/` 쇼케이스에 올라간 앱 중 소스를 확인할 수 있는 앱의 안내·이용약관·개인정보 처리방침 페이지를 만든다. MiliLife 앱 안에 이미 `/apps/mililife/{,terms/,privacy/}` 링크가 있으나 운영 주소가 404다.
2. 통합 고객센터 `/support/`를 만든다. 앱별 자주 묻는 질문, 정책 링크, 버그 신고·문의 양식을 둔다.
3. 고객센터 양식 제출을 회사 디스코드의 고객센터 채널로 전달한다. 사내 서비스가 오류·운영 정보를 같은 디스코드로 보낼 수 있는 인증 엔드포인트를 둔다.

## 범위와 경계

- 정책 문구는 실제 소스에서 확인한 데이터 처리만 쓴다. 소스가 이 맥에 없는 Revloom·포즈컷·Hushmark·Nuvipet은 정책 페이지를 만들지 않고 미확인으로 남긴다.
- 고객센터 양식은 회신 이메일·전화번호를 받지 않는다(PRODUCT-OPERATIONS ‘사용자 개인 정보 없이 오류 코드·버전·재현 조건’). 본문의 이메일·전화번호 형태는 서버에서 가린다. 1:1 회신이 필요한 문의는 공식 이메일로 안내한다.
- 디스코드 웹훅 URL과 내부 알림 토큰은 저장소·문서·로그에 남기지 않는다.
- 유료 플랜·도메인 구매 없음. 앱 바이너리 변경·빌드 없음(SocialLens 빌드 금지 유지, Somnilo 무인터넷 유지).

## 완료 조건

- 운영 홈페이지에서 신규 앱 안내·약관·개인정보 페이지와 `/support/`가 200이다. `verify:static`이 통과한다.
- 고객센터에서 보낸 시험 신고가 디스코드 채널에 도착한 것을 화면으로 확인한다.
- 내부 알림 엔드포인트가 토큰 없이 401, 토큰으로 디스코드 전달에 성공한다.

## 배정

- 정책 근거 조사: Orca 작업자(Cursor). Antigravity 두 그룹·Codex 0%, Cursor 100% (16:0x 확인).
- 디스코드 채널·웹훅 설정: Orca 작업자 + `orca computer`(컴퓨터 유즈).
- 홈페이지·중계 서버 구현과 통합 검증: 조정자(Claude Opus 5.5).

## 진행 기록

- 첫 행동: 운영 주소 404 확인 완료. 작업자 배정.
- 정책 근거: Cursor 작업자가 실제 호출에서 무료 한도 초과로 거절(표시 100%와 불일치) → 같은 Task를 Claude 작업자로 재시도해 완료. 근거 파일은 조정자 scratchpad `policy-facts.json`(앱별 파일:줄 근거).
- SocialLens 정책은 보류: 저장소 초안이 '공개 URL 게시는 대표 결정 후', 브랜드명 가칭.
- 중계 서버: `sanda-kr/sanda-support`(비공개) `370e1b0`, 시험 7/7. Vercel 대시보드 가져오기에서 배포 직전 회사 메일 6자리 본인 확인 요구로 대기. CLI 기기 로그인도 같은 확인을 요구해 취소.
- 디스코드: 맥 화면 잠금(`screen_locked`)으로 컴퓨터 유즈 작업자 대기. 변경 없음.
- 홈페이지: 브랜치 `support-center-20261218`, typecheck·build·verify:static(47 경로) 통과, 390/1280 화면 확인.
- 다음 한 가지: 잠금 해제 후 디스코드 작업자 continue → 웹훅 3개를 Vercel 환경변수에 넣고 배포 → 시험 신고 → 홈페이지 PR 병합.
- 2026-12-19 추가 요청: 소스 위치 확인. 포즈컷=`sanda-fourcut` `design/fourcut-studio-20261217`(`1e853ce`, 앱 이름 포즈컷, ID kr.sanda.fourcut), Hushmark=`sanda-noise` `dot/noise-foreground-capture`(`97cacb9`), Nuvipet=`sanda-pet` `main`(`4b83d71`). 두 저장소를 이 맥 `~/Desktop/sanda/`에 클론. Revloom은 회사·개인 GitHub, 이 맥, ops 문서 어디에도 소스 없음 → 보류.
- 배정(12-19): Antigravity 두 그룹 weekly 0%, Codex 0%, Cursor는 12-28까지 실제 거절 기록 → Claude 작업자로 근거 조사.
- 12-19 근거 조사 완료(Claude 작업자 `ctx_682d112d1f71`, 결과 scratchpad `policy-facts-2.json`). `lib/app-policies.ts`에 posecut·hushmark·nuvipet 추가, 쇼케이스 카드에 안내 링크, verify-static 경로 추가. typecheck·build(basePath /homepage)·verify:static(56 경로) 통과.
- 발견: 포즈컷 앱 안 링크는 `/apps/sanda-fourcut/{,terms/,privacy/}`를 가리킴(기존 산다네컷 페이지, 200). Hushmark는 앱 안 삭제 기능 없음(정책에 '앱 삭제로 지움'으로 명시), Hushmark·Nuvipet은 앱 안 지원·정책 링크 없음. Nuvipet 앱 ID가 개발용(`kr.sanda.nuvipetdev.*`), README 미완료에 brand clearance.
- 디스코드: 첫 작업자는 창이 다른 Space에 있어 `background_unavailable`로 종료(변경 없음). 대표가 창을 옮기기로 함 → 같은 Task를 `ctx_382294c7e427`로 재시도, `--restore-window` 금지.
- 12-19 디스코드: 재시도 작업자 `ctx_382294c7e427`가 SANDA Inc 서버에 비공개 카테고리 `고객센터`와 채널 `버그-오류`(1583532232130429090), `문의-의견`(1583532434597748746), `운영-알림`(1583532459742593024), 웹훅 3개 생성. 값은 `~/.config/sanda-support/`(600)에만 저장, 형식 검사 통과.
- 12-19 Vercel: 12-18 시도에서 프로젝트 `sanda-support`가 이미 만들어져 있었음(본인 확인 대화상자 이후). 환경변수 3개를 Secret·Production으로 추가. 첫 배포는 커밋 작성자가 개인 Git 설정이라 Hobby 플랜에서 Blocked → 작성자를 회사 계정으로 고쳐 다시 푸시(sanda-support `1dbf249`). 같은 이유로 홈페이지 커밋도 `f23e435`로 고침.
- 검증: `/api/health` 200(bugs·feedback·ops·notify 모두 true), CORS는 github.io만 허용(다른 출처 403), `/api/notify`는 토큰 없음·틀림 401·올바른 토큰 200, 허니팟은 전달 없이 200. 시험 신고 R-20261219-81158B(버그-오류), R-20261219-A525DD(문의-의견), 운영 알림 1건이 Discord `wait=true` 응답 200으로 전달됨. 운영 주소 `/support/` 양식에서 보낸 R-20261219-0F3465도 접수.
- PR #10 병합(`15c88b8`), GitHub Pages 배포 성공. 운영 주소 `/support/`와 mililife·rowdoro·somnilo·posecut·hushmark·nuvipet의 안내·약관·처리방침 18쪽이 200.
- 미검증: Discord 화면에서 이메일·전화번호 가림 육안 확인(맥 화면 잠금으로 중단, 단위 시험으로만 확인).
- 남은 결정: Revloom 소스 위치, SocialLens 정책 공개 여부, 앱 안 '문제 신고' 링크(앱 빌드 필요), Hushmark 앱 안 삭제 기능.
