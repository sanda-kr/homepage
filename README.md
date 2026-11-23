# SANDA — Product & Experience Studio

SANDA의 여섯 사업과 실제 제품을 소개하는 Next.js 16 기반 기업 브랜드 홈페이지입니다.

## Features

- Dark cinematic hero, responsive portfolio selector, editorial about/contact sections
- Six standalone brand story routes under /projects/{slug}
- Owned HIGHLAND imagery, official Linkmarry product imagery and a real SANDA Commerce development preview
- Operating/preparing statuses shown transparently; never pretend typography is a product screenshot
- Open Graph artwork per brand, sitemap, robots, accessible navigation and 404

## Local development

Run npm install, npm run typecheck, npm run build, then npm run dev.

## Service sources

| Brand | Artwork and link | State |
| --- | --- | --- |
| Linkmarry | Product images from the official site; linkmarry.com | Operating |
| HIGHLAND | Source-owned brand images and monogram from highland-frontend; restricted preview link | Preparing |
| MIMO | Typographic identity, not a product screenshot; no public URL | Development |
| SANDA Commerce | Live Vercel development preview; no actual checkout | Development |
| SANDA Education | Typographic identity; creator-published Inflearn course link | Operating |
| SANDA Stay | Typographic identity, not a property photograph; booking link pending | Operating |

Project links and status live in lib/portfolio.ts. Brand storytelling lives in lib/brand-stories.ts.
Product visuals live in components/ProjectArtwork.tsx.

## Deployment

GitHub highland-kr/homepage main deploys to Vercel team highland4 project sanda-homepage.
Current canonical staging URL is https://sanda-homepage-tau.vercel.app/ (protected by Vercel authentication).
Update metadataBase, canonical and sitemap after connecting the final official domain.

## Launch readiness

Review docs/release-checklist.md. The SANDA name is used as a brand; do not add unverified
incorporation data, registered office, or representative details. The contact mail is currently
a temporary existing Linkmarry operations mailbox.
Commercial production use requires checking Vercel plan eligibility; no paid-plan change is automatic.

GitHub Actions remains manual-only because automatic runs in this private repository currently fail before step execution, with no allocated runner. Vercel's successful production build is the deployed quality gate until runner access is restored.
