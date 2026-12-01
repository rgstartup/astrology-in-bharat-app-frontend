import { Box, Button, Group, Paper, Text, Title } from "@mantine/core";
import { ArrowRight } from "@repo/design/lucide";
import { Link } from "@/i18n/navigation";
import { PATHS } from "@/lib/paths";
import styles from "./astrology-hub.module.css";

export function AstrologyConsultCta() {
  return (
    <Paper
      withBorder
      radius="lg"
      p={{ base: "md", sm: "xl" }}
      className={styles.consultCard}
    >
      <Group justify="space-between" align="center" wrap="wrap" gap="md">
        <Box>
          <Title order={2} fz="md" fw={700} className={styles.sectionHeading}>
            Need a personal birth chart reading?
          </Title>
          <Text fz="sm" className={styles.secondaryText} mt={4}>
            Connect with verified Vedic astrologers via private chat or voice
            call.
          </Text>
        </Box>
        <Button
          component={Link}
          href={PATHS.CONSULTANTS.ROOT}
          color="var(--app-primary)"
          radius="xl"
          mih={44}
          rightSection={<ArrowRight size={15} aria-hidden="true" />}
        >
          Explore Consultants
        </Button>
      </Group>
    </Paper>
  );
}
