"use client";

import React from "react";
import Link from "next/link";
import { Container, Text, Title } from "@mantine/core";
import { PATHS } from "@repo/routes";
import styles from "./Footer.module.css";

const footerCopy = {
  aboutText:
    "Astrology in Bharat is India's trusted astrology platform offering accurate guidance through verified experts using authentic Indian astrology systems.",
  freeCalculator: "Free Calculator",
  astrologyServices: "Astrology Services",
  importantLinks: "Important Links",
  helpfulInfo: "Helpful Info",
  marriageAge: "Marriage Age",
  dahejCalculator: "Dahej Calculator",
  loveCompatibility: "Love Compatibility",
  luckyNumber: "Lucky Number",
  lifePath: "Life Path",
  nakshatraFinder: "Nakshatra Finder",
  onlinePuja: "Online Puja",
  talkToExpert: "Talk to Expert",
  kundliMatching: "Kundli Matching",
  numerologyReport: "Numerology Report",
  dailyHoroscope: "Daily Horoscope",
  expertLogin: "Expert Login",
  expertRegistration: "Expert Registration",
  userRegistration: "User Registration",
  merchantLogin: "Merchant Login",
  merchantRegistration: "Merchant Registration",
  shubhMuhurat: "Hindu Calendar",
  shopProducts: "Shop Our Products",
  aboutUs: "About Us",
  contactUs: "Contact Us",
  refundPolicy: "Refund Policy",
  privacyPolicy: "Privacy Policy",
  termsConditions: "Terms & Conditions",
  copyrightNotice: "Copyright Notice",
  copyright:
    "© 2026 Astrology in Bharat (Powered by Astrology in Bharat Services). All Rights Reserved.",
} as const;

type FooterLinkItem = {
  label: string;
  href: string;
  external?: boolean;
};

const SOCIAL_LINKS = [
  { icon: "fa-facebook", href: "#", label: "Facebook" },
  { icon: "fa-instagram", href: "#", label: "Instagram" },
  { icon: "fa-youtube", href: "#", label: "YouTube" },
  { icon: "fa-linkedin-in", href: "#", label: "LinkedIn" },
  { icon: "fa-pinterest", href: "#", label: "Pinterest" },
];

function FooterNavLink({ item }: { item: FooterLinkItem }) {
  if (item.external) {
    return (
      <a
        href={item.href}
        target="_blank"
        rel="noopener noreferrer"
        className={styles.navLink}
      >
        <i className={`fa-solid fa-angle-right ${styles.chevron}`} />
        <span>{item.label}</span>
      </a>
    );
  }

  return (
    <Link href={item.href} className={styles.navLink}>
      <i className={`fa-solid fa-angle-right ${styles.chevron}`} />
      <span>{item.label}</span>
    </Link>
  );
}

/**
 * Dark-anchored site footer styled with Mantine CSS variables (`jet.9`, `carrot.6`).
 */
export default function Footer() {
  const columns: Array<{ title: string; links: FooterLinkItem[] }> = [
    {
      title: footerCopy.freeCalculator,
      links: [
        {
          label: footerCopy.marriageAge,
          href: PATHS.ASTROLOGY.CALCULATOR.MARRIAGE_AGE_CALCULATOR,
        },
        {
          label: footerCopy.dahejCalculator,
          href: PATHS.ASTROLOGY.CALCULATOR.DAHEJ_CALCULATOR,
        },
        {
          label: footerCopy.loveCompatibility,
          href: PATHS.ASTROLOGY.CALCULATOR.LOVE_COMPATIBILITY_CALCULATOR,
        },
        {
          label: footerCopy.luckyNumber,
          href: PATHS.ASTROLOGY.CALCULATOR.LUCKY_NUMBER_CALCULATOR,
        },
        {
          label: footerCopy.lifePath,
          href: PATHS.ASTROLOGY.CALCULATOR.LIFE_PATH_CALCULATOR,
        },
        {
          label: footerCopy.nakshatraFinder,
          href: PATHS.ASTROLOGY.CALCULATOR.NAKSHATRA_FINDER,
        },
      ],
    },
    {
      title: footerCopy.astrologyServices,
      links: [
        { label: footerCopy.onlinePuja, href: PATHS.ONLINE_PUJA },
        { label: footerCopy.talkToExpert, href: "/our-experts" },
        { label: footerCopy.dailyHoroscope, href: PATHS.ASTROLOGY.HOROSCOPE },
        {
          label: footerCopy.kundliMatching,
          href: PATHS.ASTROLOGY.KUNDALI_MATCHING,
        },
        {
          label: footerCopy.numerologyReport,
          href: PATHS.ASTROLOGY.CALCULATOR.NAME_NUMEROLOGY_CALCULATOR,
        },
        { label: footerCopy.shubhMuhurat, href: PATHS.HINDU_CALENDAR },
      ],
    },
    {
      title: footerCopy.importantLinks,
      links: [
        {
          label: footerCopy.expertLogin,
          href: "https://astrology-in-bharat-app-expert-dash.vercel.app/",
          external: true,
        },
        {
          label: footerCopy.expertRegistration,
          href: "https://astrology-in-bharat-app-expert-dash.vercel.app/register",
          external: true,
        },
        { label: footerCopy.userRegistration, href: "/register" },
        {
          label: footerCopy.merchantLogin,
          href: "http://localhost:3004/login",
          external: true,
        },
        {
          label: footerCopy.merchantRegistration,
          href: "http://localhost:3004/register",
          external: true,
        },
        { label: footerCopy.shopProducts, href: PATHS.BUY_PRODUCTS },
      ],
    },
    {
      title: footerCopy.helpfulInfo,
      links: [
        { label: footerCopy.refundPolicy, href: PATHS.REFUND_POLICY },
        { label: footerCopy.privacyPolicy, href: PATHS.PRIVACY_POLICY },
        {
          label: footerCopy.termsConditions,
          href: PATHS.TERMS_AND_CONDITIONS,
        },
        { label: footerCopy.copyrightNotice, href: PATHS.COPYRIGHT },
        { label: footerCopy.aboutUs, href: "/about" },
        { label: footerCopy.contactUs, href: "/contact-us" },
      ],
    },
  ];

  return (
    <footer className={styles.footer}>
      <Container px={{ base: "md", md: "xl", lg: 48 }}>
        <div className={styles.grid}>
          <div className={styles.brandCol}>
            <img
              src="/images/web-logo-white.png"
              alt="Astrology in Bharat Logo"
              className={styles.logo}
            />
            <Text fz={{ base: "xs", md: "sm" }} className={styles.aboutText}>
              {footerCopy.aboutText}
            </Text>

            <ul className={styles.socialList}>
              {SOCIAL_LINKS.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    aria-label={social.label}
                    className={styles.socialLink}
                  >
                    <i className={`fa-brands ${social.icon} text-sm`} />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.linksGrid}>
            {columns.map((col) => (
              <div key={col.title}>
                <Title
                  order={4}
                  fz={{ base: "sm", md: "md" }}
                  fw={600}
                  className={styles.colTitle}
                >
                  {col.title}
                </Title>
                <ul className={styles.linkList}>
                  {col.links.map((item) => (
                    <li key={item.label}>
                      <FooterNavLink item={item} />
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </Container>

      <div className={styles.copyrightBar}>
        <Text fz={13} fw={500} className={styles.copyrightText}>
          {footerCopy.copyright}
        </Text>
      </div>
    </footer>
  );
}
