"use client";

import React from "react";
import { Button, Paper, Text, Title } from "@mantine/core";
import Link from "next/link";
import styles from "./guidance-cta.module.css";

interface GuidanceCTAProps {
  subtitle?: string;
  title?: string;
  description?: string;
  buttonText?: string;
  buttonLink?: string;
  buttonIcon?: string;
  className?: string;
}

const GuidanceCTA: React.FC<GuidanceCTAProps> = ({
  subtitle = "Personalized Guidance",
  title = "Need Personal Guidance?",
  description = "Connect with our verified experts and get answers to all your questions.",
  buttonText = "Talk to Astrologer",
  buttonLink = "/our-experts",
  buttonIcon = "fa-solid fa-comments",
  className = "",
}) => {
  return (
    <Paper radius="lg" className={`${styles.banner} ${className}`.trim()}>
      <div className="w-full text-center md:text-left">
        {subtitle && (
          <Text c="aibOrange.6" fw={700} fz={{ base: 13, sm: "sm" }} mb={4}>
            {subtitle}
          </Text>
        )}
        <Title
          order={3}
          c="var(--color-text-on-dark)"
          fz={{ base: 15, sm: 19, md: 24 }}
          fw={700}
          lh={1.35}
        >
          {title}
        </Title>
        <Text c="aibMaroon.1" fz="sm" mt={4} maw={672}>
          {description}
        </Text>
      </div>
      <Link href={buttonLink} className="no-underline flex-shrink-0">
        <Button
          component="span"
          size="md"
          radius="md"
          color="aibOrange"
          leftSection={<i className={buttonIcon} />}
        >
          {buttonText}
        </Button>
      </Link>
    </Paper>
  );
};

export default GuidanceCTA;
