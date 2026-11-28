import Image from "next/image";
import { Card, Container, Stack, Text, ThemeIcon, Title } from "@mantine/core";
import homepageData from "../data/services.data.json";
import { getTranslations } from "next-intl/server";
import HomeMessages from "@messages/en/home.json";
import styles from "./why-choose-us.module.css";

const WhyChooseUs = async () => {
  const t = await getTranslations("Home");

  const reasons = t.raw(
    "whyChooseUs.reasons",
  ) as typeof HomeMessages.whyChooseUs.reasons;

  const leftItems = homepageData.whyChooseUs.slice(0, 3);
  const rightItems = homepageData.whyChooseUs.slice(3, 6);

  return (
    <section className={styles.section}>
      <Container px={{ base: "md", md: "xl" }}>
        <div className={`mb-8 md:mb-12 ${styles.headerWrap}`}>
          <h2 className="section-heading-premium uppercase mb-0">
            <span>{t("whyChooseUs.title")}</span>
          </h2>
          <Text fz="sm" fw={500} c="jet.1" mt="xs" maw={560}>
            {t("whyChooseUs.subtitle")}
          </Text>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-center">
          <Stack gap="md" className="md:col-span-4">
            {leftItems.map((item, index) => (
              <Card key={item.id} p="lg" radius="lg" className={styles.card}>
                <ThemeIcon
                  size={56}
                  radius="xl"
                  color="carrot"
                  c="jet.7"
                  variant="filled"
                  mb="md"
                >
                  <i className={`fa-solid ${item.icon} text-xl`} />
                </ThemeIcon>
                <Title order={3} fz={{ base: "sm", md: "md" }} fw={700} c="white">
                  {reasons[index]}
                </Title>
              </Card>
            ))}
          </Stack>

          <div className={`md:col-span-4 ${styles.centerCol}`}>
            <div className={styles.wheelBackdrop}>
              <Image
                src="/images/horoscope-round2.png"
                width={420}
                height={420}
                className={styles.wheelImg}
                alt="zodiac wheel"
              />
            </div>

            <Image
              src="/images/astro.png"
              alt="expert mascot"
              width={320}
              height={320}
              className={styles.mascotImg}
            />
          </div>

          <Stack gap="md" className="md:col-span-4">
            {rightItems.map((item, index) => (
              <Card key={item.id} p="lg" radius="lg" className={styles.card}>
                <ThemeIcon
                  size={56}
                  radius="xl"
                  color="carrot"
                  c="jet.7"
                  variant="filled"
                  mb="md"
                >
                  <i className={`fa-solid ${item.icon} text-xl`} />
                </ThemeIcon>
                <Title order={3} fz={{ base: "sm", md: "md" }} fw={700} c="white">
                  {reasons[index + 3]}
                </Title>
              </Card>
            ))}
          </Stack>
        </div>
      </Container>
    </section>
  );
};

export default WhyChooseUs;
