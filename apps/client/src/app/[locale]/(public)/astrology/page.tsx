import { AstrologyLandingHero, toolCategories } from "@/components/astrology-tools";
import { ToolRowSection, ToolSplitSection, ToolBentoSection, ToolListSection } from "@/components/astrology-tools";

const layoutByCategory: Record<string, React.ComponentType<{ category: typeof toolCategories[0]; showEyebrow?: boolean }>> = {
  "daily-guidance": ToolRowSection,
  "birth-chart-compatibility": ToolSplitSection,
  "calculators": ToolBentoSection,
  "remedies-consultations": ToolListSection,
};

export default async function AstrologyPage() {
  return (
    <>
      <AstrologyLandingHero />
      {toolCategories.map((category, index) => {
        const Layout = layoutByCategory[category.id];
        if (!Layout) return null;
        return (
          <Layout
            key={category.id}
            category={category}
            showEyebrow={index === 0}
          />
        );
      })}
    </>
  );
}