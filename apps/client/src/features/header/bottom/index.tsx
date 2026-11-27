"use client";

import CompanyLogo from "./company-logo";
import HamburgerButton from "./navigation/mobile/hamburger.menu";
import { useState } from "react";
import AskExpertCTA from "./ask-expert.cta";
import NavigationMenu from "./navigation";
import { Box, Group } from "@mantine/core";
import styles from "./bottom.module.css";

const BottomHeaderComponent = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className={styles.root}>
      <div className={styles.container} style={{ backdropFilter: "saturate(160%) blur(8px)" }}>
        <Group align="center" justify="space-between" className={styles.wrapper}>
          {/* Logo + Nav — takes most of the space */}
          <Box component="div" className={styles.logoSide}>
            <nav className="flex items-center">
              {/* Logo */}
              <CompanyLogo />

              {/* Hamburger — mobile only */}
              <HamburgerButton
                isMenuOpen={isMobileMenuOpen}
                setIsMenuOpen={setIsMobileMenuOpen}
              />

              {/* Nav links */}
              <NavigationMenu
                isMobileMenuOpen={isMobileMenuOpen}
                setIsMobileMenuOpen={setIsMobileMenuOpen}
              />
            </nav>
          </Box>

          {/* Ask Expert CTA */}
          <AskExpertCTA />
        </Group>
      </div>
    </div>
  );
};

export default BottomHeaderComponent;
