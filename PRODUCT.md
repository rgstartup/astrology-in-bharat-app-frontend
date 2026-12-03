# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary users are people seeking personalized astrological consultations and professional astrologers offering them. Users browse astrologer listings, book chat/voice/video consultations, and buy astrology products. Astrologers manage profiles, schedules, and earnings through a dedicated consultation terminal.

## Product Purpose

Connect users with verified professional astrologers for personalized consultations (chat, voice, and video calls) and astrological products (birthstones, yantras, books), in one comprehensive platform comparable to AstroTalk. Success means a completed consultation or order with a verified astrologer.

## Positioning

A single platform that combines real-time astrologer consultations (chat, voice, video) with an e-commerce store for astrology products — a neighboring product would have to truthfully copy both the live consultation layer and the product checkout to match it.

## Operating Context

Web platform accessed through browsers. Real-time communication (chat, voice, video) between users and astrologers, secure payment processing for consultations and products, email/Google authentication with verification, user dashboards for bookings and order history, and astrologer dashboards for profiles, schedules, and earnings.

Active portals (after the 2026-11-27 archive of admin, agent, and commerce):
- `client` (port 3000) — Consumer web portal & client dashboard: astrology engine (kundli, matching, horoscopes, panchangam, muhurat), calculators, consultant marketplace, real-time chat/voice/video consultation, devotion & darshan, e-commerce shop, client dashboard (wallet, history, wishlist, profile).
- `expert` (port 3003) — Astrologer consultation terminal: onboarding & KYC, dynamic per-minute pricing, online/offline availability toggle, consultation workspace (chat/call/scheduler), financial desk (earnings ledger, withdrawals, bank accounts).

Both portals are localized with next-intl (English & Hindi).

## Capabilities and Constraints

Confirmed functionality:
- Astrologer listings with filtering by expertise, ratings, and experience
- Real-time chat, voice call, and video call consultations
- E-commerce for astrology products with secure payment gateways
- User dashboard: bookings, consultation history, order tracking
- Astrologer panel: profiles, schedules, earnings
- Auth: email/password with email verification, or Google login

Confirmed technical constraints:
- Frontend is a pnpm v12 / Turborepo monorepo (`apps/*` + `packages/*`) under `frontend/`.
- Active apps use Next.js 16.3.7, React 19.3.0, TypeScript (per docs: 5.8).
- Styling: Mantine (`aibTheme` / `aibCssVariablesResolver` from `@repo/design/themes/aib`) + CSS Modules (`*.module.css`) for components, Tailwind CSS v4 as a minimal layout/utility layer, CSS variables for design tokens; `cn()` from `@repo/design/lib/utils` for class composition. No new shadcn/ui components; legacy shadcn/ui migrated incrementally.
- Data fetching: `@repo/safe-fetch` (`apiV2`, `[data, error]` tuples); server state via TanStack React Query; client UI state via Zustand.
- Internationalization: next-intl with cookie-based locale persistence; routes wrapped in `[locale]`.
- Navigation primitives imported from `@/i18n/navigation`, not `next/link` or `next/navigation`.
- `"use client"` at top of interactive components; `"use server"` at top of server action files (`src/actions/*`).
- `params` and `searchParams` are promises in Next.js 16 and must be awaited; `cookies()` and `headers()` are async.
- No `any` in new or touched code (TypeScript strict).
- Waterfall early returns for render branching; no nested ternaries.
- Feature-based architecture: feature modules under `src/features/<feature>/`; shared UI in `@repo/ui`; shared lib in `@repo/lib`; shared routes in `@repo/routes`.

Undecided: none confirmed beyond the documented feature set.

## Brand Commitments

Name: "Astrology in Bharat". Positioning comparable to AstroTalk. No additional voice, assets, or identity constraints were explicitly made binding in the repository.

## Evidence on Hand

- `frontend/README.md` — features, user flows, stack (Next.js 16, NestJS, TypeScript, TurboRepo, pnpm), app boundaries.
- `frontend/docs/architecture.md` — monorepo structure, app inventory (`client`, `expert` active; `admin`, `agent`, `commerce` archived 2026-11-27), shared packages, port allocation, styling architecture.
- `frontend/packages/design/src/themes/aib/design.md` — authoritative Astrology in Bharat design system (`aibTheme`).
- `design-system/astrology-in-bharat/MASTER.md` — global UI/UX design system master rules.
- `frontend/docs/design.md` — frontend design reference.
- `backend/docs/domain.md` — cross-cutting domain model.
No testimonials, case studies, press, or benchmarks were found in the repository; future work must not fabricate them.

## Product Principles

1. Consultations and product sales are one coherent platform, not separate products.
2. Astrologer verification underpins trust; every consultation path starts from a verified profile.
3. Real-time communication (chat, voice, video) is a core feature, not an add-on.
4. Web-first delivery; mobile web remains web unless a native adaptation is explicitly requested.

## Accessibility & Inclusion

No product-specific accessibility requirement was established in the repository.
