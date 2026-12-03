import { Box, Card, Container, SimpleGrid, Skeleton, Stack } from "@mantine/core";
import { AstrologyHero } from "@/components/common/AstrologyHero";
import classes from "@/features/muhurat/components/muhurat-page.module.css";

const MUHURAT_BREADCRUMBS = [
  { label: "Home", href: "/" },
  { label: "Astrology", href: "/astrology" },
  { label: "Muhurat" },
];

export default function MuhuratLoading() {
  return (
    <Box className={classes.page}>
      <AstrologyHero breadcrumbs={MUHURAT_BREADCRUMBS} align="left">
        <Stack gap={10}>
          <Skeleton height={38} width={180} radius="md" opacity={0.22} />
          <Skeleton height={36} width={320} radius="xl" opacity={0.25} />
        </Stack>
      </AstrologyHero>

      <Box className={classes.summarySection}>
        <Container fluid px={0}>
          <Skeleton height={22} width={220} radius="md" mb="md" />
          <SimpleGrid cols={{ base: 1, sm: 2, lg: 5 }} spacing="md">
            {Array.from({ length: 5 }).map((_, index) => (
              <Skeleton key={index} height={116} radius="md" />
            ))}
          </SimpleGrid>
        </Container>
      </Box>

      <Box className={classes.summarySection}>
        <Skeleton height={22} width={180} radius="md" mb="md" />
        <Card withBorder radius="md" padding="lg">
          <Skeleton height={420} radius="sm" />
        </Card>
      </Box>

      <Box className={classes.scheduleSection}>
        <Skeleton height={22} width={140} radius="md" />
        <SimpleGrid cols={{ base: 1, sm: 2, lg: 4 }} spacing="md">
          {Array.from({ length: 8 }).map((_, index) => (
            <Skeleton key={index} height={108} radius="md" />
          ))}
        </SimpleGrid>
      </Box>
    </Box>
  );
}
