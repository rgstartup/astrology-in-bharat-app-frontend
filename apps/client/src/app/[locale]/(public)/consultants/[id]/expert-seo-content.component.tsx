"use client";

import {
  Accordion,
  Box,
  Container,
  SimpleGrid,
  Stack,
  Text,
  Title,
} from "@mantine/core";
import classes from "./ConsultantProfilePage.module.css";

const ADVISORY_PILLARS = [
  {
    title: "Kundali Root-Cause Analysis",
    description:
      "Identify planetary transits and chart placements shaping delays in career, marriage, or health.",
  },
  {
    title: "Favorable Timing (Dashas)",
    description:
      "Align key decisions with auspicious planetary periods for clarity and confidence.",
  },
  {
    title: "Actionable Vedic Remedies",
    description:
      "Receive practical mantra, gemstone, and lifestyle guidance tailored to your chart.",
  },
];

const TOPIC_AREAS = [
  {
    title: "Love & Relationships",
    description:
      "Compatibility, Kundli matching, marriage timing, and resolving recurring partner misunderstandings.",
  },
  {
    title: "Career & Business",
    description:
      "Job transitions, business timing, promotion prospects, and aligning your work with planetary strengths.",
  },
  {
    title: "Finance & Property",
    description:
      "Wealth periods, investment timing, and Vastu or chart-aligned decisions for long-term stability.",
  },
  {
    title: "Health & Spiritual Balance",
    description:
      "Stress cycles, remedial rituals, and grounded daily practices during challenging transits.",
  },
];

/**
 * Borderless editorial guidance and preparation section for `/consultants/[id]`.
 */
export default function ExpertSeoContent({
  expertName,
}: {
  expertName: string;
}) {
  return (
    <section className={classes.seoSection}>
      <Container size={1320} px={{ base: "md", md: "xl" }}>
        <Stack gap="xl">
          <Stack gap="xs">
            <Title order={2} size="h3">
              Seeking Astrological Guidance from {expertName}
            </Title>
            <Text size="sm" c="dimmed" lh={1.65} maw={760}>
              Consulting a verified Vedic expert like {expertName} can bring
              clarity during life&apos;s pivotal transitions. A thorough review
              of your Kundali (birth chart) highlights planetary transits,
              dasha timing, and practical remedies.
            </Text>
          </Stack>

          <SimpleGrid cols={{ base: 1, md: 3 }} spacing="lg">
            {ADVISORY_PILLARS.map((pillar) => (
              <Box key={pillar.title} className={classes.seoItem}>
                <Stack gap={4}>
                  <Title order={3} size="h6">
                    {pillar.title}
                  </Title>
                  <Text size="sm" c="dimmed" lh={1.6}>
                    {pillar.description}
                  </Text>
                </Stack>
              </Box>
            ))}
          </SimpleGrid>

          <Stack gap="md" className={classes.seoSubSection}>
            <Title order={3} size="h4">
              Key Questions You Can Ask {expertName}
            </Title>
            <SimpleGrid cols={{ base: 1, md: 2 }} spacing="lg">
              {TOPIC_AREAS.map((topic) => (
                <Box key={topic.title} className={classes.seoItem}>
                  <Stack gap={4}>
                    <Title order={4} size="h6">
                      {topic.title}
                    </Title>
                    <Text size="sm" c="dimmed" lh={1.6}>
                      {topic.description}
                    </Text>
                  </Stack>
                </Box>
              ))}
            </SimpleGrid>
          </Stack>

          <Stack gap="sm" className={classes.seoSubSection}>
            <Title order={3} size="h4">
              Preparing for Your Session
            </Title>
            <Accordion variant="default">
              <Accordion.Item value="birth-details">
                <Accordion.Control>
                  What details should I keep ready before starting?
                </Accordion.Control>
                <Accordion.Panel>
                  Keep your exact Date of Birth, Time of Birth, and Place of
                  Birth ready. If your exact birth time is unknown, let{" "}
                  {expertName} know at the start so they can guide you via
                  Prashna Kundali or birth time rectification.
                </Accordion.Panel>
              </Accordion.Item>
              <Accordion.Item value="session-notes">
                <Accordion.Control>
                  How should I choose between Chat and Audio Call?
                </Accordion.Control>
                <Accordion.Panel>
                  Chat gives you a written transcript of remedies and dates to
                  revisit later, while Audio Call works best for nuanced,
                  multi-question discussions.
                </Accordion.Panel>
              </Accordion.Item>
            </Accordion>
          </Stack>
        </Stack>
      </Container>
    </section>
  );
}
