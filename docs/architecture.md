# Frontend Architecture — Astrology in Bharat

> **Document Version:** 2.1.0  
> **Last Updated:** 2026-11-24  
> **Scope:** Monorepo Architecture, Next.js Applications (`apps/*`), Shared Workspace Packages (`packages/*`), Routing, Internationalization, State Boundaries, and Frontend Styling Architecture.

---

## 1. High-Level Frontend Overview

The frontend layer is organized as a **Turborepo** monorepo managed with **pnpm workspaces**. It delivers 5 distinct web portals targeting specific user roles, backed by shared TypeScript packages.

```mermaid
flowchart TD
    subgraph Portals["Client Portals & Applications (apps/*)"]
        APP_CLIENT["client (:3000)\nConsumer Web Portal & Dashboard\nNext.js 16 + React 19"]
        APP_ADMIN["admin (:3001)\nOperations & Platform Control\nNext.js 16 + React 19"]
        APP_EXPERT["expert (:3003)\nAstrologer Consultation Terminal\nNext.js 16 + React 19"]
        APP_COMMERCE["commerce (:3004)\nMerchant / Vendor Dashboard\nNext.js 16 + React 19"]
        APP_AGENT["agent (:8000)\nRegional Affiliate Portal\nNext.js 16 + React 19"]
    end

    subgraph SharedPackages["Shared Packages (packages/* / @repo/*)"]
        PKG_UI["@repo/ui\n(Shared component library\nMantine + CSS Modules)"]
        PKG_ROUTES["@repo/routes\n(Central PATHS & URL builders)"]
        PKG_SAFE["@repo/safe-fetch\n(Result tuple fetch client)"]
        PKG_LIB["@repo/lib\n(Shared DTO types, enums, utils)"]
        PKG_TS["@repo/typescript-config"]
        PKG_LINT["@repo/eslint-config"]
    end

    APP_CLIENT & APP_ADMIN & APP_EXPERT & APP_COMMERCE & APP_AGENT --> SharedPackages
```

---

## 2. Monorepo Structure & Tooling

- **Orchestration:** **Turborepo** (`turbo.json`) with pipeline caching for `build`, `dev`, `lint`, and `check-types`.
- **Package Manager:** **pnpm** (v12 workspaces).
- **Core Frameworks:** Next.js 16 / React 19 / TypeScript 5.8.
- **Styling:** **Mantine** component library + **CSS Modules** (`*.module.css`) for component styles, **Tailwind CSS v4** as a minimal layout/utility layer, CSS variables for design tokens, Lucide React iconography. Legacy shadcn/ui components remain until incrementally migrated.
- **Feature-Driven Page Architecture:** Routes in Next.js `src/app/` are thin shells that delegate immediately to co-located feature modules in `src/features/[feature]/` (containing all page-scoped components, hooks, state slices, and API services).

---

## 3. Applications Inventory (`apps/*`)

```
astrology-in-bharat-app-frontend/apps/
├── client/     # Port 3000: Consumer Web Portal & Client Dashboard
├── admin/      # Port 3001: Platform Management & Operations Control
├── expert/     # Port 3003: Astrologer Desktop & Real-time Consultation Terminal
├── commerce/   # Port 3004: Merchant / Vendor Portal
└── agent/      # Port 8000: Regional Agent / Affiliate Portal
```

