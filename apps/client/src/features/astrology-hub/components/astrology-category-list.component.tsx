import { Badge, Box, Button, Group, Paper, Stack, Text, Title } from "@mantine/core";
import { ArrowRight, SearchX } from "@repo/design/lucide";
import type {
  AstrologyTool,
  ToolCategoryConfig,
} from "@/components/astrology-tools/constants/astrology-tools";
import { Link } from "@/i18n/navigation";
import { AstrologyToolIcon } from "./astrology-tool-icon.component";
import styles from "./astrology-hub.module.css";

function ToolIndexRow({ tool }: { tool: AstrologyTool }) {
  return (
    <Link href={tool.route} className={styles.toolRow}>
      <Group gap="sm" align="center" wrap="nowrap" style={{ minWidth: 0 }}>
        <AstrologyToolIcon toolId={tool.id} />
        <Box style={{ minWidth: 0 }}>
          <Text fz="sm" fw={600} className={styles.primaryText} truncate="end">
            {tool.title}
          </Text>
          <Text fz="xs" className={styles.secondaryText} lineClamp={1}>
            {tool.description}
          </Text>
        </Box>
      </Group>
      <ArrowRight size={15} className={styles.toolArrow} aria-hidden="true" />
    </Link>
  );
}

interface AstrologyCategoryListProps {
  categories: ToolCategoryConfig[];
  searchQuery: string;
  onReset: () => void;
}

export function AstrologyCategoryList({
  categories,
  searchQuery,
  onReset,
}: AstrologyCategoryListProps) {
  if (categories.length === 0) {
    return (
      <Paper withBorder radius="lg" p="xl" className={styles.categoryCard}>
        <Stack align="center" gap="sm" py="md">
          <SearchX
            size={28}
            color="var(--app-primary)"
            aria-hidden="true"
          />
          <Title order={3} fz="md" fw={600} className={styles.primaryText}>
            No matching tools found
          </Title>
          <Text fz="sm" className={styles.secondaryText} ta="center">
            No astrology tools matched &ldquo;{searchQuery.trim()}&rdquo;.
          </Text>
          <Button
            type="button"
            variant="light"
            color="var(--app-primary)"
            radius="xl"
            mih={44}
            onClick={onReset}
          >
            Reset filters
          </Button>
        </Stack>
      </Paper>
    );
  }

  return (
    <Stack gap="lg">
      {categories.map((category) => (
        <Paper
          key={category.id}
          component="section"
          withBorder
          radius="lg"
          p={{ base: "md", sm: "lg" }}
          className={styles.categoryCard}
        >
          <Group
            justify="space-between"
            align="center"
            className={styles.categoryHeader}
            mb="sm"
          >
            <Title order={2} fz="md" fw={700} className={styles.sectionHeading}>
              {category.headline}
            </Title>
            <Badge
              variant="light"
              color="var(--app-primary)"
              radius="xl"
              size="sm"
            >
              {category.tools.length}
            </Badge>
          </Group>

          <Box className={styles.toolGrid}>
            {category.tools.map((tool) => (
              <ToolIndexRow key={tool.id} tool={tool} />
            ))}
          </Box>
        </Paper>
      ))}
    </Stack>
  );
}
