"use client";

import { useEffect, useState } from "react";
import {
  Badge,
  Button,
  Code,
  Collapse,
  Container,
  Group,
  Paper,
  Stack,
  Text,
  ThemeIcon,
  Title,
} from "@mantine/core";
import {
  AlertTriangle,
  ArrowLeft,
  Check,
  ChevronDown,
  ChevronUp,
  Copy,
  RotateCw,
} from "@repo/design/lucide";
import { Link } from "@/i18n/navigation";
import classes from "./ConsultantProfilePage.module.css";

interface ConsultantErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

function getErrorCategory(message: string): {
  badge: string;
  description: string;
} {
  const lower = message.toLowerCase();
  if (
    lower.includes("not found") ||
    lower.includes("404") ||
    lower.includes("does not exist")
  ) {
    return {
      badge: "Profile Unavailable",
      description:
        "The requested astrologer account may be inactive, undergoing verification, or the link is outdated.",
    };
  }
  if (
    lower.includes("fetch") ||
    lower.includes("network") ||
    lower.includes("timeout") ||
    lower.includes("connection")
  ) {
    return {
      badge: "Connection Issue",
      description:
        "We could not establish a connection to our consultation servers. Please check your internet or retry.",
    };
  }
  return {
    badge: "Consultation Service Notice",
    description:
      "A server issue occurred while processing this consultant's details.",
  };
}

/**
 * Error boundary UI for `/consultants/[id]` built with Mantine and CSS Modules.
 */
export default function ConsultantError({
  error,
  reset,
}: ConsultantErrorProps) {
  const [showDetails, setShowDetails] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    console.error("[ConsultantProfileError]:", error);
  }, [error]);

  const { badge, description } = getErrorCategory(error.message || "");

  const handleCopy = () => {
    const payload = [
      `Error: ${error.message}`,
      error.digest ? `Digest: ${error.digest}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    navigator.clipboard?.writeText(payload);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const chevronIcon = showDetails ? (
    <ChevronUp size={14} />
  ) : (
    <ChevronDown size={14} />
  );
  const copyIcon = copied ? <Check size={14} /> : <Copy size={14} />;

  return (
    <Container size={640} px="md" className={classes.errorContainer}>
      <Paper className={classes.errorCard}>
        <Stack align="center" ta="center" gap="sm">
          <ThemeIcon size={56} radius="md" color="aibMaroon" variant="light">
            <AlertTriangle size={28} />
          </ThemeIcon>

          <Badge color="aibMaroon" variant="light" radius="sm">
            {badge}
          </Badge>

          <Title order={1} size="h3">
            Unable to Load Consultant Profile
          </Title>

          <Text size="sm" c="dimmed" maw={440}>
            {description}
          </Text>
        </Stack>

        <Group justify="center" gap="sm" mt="xl">
          <Button
            color="aibMaroon"
            leftSection={<RotateCw size={15} />}
            onClick={reset}
          >
            Try Again
          </Button>

          <Button
            component={Link}
            href="/consultants"
            variant="outline"
            color="aibMaroon"
            leftSection={<ArrowLeft size={15} />}
          >
            All Consultants
          </Button>

          <Button
            variant="subtle"
            color="gray"
            leftSection={copyIcon}
            onClick={handleCopy}
          >
            {copied ? "Copied" : "Copy Error"}
          </Button>
        </Group>

        <Stack gap="xs" mt="lg">
          <Button
            variant="subtle"
            color="gray"
            size="xs"
            rightSection={chevronIcon}
            onClick={() => setShowDetails((prev) => !prev)}
          >
            Technical Diagnostics
          </Button>

          <Collapse expanded={showDetails}>
            <Code block>
              {error.digest ? `Digest: ${error.digest}\n` : ""}
              {error.message || "Unknown error"}
            </Code>
          </Collapse>
        </Stack>
      </Paper>
    </Container>
  );
}
