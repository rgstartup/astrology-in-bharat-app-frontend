# Frontend Design & Engineering Patterns — Astrology in Bharat

> **Document Version:** 2.3.0  
> **Last Updated:** 2026-11-24  
> **Scope:** React Component Design & Decomposition, State Management (Zustand), UI Policies (Mantine + CSS Modules; shadcn/ui legacy), Animation Policies, and `@repo/safe-fetch`.

---

## 1. React Component Design & Decomposition Standards

### 1.1 Core Design Philosophy
- **Small, Focused, and Scannable:** Keep React components small, focused, and easy to understand at a glance.
- **Single UI Responsibility:** A component should have one clear UI responsibility.
- **Decomposition Over Monoliths:** If a component contains multiple distinct UI sections, extract them into sub-components. Prefer composition over cramming an entire page/feature into a single component.
- **Meaningful Abstractions:** Do not extract components merely to reduce line count; extract them when they represent a meaningful UI concept.

### 1.2 Complexity Signals (When to Extract a Sub-Component)
Consider extracting a sub-component when:
- The component has multiple visually distinct sections.
- A section has its own state or behavior.
- A section has its own event handlers.
- A section has conditional rendering with significant logic.
- The same UI pattern appears more than once.
- JSX becomes deeply nested.
- The component has many unrelated local variables/functions.
- Understanding one section requires reading a large amount of unrelated code.
- A component is becoming difficult to scan or explain.

### 1.3 Preferred Composition Pattern

```tsx
// PREFERRED:
<Page>
  <PageHeader />
  <PageFilters />
  <PageContent />
  <PagePagination />
</Page>

// AVOID:
<Page>
  {/* 400 lines containing header, filters, table, dialogs, pagination... */}
</Page>
```

### 1.4 Responsibility vs Line Count
- Do not blindly split components based on line count alone.
- A **150-line** component with one clear responsibility is acceptable.
- A **60-line** component containing several unrelated responsibilities should be decomposed.
- **Pre-Finish Review:** Before finishing any React feature, review component structure and identify obvious decomposition opportunities.

### 1.5 Prop Drilling Limit & State Management Standard
- **1-Layer Limit:** If prop drilling exceeds **1 layer** (passing props through intermediate components that do not consume them), do **NOT** drill props deeper.
- **Solution:** Add/use a client Zustand state hook (`apps/client/src/store/` or localized feature store `src/features/[feature]/store/`) or extract a custom local hook (`use[Feature]State.ts`).

### 1.6 Waterfall Structure & Early Error Handling
Structure components top-to-bottom like a waterfall:
1. **Inputs & State:** Component props, state hooks, stores, and derived variables at the top.
2. **Early Returns & Guards:** Handle loading states, null checks, missing data, and error states immediately with early returns (`if (error) return ...`, `if (!data) return ...`).
3. **Primary Composition:** Happy-path layout and sub-component rendering flow cleanly toward the bottom.

**Ternary Ban for render branching:** NEVER use nested ternary operators to switch between render states. Each branch must early-return its own single-responsibility sub-component — no inline JSX blocks inside the branching component:
```tsx
// PREFERRED (waterfall):
if (loading) return <PrepSkeleton />;
if (!expert) return <ExpertNotFound onClose={onClose} />;
if (step === "recharge") return <RechargeStep ... />;
return <DetailsStep ... />;

// AVOID (nested ternary):
{loading ? <PrepSkeleton /> : !expert ? <ExpertNotFound /> : ...}
```

### 1.7 File & Folder Organization for Sub-components
- Tightly coupled, lightweight sub-components can remain in the same file.
- When sub-components grow too large to maintain in one file, or when waterfall branching produces one sub-component per branch:
  - Create a directory named after the main component (e.g., `components/chat-prep-modal/`).
  - Place the main component plus every sub-component in that directory (e.g., `chat-prep-modal.component.tsx`, `modal-body.component.tsx`, `details-step.component.tsx`).
  - Add a barrel `index.ts` with explicit (non-wildcard) re-exports.

---

## 2. Frontend State Management & Data Fetching

### 2.1 No TanStack Query Policy
- **Architectural Rule:** **TanStack Query (React Query) is NOT used anywhere in the platform.**
- Data fetching, mutations, and caching rely strictly on Next.js Server Components, Server Actions, or direct `@repo/safe-fetch` client invocations orchestrated through client-localized store actions.

