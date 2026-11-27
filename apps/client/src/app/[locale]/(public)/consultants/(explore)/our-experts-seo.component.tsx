"use client";

import React from "react";
import {
  Accordion,
  Container,
  Group,
  Paper,
  SimpleGrid,
  Stack,
  Text,
  ThemeIcon,
  Title,
} from "@mantine/core";
import { ShieldCheck, Star } from "@repo/design/lucide";
import classes from "./OurExpertsSeo.module.css";

const EXPERTISE_AREAS = [
  {
    title: "Vedic Astrology (Jyotish)",
    description:
      "The ancient Indian science of light. Best for highly accurate, long-term life predictions regarding career, marriage timing, and deep karmic analysis.",
  },
  {
    title: "Tarot Card Reading",
    description:
      "A mystical tool tapping into the subconscious. Best for immediate answers, exploring emotional situations, and understanding someone's current feelings.",
  },
  {
    title: "Numerology",
    description:
      "The cosmic mathematics of the universe. Best for discovering your Life Path, choosing lucky numbers, or correcting the spelling of your name for success.",
  },
  {
    title: "Vastu Shastra",
    description:
      "The science of architectural energy. Best for identifying and correcting energetic imbalances in your home or office to attract health and prosperity.",
  },
];

const FAQ_ITEMS = [
  {
    value: "choose-astrologer",
    question: "How do I choose the best astrologer for my problem?",
    answer:
      "Use the sidebar filters on this page to narrow by Specializations (such as Vedic Astrology, Kundli Reading, or Tarot Card Reading), Languages (Hindi, English, Tamil, etc.), and Customer Rating to find the right match.",
  },
  {
    value: "chat-vs-call",
    question: "What is the difference between Chat and Call consultation?",
    answer:
      "The predictive accuracy is identical for both. Chat is ideal if you want a written record of remedies, while Audio Call is better for a detailed, flowing conversation around complex situations.",
  },
];

export default function OurExpertsSeoContent() {
  return (
    <section className={classes.seoSection}>
      <Container size={1320} px={{ base: "md", md: "xl" }}>
        <Stack gap="xl">
          <Stack gap="sm">
            <Title order={2} className={classes.sectionTitle}>
              Connect with India&apos;s Most Trusted Astrologers
            </Title>
            <Text className={classes.leadText}>
              Finding a genuine astrologer in today&apos;s digital age can be
              overwhelming. At Astrology in Bharat, we curate a panel of
              verified Vedic scholars, Tarot readers, and Numerologists
              available 24/7 for clarity on life&apos;s important decisions.
            </Text>
          </Stack>

          <SimpleGrid cols={{ base: 1, md: 2 }} spacing="md">
            <Paper withBorder radius="md" p="lg" className={classes.trustCard}>
              <Group gap="sm" align="flex-start" wrap="nowrap">
                <ThemeIcon size="lg" radius="md" color="dark" variant="light">
                  <ShieldCheck className="size-4" />
                </ThemeIcon>
                <Stack gap={4}>
                  <Title order={4} size="h5">
                    Our Rigorous 3-Step Verification Process
                  </Title>
                  <Text size="sm" c="dimmed" lh={1.6}>
                    Every expert on this page passes academic credential checks,
                    live predictive accuracy interviews, and an empathy-focused
                    counseling evaluation.
                  </Text>
                </Stack>
              </Group>
            </Paper>

            <Paper withBorder radius="md" p="lg" className={classes.trustCard}>
              <Group gap="sm" align="flex-start" wrap="nowrap">
                <ThemeIcon size="lg" radius="md" color="dark" variant="light">
                  <Star className="size-4" />
                </ThemeIcon>
                <Stack gap={4}>
                  <Title order={4} size="h5">
                    Real Reviews &amp; Transparent Ratings
                  </Title>
                  <Text size="sm" c="dimmed" lh={1.6}>
                    Ratings and reviews on each profile come from verified users
                    who completed paid consultations. Filter by Customer Rating,
                    Experience, or Max Price to match your budget.
                  </Text>
                </Stack>
              </Group>
            </Paper>
          </SimpleGrid>

          <Stack gap="md">
            <Title order={3} className={classes.sectionTitle}>
              Explore Diverse Areas of Expertise
            </Title>
            <SimpleGrid cols={{ base: 1, md: 2 }} spacing="md">
              {EXPERTISE_AREAS.map((area) => (
                <Paper
                  key={area.title}
                  withBorder
                  radius="md"
                  p="lg"
                  className={classes.expertiseCard}
                >
                  <Title order={4} className={classes.expertiseTitle} mb={6}>
                    {area.title}
                  </Title>
                  <Text className={classes.expertiseBody}>
                    {area.description}
                  </Text>
                </Paper>
              ))}
            </SimpleGrid>
          </Stack>

          <Stack gap="md">
            <Title order={3} className={classes.sectionTitle}>
              Frequently Asked Questions
            </Title>
            <Accordion variant="separated" radius="md">
              {FAQ_ITEMS.map((item) => (
                <Accordion.Item key={item.value} value={item.value}>
                  <Accordion.Control>
                    <Text fw={600} size="sm">
                      {item.question}
                    </Text>
                  </Accordion.Control>
                  <Accordion.Panel>
                    <Text size="sm" c="dimmed" lh={1.6}>
                      {item.answer}
                    </Text>
                  </Accordion.Panel>
                </Accordion.Item>
              ))}
            </Accordion>
          </Stack>
        </Stack>
      </Container>
    </section>
  );
}
