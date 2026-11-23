# SANDA — Corporate Website

SANDA의 디지털 서비스, 라이프스타일, 커머스, 교육, 숙박 사업을 소개하는 브랜드 홈페이지입니다.

## Design

- Dark cinematic hero with blue/purple aurora visuals
- Light company portfolio, selectable brand tiles, project detail stage
- About, process, contact and responsive navigation
- All portfolio cards show **real operating vs. in-development status** (not fabricated traction statistics)
- Reference: [flex.team](https://flex.team/) for layout direction, with original SANDA styling

## Stack

- Next.js 16 (App Router), React 19, TypeScript, CSS, Lucide
- No database or server environment variables required

## Development

```bash
npm install
npm run dev
```

Visit http://localhost:3000

```bash
npm run typecheck
npm run build
```

## Content

Edit **`lib/portfolio.ts`** for business descriptions, status labels, external service links and the public contact address.

The product art in the portfolio is **CSS/HTML illustration**, not actual in-app screenshots. Replace with brand-owned assets when available.

## Legal / contact details

SANDA is presented as the brand name; do not add unverified corporation registration data, registered-office addresses or representative names. The contact email currently routes to the existing Linkmarry operations mailbox as a placeholder; confirm an official SANDA mailbox before public launch.

## Deploy

Import `highland-kr/homepage` in Vercel (Next.js preset), deploy the `main` branch, then attach the confirmed SANDA domain. Do not use placeholder URLs for the live public contact or corporate registration details.