### 2.2 Client-Localized State Management (Zustand)
- **Architectural Boundary:** **All state management stores required by the client application reside strictly within the client application (`apps/client/src/store/`), NOT in shared packages.**
- **Client Stores Inventory (`apps/client/src/store/`):**
  - `useAuthStore.ts`: Client authentication state, user metadata, and live wallet balance with `localStorage` persistence.
  - `useCartStore.ts`: Shopping cart state, product variant selections, and item quantities.
  - `useWishlistStore.ts`: Saved astrologers and favorited store products.
  - `useNotificationStore.ts`: In-app notification feeds and unread badge counts.
  - `useExpertListStore.ts` & `usePreloadExpertStore.ts`: Astrologer catalog filtering, categories, and preloaded listings.
  - `useProductListStore.ts`: E-commerce catalog filters, pricing sorts, and product collections.
  - `useMerchantStore.ts`: Merchant profile and seller information.
  - `useOnboardStore.ts`: Multi-step client onboarding wizard state.
  - `useConsultantBreadcrumbStore.ts`: Dynamic consultation breadcrumb trails.

---

## 3. Client API Design & `@repo/safe-fetch`

To eliminate uncaught client errors and unhandled promise rejections, frontend HTTP calls utilize `@repo/safe-fetch`.

### 3.1 Migration to `Result<T>` (`safeFetchResult`)

The client API is transitioning from tuple `[data, error]` to a discriminated union `Result<T>` pattern.

#### Result & ApiError Types
```typescript
export type FieldErrors = Record<string, string[]>;

export interface ApiErrorPayload {
  status: number;
  errorCode: string;
  message: string;
  fieldErrors?: FieldErrors;
  details?: unknown;
}

export class ApiError extends Error {
  readonly status: number;
  readonly errorCode: string;
  readonly fieldErrors?: FieldErrors;
  readonly details?: unknown;

  constructor(payload: ApiErrorPayload) {
    super(payload.message);
    this.name = "ApiError";
    this.status = payload.status;
    this.errorCode = payload.errorCode;
    this.fieldErrors = payload.fieldErrors;
    this.details = payload.details;
    Object.setPrototypeOf(this, ApiError.prototype);
  }

  isValidationError(): boolean {
    return this.errorCode === "VALIDATION_ERROR" || Boolean(this.fieldErrors);
  }

  getFieldError(field: string): string | undefined {
    return this.fieldErrors?.[field]?.[0];
  }
}

export type Result<T> =
  | { ok: true; data: T; error?: never }
  | { ok: false; error: ApiError; data?: never };
```

#### Dedicated `ValidationError` (`@repo/lib`)
To preserve single responsibility in `@repo/safe-fetch`, Zod/server error translation lives in `ValidationError` in `@repo/lib`:

```typescript
import { ValidationError } from "@repo/lib";

// In Server Action or Route Handler:
const parsed = schema.safeParse(input);
if (!parsed.success) {
  return { ok: false, error: ValidationError.fromZod(parsed.error) };
}
```


#### Non-Breaking Adoption Strategy (Option 1)
- **`safeFetchResult<T>`**: New wrapper returning `Promise<Result<T>>`.
- **`safeFetch`**: Retained untouched during transition returning `[data, error]` tuple.
- **Migration Path:**
  1. Define `Result<T>`, `ApiError`, and `safeFetchResult<T>`.
  2. Incrementally migrate client consumers to `safeFetchResult`.
  3. Mark `safeFetch` as `@deprecated`.
  4. Final cutover: Swap `safeFetch` to return `Result<T>` once all call sites are migrated.

#### Usage Example (`safeFetchResult`)
```typescript
import { safeFetchResult } from "@repo/safe-fetch";

const res = await safeFetchResult.get<UserAccount>("/client/account");

if (!res.ok) {
  toast.error(res.error.message || "Failed to load account");
  return;
}

console.log("Welcome back,", res.data.first_name);
```

### 3.2 Legacy Result Tuple Pattern (`safeFetch`)
Legacy fetch requests return a Go-like `[data, error]` tuple (maintained for backward compatibility):

```typescript
import { safeFetch } from "@repo/safe-fetch";

// Clean error handling without nested try/catch blocks
const [response, error] = await safeFetch.get<UserAccount>("/client/account");

if (error) {
  toast.error(error.message || "Failed to load account");
  return;
}

console.log("Welcome back,", response.first_name);
```

### 3.3 Key Capabilities
- **Automatic 401 Interception:** Automatically queues requests upon token expiry, attempts token refresh via `/auth/refresh`, and retries the original request upon success.
- **Request Cancellation:** Integrates `AbortController` signals to cancel obsolete queries when components unmount or route changes occur.
- **Type Safety:** Strongly typed response payloads directly matching backend DTO definitions.