### 3.1 `client` (Port 3000) — Consumer Web Platform
- **Role:** Primary public portal, astrology content engine, and authenticated user dashboard.
- **Core Modules:**
  - **Astrology Engine:** Kundli generation, Kundali matching (Gun Milan), Horoscopes, Hindu Calendar (Panchangam, Shubh Muhurat).
  - **Interactive Calculators:** Love compatibility, Mangal Dosha, Kaal Sarp Dosh, Life Path Numerology, Nakshatra Finder.
  - **Consultant Marketplace:** Search and filter verified Astrologers, Numerologists, Tarot Readers, Vastu Experts, and Pandits.
  - **Real-Time Consultation:** Live in-browser Chat terminal, Voice call interface, and Video sessions; the client timeline renders pause/resume session boundaries (`endedReason`) as event cards alongside mode-switch dividers.
  - **Devotion & Darshan:** Temple directory, Famous Places, Live Darshan streams, Online Puja booking.
  - **E-Commerce Shop:** Spiritual products catalog, shopping cart, and order tracking.
  - **Client Dashboard:** Wallet balance & recharge, consultation history, wishlist, profile settings.
  - **State Architecture:** State management stores reside strictly inside `apps/client/src/store/` (no TanStack Query; no shared package store dependencies).
  - **Internationalization:** Powered by `next-intl` (English & Hindi) with cookie-based locale persistence.

### 3.2 `expert` (Port 3003) — Astrologer Consultation Desk
- **Role:** Real-time consultation workspace for Astrologers, Pandits, and Spiritual Consultants.
- **Core Modules:**
  - **Onboarding & KYC:** Personal profile, bio, languages, introduction video upload (30–90 seconds), identity verification (Aadhar/PAN).
  - **Dynamic Pricing:** Per-minute rates for Chat, Audio Call, Video Call, and flat fees for written reports.
  - **Availability Toggle:** Instant Online/Offline presence toggle determining platform visibility.
  - **Consultation Workspace:** Live chat interface (`/dashboard/chat/[sessionId]`), incoming call console (`/dashboard/call/[id]`), appointment scheduler.
  - **Financial Desk:** Detailed earnings ledger, withdrawal requests, linked bank account management.

### 3.3 `admin` (Port 3001) — Executive Control Center
- **Role:** Backoffice platform management, financial audits, moderation, and RBAC control.
- **Core Modules:**
  - **KYC & Approvals:** Document verification desk for Astrologers and Agents with approve/reject workflow.
  - **Financial Operations:** Commission rules configuration, commission tiers, platform ledger audit, payout processing, refunds.
  - **Catalog Moderation:** Approving merchant products, Puja listings, and Mandir details.
  - **Consultation Oversight:** Live session monitor, dispute resolution, review moderation.
  - **User & Role Administration:** Account status management (active, blocked, suspended).

### 3.4 `commerce` (Port 3004) — Merchant Portal
- **Role:** Vendor shop and multi-variant inventory management.
- **Core Modules:**
  - **Product Catalog Management:** Multi-variant product creation (physical goods, digital reports, puja services).
  - **Inventory & Fulfillment:** SKU tracking, warehouse stock allocation, reserved stock oversight, dispatch tracking.
  - **Order Processing:** Order lifecycle management (pending, processing, shipped, delivered, cancelled).
  - **Merchant Wallet:** Settlement tracking for delivered orders and withdrawal management.

### 3.5 `agent` (Port 8000) — Regional Affiliate Portal
- **Role:** Regional affiliate manager dashboard.
- **Core Modules:**
  - **Affiliate Onboarding:** Registering and submitting KYC for managed experts and merchants.
  - **Listing Oversight:** Managing assigned astrologer profiles and merchant shop listings.
  - **Commission Tracking:** Real-time accounting of affiliate cuts from referred experts and clients.
  - **Payout Requests:** Bank account management and withdrawal claims.

---

## 4. Shared Packages (`packages/*`)

| Package | Purpose & Exports |
|---|---|
| `@repo/ui` | Reusable React UI component library (Buttons, Dialogs, Tables, Forms, Layout, Header, Footer). New shared components compose Mantine + CSS Modules. |
| `@repo/design` | Design tokens/themes, CSS variables, and shared styling utilities (`cn`, `@repo/design/lib/utils`). Hosts legacy shadcn/ui primitives until migrated. |
| `@repo/routes` | Central routing manifest (`PATHS`), cross-domain URL builder (`BASE_URLS`, `URLS`). |
| `@repo/safe-fetch` | Resilient fetch wrapper returning `[data, error]` tuples, managing timeouts, retries, and automatic JWT token refresh. |
| `@repo/store` | *(Legacy)* State stores are now strictly localized within their respective apps (e.g. `apps/client/src/store/`); `useLanguageStore` is being removed in favor of `next-intl`. |
| `@repo/lib` | Shared TypeScript interfaces, domain enums, media contracts, and common formatting utilities. |
| `@repo/typescript-config` | Standardized `tsconfig.json` configurations across all applications and packages. |
| `@repo/eslint-config` | Unified ESLint rules ensuring code style consistency across apps. |

