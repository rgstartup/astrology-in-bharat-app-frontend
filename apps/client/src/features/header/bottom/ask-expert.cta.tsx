"use client";

import { usePathname } from "@/i18n/navigation";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { PATHS } from "@repo/routes";
import { Button } from "@mantine/core";
import styles from "./ask-expert.module.css";

const AskExpertCTA = () => {
  const t = useTranslations("Header");
  const pathname = usePathname();
  const isConsultantProfile = /^\/consultants\/[^/]+/.test(pathname || "");

  return (
    <div className={styles.ctaWrap}>
      <Button
        component="a"
        href={PATHS.CONSULTANTS.ROOT}
        variant={isConsultantProfile ? "outline" : "filled"}
        color="orange"
        size="xs"
        leftSection={
          <Image
            src="/images/chat.svg"
            alt="chat"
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
    </div>
  );
};

export default AskExpertCTA;
