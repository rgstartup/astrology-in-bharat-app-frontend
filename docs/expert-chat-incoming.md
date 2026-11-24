# Keyword: `expert-chat-incoming`

Trigger phrase: say `expert-chat-incoming` to recall this quest.

## Quest

Expert app must receive `chat:request` (sent by client) and show accept/reject.
Backend relay + frontend emit already exist; the expert receive path is wired
but has 5 gaps. Work through them in order.

## Already in place (do not rebuild)

- `frontend/apps/expert/src/realtime/topics/chat.ts` — `CHAT_EVENTS`
  (REQUEST/INCOMING/ACCEPT/REJECT/ACCEPTED/REJECTED) + acked `acceptChat` /
  `rejectChat`. Mirrors backend `SOCKET_EVENTS.CHAT`.
- `frontend/apps/expert/src/realtime/hooks/use-chat-incoming.ts` — listens
  `chat:incoming`, dedupes by `consultationId`, exposes
  `accept` / `reject` / `dismiss`.
- `frontend/apps/expert/src/realtime/components/chat-incoming-dialog.tsx` —
  floating accept/reject cards (42 lines).
- Mounted globally in `realtime/socket-provider.tsx` inside auth-gated
  `RealtimeProvider`.
- Socket auth sends `actorType: "expert"` (`realtime/socket.ts`); server emits
  `chat:incoming` to the `expert:{id}` room the expert joins on connect.
- Shared verdict logic lives backend-side: `realtime/chat-request-settlement.ts`
  (`rejectChatConsultation` — guarded REQUESTED→REJECTED flip + wallet HOLD
  release + `chat:rejected` emit), used by expert reject, per-request timer,
  and expiry cron. Expiry writes REJECTED + `cancelled_at` only (no schema change).

## Fixes to make (in order)

1. **`sessionId` in `chat:incoming` payload** (backend, `requestChat`): expert
   chat page routes by `sessionId` (`dashboard/chat/[sessionId]`), but the
   payload only carries `consultationId`. Add `sessionId`, then
   `router.push(/dashboard/chat/{sessionId})` on accept.
2. **Expiry UX** (`useChatIncoming` + dialog): requests die server-side after
   ~120s. Add per-card countdown (from `requestExpiresInSec`, same pattern as
   the client's waiting modal) and auto-dismiss on timeout.
3. **Stale verdicts** (`useChatIncoming`): listen `chat:accepted` /
   `chat:rejected` too and dismiss the matching `consultationId` (covers
   accept/reject from another tab/device).
4. **Offline experts miss requests** (socket-only delivery): on connect, REST
   fetch pending `REQUESTED` consultations for the expert and merge into
   `pending` (dedupe by `consultationId`). Legacy `Appointment.tsx` pending
   list is the query-shape reference.
5. **Ack-checked dismiss** (dialog): `acceptChat`/`rejectChat` reject when
   disconnected. Dismiss only on ack `ACCEPTED`/`REJECTED`; toast on failure
   and keep the card. (Current `.catch(() => undefined)` swallows errors and
   dismisses anyway.)

## Follow-ups (after 1–5)

- Migrate expert chat room page (`dashboard/chat/[sessionId]`) from legacy
  `@/lib/socket` + `@/lib/api` to `realtime/` topics + `@/actions/api`
  (expert-app rule); otherwise accept lands on a page speaking the old protocol.
- Verify: `tsc` on expert app (realtime files only — the page has pre-existing
  errors), then two-browser test: client request → expert card → accept →
  both in room; reject → client sees rejection; timeout → card auto-dismisses.

## Rules that apply

- Expert app: import `@/actions/api`, never `@/lib/api`.
- No `export *` barrels; explicit named exports only.
- Components small/single-responsibility; Zustand/hook over prop drilling past
  1 layer.
- Backend: Drizzle only, `snake_case`, `@/` imports, domain errors (never
  generic Nest exceptions).
