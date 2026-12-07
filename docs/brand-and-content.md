# SANDA INC — Brand and content

## Approved identity

The company name was confirmed by the owner on 2026-12-03.

- English company name: **SANDA INC**
- Korean company name: **주식회사 산다**
- Corporate contact: **official.sanda.kr@gmail.com**
- Website: **https://sanda-kr.github.io/homepage/**
- Hosting: GitHub Pages

Use the shared constants in `lib/site.ts` for company identity, contact links, and site URL. The `SANDA.` graphic wordmark may remain a visual treatment; legal/company text uses the approved name. Do not substitute `SANDA Co., Ltd.` or a different Korean legal name.

## Business architecture

The company website presents three core areas. These are communication categories, not claims of separately incorporated subsidiaries or legally registered operating divisions.

| Core area | Focus | Brands |
| --- | --- | --- |
| 디지털 제품·플랫폼 | Software, SaaS, AI services, and online platforms | Linkmarry, HIGHLAND, MIMO, 담소정, 만들봄, RouteOne, 집노트 |
| 커머스·유통 | Product curation, online distribution and group buying | SANDA Connect |
| 교육·콘텐츠 | Software education, digital magazine and video content | SANDA Education, NEWZIP, SANDA Media |

SANDA Stay remains a related lifestyle project with its existing detail URL. It is not counted as a confirmed operating hospitality business. RouteOne now introduces the personal-data masking SDK verified in its public production page. SANDA Connect is the preparation-stage commerce business. The owner's 2026-12-07 clarification identifies the separate, unused hospitality tool as the archival target; it is excluded from the public portfolio.

## Data model

`lib/portfolio.ts` exports:

- `PortfolioCategory`: `digital`, `commerce`, `education`, or `lifestyle`.
- `businessAreas`: the three core areas, with `id`, `name`, `english`, `description`, `focus`, and `brandIds`.
- `portfolio`: the twelve public brand/project records. Existing route IDs, including the indexable commerce introduction, are preserved.
- `CONTACT_EMAIL`: re-exported from `lib/site.ts` for compatibility.

Each portfolio record retains the existing fields and adds `shortName` (Korean display name), `summary` (short description), and `division` (primary business category). `categories` follows that division so visitors can filter brands by business area without duplicate or ambiguous grouping.

The internal `status` enum remains `live | building` for compatibility. Show `statusLabel` in the interface; it gives more precise public context.

| Route ID | Public name | Public state |
| --- | --- | --- |
| `linkmarry` | Linkmarry · 링크메리 | 서비스 공개 |
| `highland` | HIGHLAND · 하이랜드 | 출시 준비 중 |
| `mimo` | MIMO · 미모 | 무료 대화 카드·체험 안내 공개 |
| `commerce` | SANDA Connect · 커머스·유통 | 준비 중 |
| `education` | SANDA Education | 콘텐츠 공개 |
| `stay` | SANDA Stay | 프로젝트 소개 |
| `newzip` | NEWZIP · 뉴집 | 콘텐츠 운영 중 |
| `media` | SANDA Media | 채널 운영 중 |
| `damsojeong` | 담소정 | 무료 체험 공개 · 유료 준비 중 |
| `mandeulbom` | 만들봄 | 무료 영상 체험 공개 · 유료 준비 중 |
| `routeone` | RouteOne | 개인정보 마스킹 체험·기업 도입 안내 공개 |
| `zipnote` | 집노트 | 공개 리포트·단지 분석 체험 |

The `commerce` route and SANDA Connect public name are retained with the business listing and sitemap entry. Keep the scope broad enough for different product categories and online distribution models. SANDA Mall is a development channel, not an additional public operating brand. The earlier mistaken archive is rescinded; see `docs/archive/sanda-connect.md`.

## Editorial rules

- Preserve the established dark/violet visual identity and the main message: “일상의 중요한 순간을 더 쉽고, 더 특별하게.”
- Explain the company through its business areas and services rather than unverified growth statistics.
- Use specific Korean descriptions and consistent professional sentence endings.
- Explain preparation/development stages where relevant. Do not present an unreleased product as publicly available.
- Do not claim top-100 ranking, company scale, customer counts, awards, investors, financial performance, operating dates, or asset ownership without verified evidence.
- Do not publish personal home addresses, family relationships, shareholding details, registration numbers, or representative information from private discussion.
- Do not turn product illustration notes into prominent customer-facing disclaimers. Product stages should remain clear without exposing internal implementation commentary.
- MIMO is an interactive relationship experience, not a medical, psychological, or fortune-telling service.
- Current corporate notices remain empty until a real approved notice is supplied. Do not fabricate incorporation, shareholder meeting, dividend, or financial notices.
- A website notice section does not itself establish the company's legal notice method. Avoid implying that any registration or articles amendment has been completed by this website update.

## Links and contact

Public links include the six confirmed product sites, the existing Inflearn course and the HIGHLAND premium-dating guide. Product sites use their confirmed production domains; corporate hosting remains GitHub Pages. Check availability during release verification. Remove protected Vercel development URLs from public brand links and embedded product previews.

Unreleased products should lead to their brand detail page or a clearly labeled email contact. Contact interactions open the visitor's email client; no unsupported form submission or success message should imply a message was sent.

Useful email subject prefixes:

- `[SANDA INC] 사업 제휴 문의`
- `[SANDA INC] 상품 공급 및 공동구매 문의`
- `[SANDA INC] 교육·콘텐츠 협업 문의`

## Future updates

Update a brand's label and external link only after its release status is confirmed. Add company registration details when the owner provides the final public details. Add real notices as approved content; preserve their original dates and document identity. New services can be assigned to an existing business area without changing current detail URLs.
