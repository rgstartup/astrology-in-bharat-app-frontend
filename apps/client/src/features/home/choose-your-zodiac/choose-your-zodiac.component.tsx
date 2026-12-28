import React from "react";
import { SimpleGrid, Text, Title } from "@mantine/core";
import { ZodiacSignsData } from "@/components/features/services/homePagaData";
import { Link } from "@/i18n/navigation";
import styles from "./choose-your-zodiac.module.css";
import {
  TbZodiacAries,
  TbZodiacTaurus,
  TbZodiacGemini,
  TbZodiacCancer,
  TbZodiacLeo,
  TbZodiacVirgo,
  TbZodiacLibra,
  TbZodiacScorpio,
  TbZodiacSagittarius,
  TbZodiacCapricorn,
  TbZodiacAquarius,
  TbZodiacPisces,
} from "@repo/design/react-icons";
import { getTranslations } from "next-intl/server";

const ZODIAC_HI_MAP: Record<string, { title: string; date: string }> = {
  Aries: { title: "मेष", date: "21 मार्च - 19 अप्रैल" },
  Taurus: { title: "वृषभ", date: "20 अप्रैल - 20 मई" },
  Gemini: { title: "मिथुन", date: "21 मई - 20 जून" },
  Cancer: { title: "कर्क", date: "21 जून - 22 जुलाई" },
  Leo: { title: "सिंह", date: "23 जुलाई - 22 अगस्त" },
  Virgo: { title: "कन्या", date: "23 अगस्त - 22 सितंबर" },
  Libra: { title: "तुला", date: "23 सितंबर - 22 अक्टूबर" },
  Scorpio: { title: "वृश्चिक", date: "23 अक्टूबर - 21 नवंबर" },
  Sagittarius: { title: "धनु", date: "22 नवंबर - 21 दिसंबर" },
  Capricorn: { title: "मकर", date: "22 दिसंबर - 19 जनवरी" },
  Aquarius: { title: "कुंभ", date: "20 जनवरी - 18 फरवरी" },
  Pisces: { title: "मीन", date: "19 फरवरी - 20 मार्च" },
};

interface ChooseYourZodiacProps {
  selectedSignId?: number;
  selectedSignIds?: number[];
  onSelectSign?: (sign: any) => void;
  isDark?: boolean;
}

const ZodiacIcon = ({
  title,
  className,
}: {
  title: string;
  className?: string;
}) => {
  switch (title.toLowerCase()) {
    case "aries":
      return <TbZodiacAries className={className} strokeWidth={1.5} />;
    case "taurus":
      return <TbZodiacTaurus className={className} strokeWidth={1.5} />;
    case "gemini":
      return <TbZodiacGemini className={className} strokeWidth={1.5} />;
    case "cancer":
      return <TbZodiacCancer className={className} strokeWidth={1.5} />;
    case "leo":
      return <TbZodiacLeo className={className} strokeWidth={1.5} />;
    case "virgo":
      return <TbZodiacVirgo className={className} strokeWidth={1.5} />;
    case "libra":
      return <TbZodiacLibra className={className} strokeWidth={1.5} />;
    case "scorpio":
      return <TbZodiacScorpio className={className} strokeWidth={1.5} />;
    case "sagittarius":
      return <TbZodiacSagittarius className={className} strokeWidth={1.5} />;
    case "capricorn":
      return <TbZodiacCapricorn className={className} strokeWidth={1.5} />;
    case "aquarius":
      return <TbZodiacAquarius className={className} strokeWidth={1.5} />;
    case "pisces":
      return <TbZodiacPisces className={className} strokeWidth={1.5} />;
    default:
      return <TbZodiacAries className={className} strokeWidth={1.5} />;
  }
};

const ChooseYourZodiac: React.FC<ChooseYourZodiacProps> = async ({
  selectedSignId,
  selectedSignIds,
  onSelectSign,
  isDark = false,
}) => {
  const t = await getTranslations("Home");
  const authT = await getTranslations("Auth");

  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className="mb-12">
          <h2 className="section-heading-premium">
            <span>{t("chooseYourZodiacSign")}</span>
          </h2>
        </div>

        <SimpleGrid cols={{ base: 2, md: 4, lg: 6 }} spacing={{ base: "md", lg: "lg" }}>
          {ZodiacSignsData.map((sign) => {
            const isSelected =
              selectedSignId === sign.id ||
              (selectedSignIds && selectedSignIds.includes(sign.id as number));
            const hiData = ZODIAC_HI_MAP[sign.title];
            const displayTitle = hiData ? hiData.title : authT("signIn.title");
            const displayDate = hiData ? hiData.date : sign.date;

            const cardClass = isSelected
              ? `${styles.card} ${styles.cardSelected}`
              : styles.card;

            const cardContent = (
              <div className={cardClass}>
                <div className={styles.iconRing}>
                  <div className={`${styles.dot} ${styles.dotTopRight}`} />
                  <div className={`${styles.dot} ${styles.dotBottomLeft}`} />
                  <div className={`${styles.dot} ${styles.dotMidLeft}`} />
                  <ZodiacIcon title={sign.title} className="w-10 h-10" />
                </div>
                <div className="text-center">
                  <Title
                    order={3}
                    fz={14}
                    fw={700}
                    c={isSelected ? "var(--color-text-on-dark)" : "var(--app-text)"}
                  >
                    {displayTitle}
                  </Title>
                  <Text
                    fz={12}
                    c={isSelected ? "var(--color-text-on-dark-muted)" : "var(--app-text-secondary)"}
                  >
                    ({sign.title})
                  </Text>
                </div>
                <Text
                  fz={10}
                  fw={500}
                  mt="xs"
                  ta="center"
                  c={isSelected ? "var(--color-text-on-dark-muted)" : "var(--app-text-secondary)"}
                >
                  {displayDate}
                </Text>
              </div>
            );

            if (onSelectSign) {
              return (
                <div key={sign.id} onClick={() => onSelectSign(sign)}>
                  {cardContent}
                </div>
              );
            }

            return (
              <Link
                href={`/astrology/horoscope?sign=${sign.title.toLowerCase()}`}
                key={sign.id}
                className={styles.signLink}
              >
                {cardContent}
              </Link>
            );
          })}
        </SimpleGrid>
      </div>
    </section>
  );
};

export default ChooseYourZodiac;
