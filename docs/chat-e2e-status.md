# Chat E2E Status — client + expert

> Keyword: `chat-e2e` — say it to recall this quest.
> Last updated: 2026-10-09 (attachment plan + XHR upload transport noted).
> Upload transport: client-only `uploadApi.upload()` (`apps/client/src/api/upload.api.ts` via `createSafeFetchUploadInstance`, `packages/safe-fetch/upload.ts`) — XHR with `onUploadProgress`, same `Result<T>` contract. Call from client composers only, never Server Actions; wire progress into existing `uploading` state (extend to percent).
> Canonical path: Drizzle `consultations.*` + Socket.IO `/realtime` (`chat:*`).
> Legacy path (`internal/consultation/chat` TypeORM + `chat`-namespace `ChatGateway` + `v1/chat/*`) is `@deprecated` — no new callers, delete after billing re-homed.

## Lifecycle (done unless noted)

1. `POST /api/v1/client/chat/initiate` → `initiate-chat.usecase.ts` (eligibility + HOLD=`price*5` + `consultations=REQUESTED` + `sessions=PENDING` + Redis `armRoom`)
2. `chat:request` → `chat:incoming` to `expert:{id}` room + `chat-request-timers` arm — done
3. Expert `chat:accept` (`REQUESTED→ACCEPTED` + `chat:accepted`) / `chat:reject` | client `chat:cancel` | timeout/cron (`chat-request-expiry.cron.ts` 10s) → `REQUESTED→REJECTED` + HOLD RELEASE + `chat:rejected` (`chat-request-settlement.ts`) — done
4. `chat:join/leave` room `chat:{consultationId}` (`chat-room-access.ts` participant guard); expert first-join flips `PENDING→ACTIVE` (`mark-consultation-session-started`) — done
5. `chat:send→chat:message` persist `consultation_messages` (`chat-message-persistence.ts`, `resolveMessageSessionId` latest-ACTIVE-else-latest) + `chat:typing` — done
6. `chat:end` / disconnect (`endChatConsultation` `ACCEPTED/ACTIVE→COMPLETED` + `chat:ended`; `chat-session-settlement.ts:closeActiveChatSessions` on socket disconnect) — done (client full; expert `/realtime` end pending, legacy `end_chat` only)
7. `GET /client/chat/history/:consultationId` nested `{consultationId, sessions[]{messages[]}}` (migration `0011_chat-message-session.sql` nullable `session_id` FK) + `GET /consultations/history` unified — done

## Client use cases (`apps/client`)

| Use case | Status | File |
|---|---|---|
| CTA → prep modal → `initiateChatAction` → `requestChat` → `waitForVerdict(accepted/rejected)` → `/chat/room/[expertId]?consultationId=` | done | `features/chat-prep/`, `actions/chat.ts:28`, `realtime/topics/chat.ts`, `hooks/use-chat.ts`, `hooks/use-chat-decision.ts` |
| Cancel waiting (`cancelChat`) | done | `topics/chat.ts:65`, `hooks/use-chat-prep.ts` |
| Room messaging/typing/end + verdict watcher + summary/review modal | done | `app/[locale]/(public)/chat/room/[id]/` |
| History seed + lists | done (functional) | `actions/chat.ts:87`, `session-history/page.tsx:26`, `dashboard/consultations/page.tsx:18` |
| Topic `topicId` in prep payload | PENDING — fetch done via `actions/consultation.ts:21` (legacy `api`), never attached to initiate payload | `features/chat-prep/request-chat-consult.ts` |
| `consultation.ts` + dashboard `api→apiV2`, drop `any`, fix stale `/chat?session_id=` link → `/chat/room/[id]?consultationId=` | PENDING tech-debt | listed above + `features/dashboard/dashboard/api/dashboard.api.ts:54` |
| Delete legacy `/chat` socket + `libs/api-profile.ts` chat helpers | PENDING removal | `lib/socket/chat.socket.ts`, `libs/api-profile.ts` |

## Expert use cases (`apps/expert`)

| Use case | Status | File |
|---|---|---|
| `chat:incoming` stack (TTL 120s countdown, accept→push room, reject) + stale-verdict settle | done | `realtime/hooks/use-chat-incoming.ts`, `realtime/components/chat-incoming/` |
| Room messaging (history + live) | done (partial new-flow) | `dashboard/chat/[sessionId]/chat-room/` |
| `chat:end` via `/realtime` + `chat:ended` handling + summary split modal | PENDING — only legacy `chatSocket.emit(end_chat)` + `session_ended` works | `realtime/topics/chat.ts` (missing `cancel/ended` + `endChat`), `realtime/hooks/use-chat.ts` (missing `typing/ended/end`), `hooks/use-chat-room-session.ts` (missing `remoteTyping/ended/end` wiring) |
| Canonical consultation-scoped history action + typed `apiV2` | PENDING — room/lists use inline `api.get<any>` on legacy `/chat/session/:id`, `/chat/history/:sessionId`, `/chat/sessions/*`, `/consultations/history` | `actions/api.ts`, `components/Client/ClientData.tsx:75,144`, `lib/dashboard.ts:53`, `UserTable.tsx`, `Appointment.tsx` |
| Migrate `lib/socket/*` (`join_room/send_message/new_chat_request`) to `/realtime` | PENDING | `lib/socket/chat.socket.ts`, `call.socket.ts`, `events.ts:42` |

## Backend remaining

| Item | Status | File |
|---|---|---|
| Final billing on end (`consultation_billings` → `earning_splits` → ledger) | PENDING stub — schema done, HOLD (initiate) + RELEASE (reject) done, full settle only in legacy `end-chat.use-case.ts` | `realtime/chat-request-settlement.ts:endChatConsultation`, `realtime/chat-session-settlement.ts`, `consultation/billing/` schema |
| Message attachment end-to-end | DONE 2026-10-09 (backend): `POST /api/v1/client/chat/attachments` → `content.media` row `{mediaId,url,mimeType}`; `chat:send` accepts `attachmentMediaId` (`SendChatMessageDto`, gateway `whitelist` passes it through), `persistChatMessage` verifies media (else `WsException CHAT_ATTACHMENT_NOT_FOUND`) + inserts `consultation_message_attachments` FK, emits `attachments[]` (history join already covers reload). Legacy `attachmentUrl` kept deprecated passthrough, never persisted. REMAINING: frontend send-ID (`use-room-composer` ×2 via `uploadApi.upload()`); expert mirror upload endpoint | backend `actors/client/consultation/chat/` + `realtime/chat-message-persistence.ts`, `dto/chat-events.dto.ts`, `gateways/realtime-chat.gateway.ts`, both chat handlers + realtime services |
| Delete legacy chat/call stack | PENDING after billing re-homed | `internal/consultation/chat/`, `chat.gateway.ts`, `v1/chat/*`, `book-with-wallet` |

## Verify before closing each pending item

- Backend: scoped `tsc` diff (no new errors) + `oxlint` on touched files; realtime specs green.
- Client/expert: `tsc` on touched files; two-browser test client request → expert card → accept → both in room; reject/timeout → `chat:rejected`; end → `chat:ended` + history shows message.
