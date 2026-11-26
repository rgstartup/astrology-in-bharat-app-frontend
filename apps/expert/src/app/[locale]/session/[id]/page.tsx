"use client";

import { Suspense } from "react";
import { useParams, useSearchParams } from "next/navigation";
import { MantineProvider } from "@mantine/core";
import { ModalsProvider } from "@repo/design/mantine";
import { Loading } from "@repo/ui";
import { ChatRoomContent } from "@/features/consultation/room";
import { sessionZapierTheme } from "@/features/consultation/room/session-zapier-theme";

function ExpertSessionBootstrap() {
  const params = useParams();
  const searchParams = useSearchParams();
  const id = (params.id || params.sessionId) as string;

  const consultationIdParam = searchParams.get("consultationId");
  const modeParam = searchParams.get("mode");
  const parsedId = Number(id);
  const newFlowId = !isNaN(parsedId)
    ? parsedId
    : consultationIdParam && !isNaN(Number(consultationIdParam))
      ? Number(consultationIdParam)
      : null;

  return (
    <ChatRoomContent
      sessionId={id}
      newFlowId={newFlowId}
      mode={modeParam as "chat" | "voice" | "video" | undefined}
    />
  );
}

/**
 * Expert live consultation session route (`/session/[id]`),
 * wrapped in `sessionZapierTheme` (`DESIGN-zapier.md`) and `ModalsProvider`.
 */
export default function ExpertSessionPage() {
  return (
    <MantineProvider theme={sessionZapierTheme}>
      <ModalsProvider>
        <Suspense fallback={<Loading fullScreen />}>
          <ExpertSessionBootstrap />
        </Suspense>
      </ModalsProvider>
    </MantineProvider>
  );
}
