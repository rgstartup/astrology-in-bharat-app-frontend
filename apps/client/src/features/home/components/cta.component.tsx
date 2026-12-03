import { Container } from "@mantine/core";
import GuidanceCTA from "@/components/features/home/GuidanceCTA";
import { getTranslations } from "next-intl/server";

const CTA = async () => {
  const t = await getTranslations("Home.cta");
  return (
    <section
      className="py-12 md:py-16"
      style={{ backgroundColor: "var(--app-surface)" }}
    >
      <Container px={{ base: "md", md: "xl", lg: 64 }}>
        <GuidanceCTA
          subtitle=""
          title={t("title")}
          description={t("subtitle")}
          buttonText={t("btn")}
          buttonLink="/our-experts"
          buttonIcon="fa-solid fa-comments"
        />
      </Container>
    </section>
  );
};

export default CTA;