### 3.4 Uploads With Progress (Client-Only XHR Transport)

- **Why separate:** `fetch` exposes no upload-progress signal; `XMLHttpRequest` does via `xhr.upload.onprogress`. The transports differ, so uploads live in a separate factory — not as extra methods on `createSafeFetch(Result)Instance`.
- **Factory:** `createSafeFetchUploadInstance(config)` / default `safeUpload` (`@repo/safe-fetch`, `frontend/packages/safe-fetch/upload.ts`). Returns the same `Result<T>` union and `ApiError` contract, so `if (!res.ok)` handling is unchanged.
- **Boundary:** browser-only. Never import from Server Actions or Route Handlers; `upload()` resolves `{ ok: false, error }` when `XMLHttpRequest` is unavailable. No browser API runs at module scope, so the package root stays server-safe.
- **Options:** `onUploadProgress({ loaded, total, percent })`, `timeoutMs` (default 120s — uploads need longer than the 15s fetch default), `signal`, `params`, `extend()`.

```tsx
"use client";
const uploadApi = createSafeFetchUploadInstance({ baseUrl: NEXT_PUBLIC_API_URL });
const res = await uploadApi.upload<{ url: string }>("/uploads", formData, {
  onUploadProgress: ({ percent }) => setProgress(percent ?? 0),
});
if (!res.ok) return toast.error(res.error.message);
```

---

## 4. Internationalization (i18n) via `next-intl`

- **Framework Standard:** Internationalization is fully powered by **`next-intl`** (`apps/client/src/i18n/`).
- **Routing & Negotiation:**
  - Defined in `apps/client/src/i18n/routing.ts` using `defineRouting({ locales: ['en', 'hi'], defaultLocale: 'en' })`.
  - Cookie-based locale persistence (`localeCookie: { name: 'locale' }`) with `localePrefix: 'as-needed'`.
  - Server request resolution via `apps/client/src/i18n/request.ts` mapping to translation catalogs in `messages/en` and `messages/hi`.
  - Specialized translation hooks (e.g. `useHomeTranslations`, `usePujaTranslations`) provide type-safe localized messages to UI components.
- **Deprecation Notice:** The legacy `useLanguageStore` is actively being phased out in favor of standard `next-intl` hooks.

---

## 5. UI Design System — Mantine + CSS Modules Policy

- **Priority order:** (1) Mantine components for UI primitives, (2) CSS Modules for component styling, (3) Mantine theme + CSS variables for design tokens, (4) Tailwind for minimal layout/utility styling.
- **Component library:** Mantine for all new UI. **Do not add new shadcn/ui components or primitives.** Prefer Mantine built-ins (Modal/Drawer, Menu/Popover, Select/Autocomplete, DatePicker, Tooltip, Tabs, Notifications, inputs) over custom or re-implemented primitives.
- **Component styling:** `.module.css` colocated with components, semantic class names, CSS variables for tokens. Tailwind is limited to page composition, Flex/Grid, responsive positioning, simple spacing/alignment, and one-off utilities — not whole-component utility strings or CSS Modules that merely mirror utilities.
- **Mantine customization:** Use the Mantine theme for global tokens/defaults and `classNames`/`styles` for internals; pair `classNames` with CSS Modules for substantial customization. Avoid excessive inline styles and any additional styling runtime/CSS-in-JS library.
- **Class composition:** Use the existing `cn()` utility (`@repo/design/lib/utils`); no competing helper.
- **Shared design system:** Shared reusable components live in the shared design-system package (`@repo/ui` / `@repo/design`), not duplicated per app. App-specific layouts/business logic stay in the app.
- **Incremental migration:** No complete shadcn-to-Mantine rewrite. New features use Mantine. Existing shadcn components remain until a substantial change justifies replacement; preserve component APIs where practical; do not remove dependencies/components until usage is verified.
- **Design tokens:** Centralized CSS custom properties (colors, typography, spacing, radii, shadows) aligned with the Mantine theme. No repeated hardcoded values or arbitrary colors when a token exists.
- **Palette:** Pure crisp `#ffffff` / `bg-white` canvas with slate borders/surfaces. Orange/saffron strictly for primary action triggers and selected states; emerald for subtle highlights only.
- **Iconography:** Standardized icon set via **Lucide React**.
- **Full policy & agent workflow:** `../AGENTS.md` §14; architecture summary: `./architecture.md` §6.

---

