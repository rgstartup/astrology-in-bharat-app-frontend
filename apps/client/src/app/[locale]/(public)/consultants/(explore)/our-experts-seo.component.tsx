"use client";

import {
  Accordion,
  Box,
  Container,
  Group,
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
      "Use the filters on this page to narrow by Specializations (such as Vedic Astrology, Kundli Reading, or Tarot Card Reading), Languages (Hindi, English, Tamil, etc.), and Customer Rating to find the right match.",
  },
  {
    value: "chat-vs-call",
    question: "What is the difference between Chat and Call consultation?",
    answer:
      "The predictive accuracy is identical for both. Chat is ideal if you want a written record of remedies, while Audio Call is better for a detailed, flowing conversation around complex situations.",
  },
];

/**
 * Borderless editorial trust, expertise, and FAQ section below the consultant grid.
 */
export default function OurExpertsSeoContent() {
  return (
    <section className={classes.seoSection}>
      <Container size={1320} px={{ base: "md", md: "xl" }}>
        <Stack gap="xl">
          <Stack gap="xs">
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

          <SimpleGrid
            cols={{ base: 1, md: 2 }}
            spacing="xl"
            className={classes.trustGrid}
          >
            <Group
              gap="md"
              align="flex-start"
              wrap="nowrap"
              className={classes.trustItem}
            >
              <ThemeIcon size="lg" radius="md" color="aibMaroon" variant="light">
                <ShieldCheck size={18} />
              </ThemeIcon>
              <Stack gap={4}>
                <Title order={3} className={classes.trustTitle}>
                  Rigorous 3-Step Verification
                </Title>
                <Text className={classes.trustCopy}>
                  Every expert on this page passes academic credential checks,
                  live predictive accuracy interviews, and an empathy-focused
                  counseling evaluation.
                </Text>
              </Stack>
            </Group>

            <Group
              gap="md"
              align="flex-start"
              wrap="nowrap"
              className={classes.trustItem}
            >
              <ThemeIcon size="lg" radius="md" color="aibOrange" variant="light">
                <Star size={18} />
              </ThemeIcon>
              <Stack gap={4}>
                <Title order={3} className={classes.trustTitle}>
                  Real Reviews &amp; Transparent Ratings
                </Title>
                <Text className={classes.trustCopy}>
                  Ratings come directly from verified consultation sessions so
                  you can compare experience, languages, and pricing before
                  starting a chat or call.
                </Text>
              </Stack>
            </Group>
          </SimpleGrid>

          <Stack gap="md" className={classes.subSection}>
            <Title order={3} className={classes.subSectionTitle}>
              Explore Specialties
            </Title>
            <SimpleGrid cols={{ base: 1, md: 2 }} spacing="lg">
              {EXPERTISE_AREAS.map((area) => (
                <Box key={area.title} className={classes.expertiseItem}>
                  <Stack gap={6}>
                    <Title order={4} className={classes.expertiseTitle}>
                      {area.title}
                    </Title>
                    <Text className={classes.expertiseCopy}>
                      {area.description}
                    </Text>
                  </Stack>
                </Box>
              ))}
            </SimpleGrid>
          </Stack>

          <Stack gap="md" className={classes.subSection}>
            <Title order={3} className={classes.subSectionTitle}>
              Frequently Asked Questions
            </Title>
            <Accordion
              variant="default"
              classNames={{
                root: classes.faqAccordion,
                item: classes.faqItem,
                control: classes.faqControl,
                panel: classes.faqPanel,
              }}
            >
              {FAQ_ITEMS.map((item) => (
                <Accordion.Item key={item.value} value={item.value}>
                  <Accordion.Control>{item.question}</Accordion.Control>
                  <Accordion.Panel>{item.answer}</Accordion.Panel>
                </Accordion.Item>
              ))}
            </Accordion>
          </Stack>
        </Stack>
      </Container>
    </section>
  );
}
