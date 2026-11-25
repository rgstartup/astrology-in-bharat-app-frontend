"use client";

import React from "react";
import { Container, Title, Text, Badge, Stack } from "@mantine/core";
import { GiLotus, GiFlowerEmblem, GiStarShuriken } from "@repo/design/react-icons";
import styles from "./AstrologyLandingHero.module.css";

export function AstrologyLandingHero() {
  return (
    <section className={styles.hero}>
      {/* Floating Vedic Symbols — primary/gold accents on cream */}
      <div className={styles.bgElements}>
        <div className={styles.glowPrimary} />
        <div className={styles.glowGold} />

        <div className={styles.iconLotus}>
          <GiLotus size={160} />
        </div>

        <div className={styles.iconFlower}>
          <GiFlowerEmblem size={220} />
        </div>

        <div className={styles.iconStar}>
          <GiStarShuriken size={70} />
        </div>
      </div>

      <Container size={1320} className="relative z-10">
        <Stack align="center" ta="center" maw={896} mx="auto" gap="xs">
          <Badge
            variant="light"
            color="orange"
            radius="xl"
            size="lg"
            className={styles.badge}
          >
            Astrology Tools
          </Badge>

          <Title order={1} className={styles.title}>
            Astrology{" "}
            <span className={styles.titleGradient}>
              Tools
            </span>
          </Title>

          <Text className={styles.description}>
            Discover 25+ Vedic astrology tools — daily horoscopes, birth chart analysis, compatibility matching, numerology calculators & remedial consultations
          </Text>
        </Stack>
      </Container>
    </section>
  );
}