## 6. Animation & Transition Policy (Strict `framer-motion` Restriction)

- **Strict Rule:** **Do NOT suggest or use `framer-motion` unless absolutely necessary.**
- **Native Solutions First:**
  - For view transition effects, use **React View Transitions** (`document.startViewTransition` / React view transition APIs) or native browser capabilities.
  - For UI interactions, modals, dropdowns, drawers, and hover effects, replicate transitions cleanly with **Tailwind CSS transitions, transforms, and pure CSS `@keyframes`**.
- **Exception Threshold:** Only suggest or introduce `framer-motion` if the required animation or transition is so extraordinarily complex that implementing it natively in pure CSS/JS would require **more than 500 lines of code**.

---

## 7. Feature-Driven Page Architecture (`src/features/*`)

- **Thin Route Shells in `src/app/`:** Pages within Next.js `src/app/` (e.g., `src/app/login/page.tsx`, `src/app/consultants/page.tsx`) function strictly as thin routing shells. They handle route params, metadata, and delegate rendering to the corresponding feature module.
- **Feature Co-Location Boundary:** All implementation elements related to a page or domain flow stay co-located within a dedicated feature directory under `src/features/` (e.g., `src/features/auth/`, `src/features/explore-experts/`, `src/features/dashboard/`):
  - **`components/`:** Sub-components, forms, and layout blocks specific to that page.
  - **`hooks/`:** Custom React hooks powering the page's interactions.
  - **`store/`:** Feature-specific state management slices and localized stores.
  - **`services/` or `actions/`:** API fetchers and Server Actions tied to that page.
  - **`types/`:** Data contracts and view-model interfaces.
  - **`index.tsx`:** The top-level assembled feature view imported by the route page.

---

## 8. Consultation Pre-Room Waiting & Incoming Request UX

### 8.1 Unified Client Waiting Stepper
Replaces previous two-stage waiting UX (waiting card + media connection lobby) with a single, progressive modal stepper (`ConsultationWaitingModal`):
1. **Device Verification:** Microphone / Camera access check (voice/video only; bypassed for text chat).
2. **Expert Acceptance:** Devotee waits while expert reviews consultation request.
3. **Establishing Connection:** WebRTC connection handshake with automated $3\rightarrow 2\rightarrow 1$s countdown redirecting directly into the live consultation room.
- **Billing Transparency:** Zero-charge guarantee banner rendered throughout the waiting stage; orchestrator timer arms only after both parties emit `consultation:media_ready`.

### 8.2 Expert Two-Tier Incoming Notification System
Replaces intrusive fullscreen interruptions with a non-disruptive, multi-mode notification architecture:
1. **Tier 1 (Floating Popup Card — `ChatIncomingCard`):**
   - Compact floating notification (`w-84`, rounded-2xl, glassmorphic backdrop-blur) stacked in the bottom-right corner.
   - Mode iconography:
     - `chat`: `MessageSquare` icon, amber theme (`bg-amber-50 text-amber-600 border-amber-100`).
     - `voice`: `Phone` icon, emerald theme (`bg-emerald-50 text-emerald-600 border-emerald-100`).
     - `video`: `Video` icon, purple theme (`bg-purple-50 text-purple-600 border-purple-100`).
   - Displays client name, topic preview, countdown timer badge (turns red with pulse animation when $\le 15$s), linear TTL progress bar.
   - Interaction: Clicking card or "Open" button opens Tier 2 modal. Quick "X" button allows immediate rejection.
2. **Tier 2 (Review & Waiting Modal — `ExpertCallWaitingModal`):**
   - Modal overlay centered over workspace.
   - Mode-adaptive checklist:
     - **Chat mode (2 steps):** Accept consultation $\rightarrow$ Secure connection ($3\rightarrow 2\rightarrow 1$s redirect).
     - **Voice/Video mode (3 steps):** Microphone access $\rightarrow$ Accept consultation $\rightarrow$ Secure connection ($3\rightarrow 2\rightarrow 1$s redirect).
   - Mode-specific action buttons: "Accept Chat", "Accept Call", "Accept Video".
   - Shows devotee profile, topic notes, per-minute earnings rate, and held-timer notice.

### 8.3 Architecture & Implementation Constraints
- **Provider Abstraction (`@repo/rtc`):** Zero vendor imports or vendor names in UI copy or application code. Sessions instantiate via `createDefaultRtcSession()` from `@repo/rtc`.
- **Zero JSX Ternaries:** Strictly comply with OpenWolf Rule 4 (early returns, subcomponents, and boolean flags).
