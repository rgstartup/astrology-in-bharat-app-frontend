import { Box, Container, Paper, SimpleGrid, Text, Title } from "@mantine/core";
import styles from "./kundali-matching.module.css";

const WHAT_YOU_GET = [
  {
    value: "36",
    title: "Guna Milan",
    description:
      "Total compatibility score calculated across eight traditional Vedic facets.",
  },
  {
    value: "8",
    title: "Ashtakoot analysis",
    description:
      "Detailed Varna, Vashya, Tara, Yoni, Maitri, Gana, Bhakoot, and Nadi breakdown.",
  },
  {
    value: "2",
    title: "Mangal Dosha check",
    description:
      "Individual Mars placement check and cancellation notes for both charts.",
  },
] as const;

/**
 * Server-rendered 3-column summary strip below the matching workspace.
 */
export function WhatYouGet() {
  return (
    <Box component="section" className={styles.whatYouGetBand}>
      <Container size={1360} px={{ base: "md", md: "xl" }}>
        <SimpleGrid cols={{ base: 1, sm: 3 }} spacing="md">
          {WHAT_YOU_GET.map((item) => (
            <Paper
              key={item.title}
              withBorder
              radius="lg"
              p="lg"
              className={styles.whatYouGetCard}
            >
              <Text
                fz={36}
                fw={700}
                c="aibMaroon.7"
                className={styles.whatYouGetNumber}
              >
                {item.value}
              </Text>
              <Title order={3} fz="md" fw={600} c="aibInk.7" mt="xs">
                {item.title}
              </Title>
              <Text fz="sm" c="aibInk.6" mt={4}>
                {item.description}
              </Text>
            </Paper>
          ))}
        </SimpleGrid>
      </Container>
    </Box>
  );
}