---

## 5. Port Allocation & Environment Configuration

| App | Local Port | Protocol | Scope |
|---|---|---|---|
| **Client Web** | 3000 | HTTP | Consumer frontend & dashboard |
| **Admin Portal** | 3001 | HTTP | Operations control center |
| **Expert Portal** | 3003 | HTTP | Astrologer desktop terminal |
| **Commerce Portal** | 3004 | HTTP | Merchant & vendor management |
| **Agent Portal** | 8000 | HTTP | Regional affiliate dashboard |

---

## 6. Frontend Styling Architecture (Mantine + CSS Modules)

> **Status (2026-11-24):** policy adopted. Mantine dependency/theme provider setup is pending; this section describes the target architecture and applies to all new UI code now.

### 6.1 Priority order

1. **Mantine** components for UI primitives.
2. **CSS Modules** for component styling.
3. **Mantine theme + CSS variables** for design tokens.
4. **Tailwind** for minimal layout and utility styling.

### 6.2 Component library

- Mantine is the preferred component library for all new UI.
- No new shadcn/ui components or primitives.
- Prefer Mantine's built-ins before custom components: Modal/Drawer, Menu/Popover, Select/Autocomplete, DatePicker, Tooltip, Tabs, Notifications, inputs and form controls.
- Custom components compose Mantine rather than reimplement it.

### 6.3 Styling layers

| Layer | Role | Rules |
|---|---|---|
| **CSS Modules** | Primary component styling | Colocated `*.module.css`, semantic class names, CSS variables for tokens, no utility-like class names. |
| **Mantine theme** | Global tokens and component defaults | Theme values aligned with global CSS variables; customize internals via `classNames`/`styles`, pairing `classNames` with CSS Modules for substantial changes. |
| **Tailwind** | Minimal layout/utility layer | Page composition, Flex/Grid, responsive positioning, simple spacing/alignment, one-off utilities. No whole-component utility strings, no CSS Modules that merely mirror utilities, no unnecessary plugins. |

- Class composition stays on the existing `cn()` utility (`@repo/design/lib/utils`); no second class helper or styling runtime/CSS-in-JS library.
- Design tokens are centralized as CSS custom properties (colors, typography, spacing, radii, shadows); no repeated hardcoded values or arbitrary colors when a token exists.

### 6.4 Shared design system

- Shared reusable components live in `@repo/ui` / the shared design-system package, not duplicated per app.
- App-specific layouts and business logic stay in their app.
- Avoid abstraction for one-off components.

### 6.5 Incremental shadcn/ui migration

- No complete rewrite. Existing screens are not modified unnecessarily; unrelated components are not migrated inside another feature.
- New features use Mantine. Existing shadcn components stay until a substantial change justifies replacement.
- Preserve component APIs where practical; do not remove old dependencies/components until usage is verified and migration is explicit.
- Do not delete or move files as part of migration without explicit authorization.

### 6.6 Agent workflow

Full agent rules and examples: `../AGENTS.md` §14. Before UI changes: inspect the existing architecture, check for a Mantine component and existing shared components/tokens, prefer CSS Modules, use Tailwind only where it clearly helps, preserve behavior/visual consistency, verify responsive/accessibility, and run type/lint/build checks.

### 6.7 Constraints

- No new shadcn/ui components.
- No screen rewrites without an explicit migration requirement.
- No competing styling systems, duplicated Mantine functionality, or unnecessary CSS abstractions.
- No accessibility trade-offs for styling convenience.
- No file deletions/moves during migration without explicit authorization.
