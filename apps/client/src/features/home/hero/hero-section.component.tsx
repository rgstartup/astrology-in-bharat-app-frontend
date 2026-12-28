import Image from "next/image";
import {
  Badge,
  Button,
  Card,
  Container,
  Stack,
  Text,
  ThemeIcon,
  Title,
} from "@mantine/core";
import { Link } from "@/i18n/navigation";
import { getTranslations } from "next-intl/server";
import type HomeMessages from "@messages/en/home.json";
import { HeroFeatureCards } from "./components/hero-feature-cards.component";
import styles from "./hero-section.module.css";

const HeroSection = async () => {
  const t = await getTranslations("Home");
  const features = t.raw("hero.features") as typeof HomeMessages.hero.features;

  return (
    <section className={styles.section}>
      <div className={styles.inner}>
        <Container px={{ base: "md", md: "xl", lg: 64 }}>
          <Card
            withBorder
            radius="md"
            shadow="sm"
            padding="xl"
            className={styles.heroCard}
          >
            <div className="flex flex-col-reverse lg:flex-row items-center gap-6 overflow-visible">
              <div className="w-full lg:w-[58%]">
                <div className={styles.contentCol}>
                  <Stack gap="sm" align="flex-start" className="relative z-[9]">
                    <Badge
                      variant="light"
                      color="aibOrange"
                      size="lg"
                      radius="xl"
                      tt="none"
                      fw={600}
                    >
                      {t("hero.trustBadge")}
                    </Badge>

                    <Title
                      order={1}
                      fz={{ base: 28, sm: 34, md: 40, lg: 50 }}
                      lh={1.15}
                      c="var(--app-text)"
                    >
                      {t("hero.title")}
                    </Title>

                    <Title
                      order={2}
                      fz={{ base: 16, sm: 18, md: 20, lg: 24 }}
                      fw={600}
                      c="var(--app-primary)"
                      lh={1.3}
                    >
                      {t("hero.subtitle")}
                    </Title>

                    <Text
                      fz={{ base: "sm", md: "md" }}
                      c="var(--app-text-secondary)"
                    >
                      {t("hero.description")}
                    </Text>

                    <Stack
                      gap={6}
                      component="ul"
                      p={0}
                      m={0}
                      className="list-none"
                    >
                      {features.map((point) => (
                        <li
                          key={point}
                          className="flex items-start md:items-center gap-2.5 py-0.5"
                        >
                          <ThemeIcon
                            size={22}
                            radius="xl"
                            color="aibOrange"
                            variant="filled"
                          >
                            {/* <i className="fa-solid fa-check text-[11px]" /> */}
                          </ThemeIcon>
                          <Text
                            fz={{ base: "sm", md: "md" }}
                            c="var(--app-text)"
                          >
                            {point}
                          </Text>
                        </li>
                      ))}
                    </Stack>

                    <Link
                      href="/consultants"
                      className="no-underline inline-block mt-2"
                    >
                      <Button component="span" radius="xl" size="lg">
                        {t("hero.startConsultationBtn")}
                      </Button>
                    </Link>
                  </Stack>
                </div>
              </div>

              <div className="w-full lg:w-[42%] overflow-visible mt-6 lg:mt-0 mb-4 lg:mb-0">
                <div className={styles.illustrationWrap}>
                  <div className={styles.wheelWrap}>
                    <Image
                      src="/images/Expert-h.png"
                      alt="Expert background"
                      fill
                      sizes="(max-width: 1024px) 100vw, 42vw"
                      className={styles.wheelSpin}
                      loading="eager"
                    />
                  </div>
                  <Image
                    src="/images/Expert.png"
                    alt="Expert"
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    priority
                    className={styles.expertImg}
                  />
                </div>
              </div>
            </div>
          </Card>

          <HeroFeatureCards />
        </Container>
      </div>
    </section>
  );
};

export default HeroSection;
