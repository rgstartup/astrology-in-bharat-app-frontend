import { Box, Group, Paper, SimpleGrid, Text, Title } from "@mantine/core";
import { ArrowRight } from "@repo/design/lucide";
import type { AstrologyTool } from "@/components/astrology-tools/constants/astrology-tools";
import { Link } from "@/i18n/navigation";
import { AstrologyToolIcon } from "./astrology-tool-icon.component";
import styles from "./astrology-hub.module.css";

interface AstrologyFeaturedProps {
  tools: AstrologyTool[];
}

export function AstrologyFeatured({ tools }: AstrologyFeaturedProps) {
  return (
    <Box component="section" aria-labelledby="featured-tools-heading">
      <Title
        id="featured-tools-heading"
        order={2}
        fz="lg"
        fw={700}
        className={styles.sectionHeading}
        mb="sm"
      >
        Essential readings
      </Title>
      <SimpleGrid cols={{ base: 1, sm: 3 }} spacing="md">
        {tools.map((tool) => (
          <Paper
            key={tool.id}
            component={Link}
            href={tool.route}
            withBorder
            radius="lg"
            p="lg"
            className={styles.featuredCard}
          >
            <div>
              <Box mb="sm">
                <AstrologyToolIcon toolId={tool.id} />
              </Box>
              <Title order={3} fz="md" fw={600} className={styles.primaryText}>
                {tool.title}
              </Title>
              <Text fz="sm" className={styles.secondaryText} mt={4}>
                {tool.description}
              </Text>
            </div>
            <Group gap={6} mt="md">
              <Text fz="xs" fw={600} className={styles.primaryAccentText}>
                Open tool
              </Text>
              <ArrowRight
                size={14}
                color="var(--app-primary)"
                aria-hidden="true"
              />
            </Group>
          </Paper>
        ))}
      </SimpleGrid>
    </Box>
  );
}
