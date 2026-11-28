"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { Affix, Button } from "@mantine/core";
import { PATHS } from "@repo/routes";
import { usePathname } from "@/i18n/navigation";
import styles from "./ask-expert.module.css";

/**
 * Floating bottom-right CTA button linking to the Consultants directory.
 */
const AskExpertCTA = () => {
  const t = useTranslations("Header");
  const pathname = usePathname();
  const isConsultantProfile = /^\/consultants\/[^/]+/.test(pathname || "");

  return (
    <Affix position={{ bottom: 20, right: 20 }} zIndex={90}>
      <Button
        component="a"
        href={PATHS.CONSULTANTS.ROOT}
        variant={isConsultantProfile ? "outline" : "filled"}
        color="garnet"
        bg={isConsultantProfile ? "white" : undefined}
        size="md"
        radius="xl"
        className={styles.floatingBtn}
        leftSection={
          <Image
            src="/images/chat.svg"
            alt=""
            width={16}
            height={16}
            style={{
              width: "auto",
              filter: isConsultantProfile ? "none" : "brightness(0) invert(1)",
            }}
          />
        }
      >
        {t("askExpert")}
      </Button>
    </Affix>
  );
};

export default AskExpertCTA;
