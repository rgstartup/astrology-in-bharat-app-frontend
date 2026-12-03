import { Box, Container, Text, Title } from "@mantine/core";
import { ChevronDown } from "@repo/design/lucide";
import styles from "./kundali-matching.module.css";

const GUIDE_ITEMS = [
  {
    id: "how-it-works",
    title: "How does Kundali matching work?",
    body: "[Add your explanation here]",
  },
  {
    id: "eight-kootas",
    title: "What are the 8 Kootas in Ashtakoot Milan?",
    body: "[Add your explanation here]",
  },
  {
    id: "date-time-place",
    title: "Date, time and place vs. name matching",
    body: "[Add your explanation here]",
  },
  {
    id: "consult-astrologer",
    title: "When should you consult a Vedic astrologer?",
    body: "[Add your explanation here]",
  },
] as const;

/**
 * Server-rendered Ashtakoota guide using native details/summary (zero client JS).
 */
export function MatchingGuide() {
  return (
    <Box component="section" className={styles.guideBand}>
      <Container size={1360} px={{ base: "md", md: "xl" }}>
        <Box maw={860}>
          <Title order={2} fz={{ base: 24, sm: 28 }} fw={700} c="aibMaroon.7">
            Kundali Matching &amp; Ashtakoota guide
          </Title>
          <Text fz="sm" c="aibInk.6" mt={6} mb="lg">
            Understand how Guna Milan, Ashtakoot analysis, and Mangal Dosha work
            together.
          </Text>

          <Box className={styles.faqList}>
            {GUIDE_ITEMS.map((item) => (
              <details key={item.id} className={styles.faqItem}>
                <summary className={styles.faqSummary}>
                  <span>{item.title}</span>
                  <ChevronDown
                    size={18}
                    className={styles.faqChevron}
                    aria-hidden="true"
                  />
                </summary>
                <div className={styles.faqBody}>
                  <Text fz="sm" c="aibInk.6">
                    {item.body}
                  </Text>
                </div>
              </details>
            ))}
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
