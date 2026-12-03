"use client";

import { Accordion, Box, Container, Text } from "@mantine/core";
import { useLocale } from "next-intl";
import styles from "./horoscope.module.css";

const EN_FAQ_ITEMS = [
  {
    value: "what-is",
    title: "What is a Vedic Horoscope?",
    body: "A horoscope is a celestial map representing the positions of the Sun, Moon, and planets at a specific moment. Vedic astrology (Jyotish) interprets these planetary transits (Gochar) against the 12 zodiac signs (Rashis) to illuminate daily opportunities and challenges.",
  },
  {
    value: "sun-vs-moon",
    title: "Sun Sign vs. Moon Sign (Rashi)",
    body: "While Western astrology focuses primarily on your Sun sign, Vedic astrology emphasizes your Moon sign (Rashi) and Ascendant (Lagna) for daily predictions, as the Moon governs the mind, emotions, and fast-moving daily shifts.",
  },
  {
    value: "elements",
    title: "The Four Zodiac Elements",
    body: "The 12 signs are grouped into Fire (Aries, Leo, Sagittarius), Earth (Taurus, Virgo, Capricorn), Air (Gemini, Libra, Aquarius), and Water (Cancer, Scorpio, Pisces)—shaping temperament, motivation, and compatibility.",
  },
  {
    value: "how-to-use",
    title: "How to Use Daily Horoscope & Panchang Together",
    body: "Pair your sign's daily guidance with Today's Panchang timings (Abhijit Muhurat and Rahu Kalam) to plan important calls, launches, or spiritual practices with greater clarity.",
  },
] as const;

const HI_FAQ_ITEMS = [
  {
    value: "what-is",
    title: "वैदिक राशिफल क्या है?",
    body: "राशिफल सूर्य, चंद्रमा और ग्रहों की स्थिति का खगोलीय मानचित्र है। वैदिक ज्योतिष (गोचर) के आधार पर 12 राशियों के लिए दैनिक अवसरों और सावधानियों का मार्गदर्शन प्रदान करता है।",
  },
  {
    value: "sun-vs-moon",
    title: "सूर्य राशि बनाम चंद्र राशि",
    body: "पाश्चात्य ज्योतिष में सूर्य राशि प्रमुख होती है, जबकि वैदिक ज्योतिष में दैनिक फलादेश के लिए चंद्र राशि और लग्न को आधार माना जाता है क्योंकि चंद्रमा मन और दैनिक परिस्थितियों का कारक है।",
  },
  {
    value: "elements",
    title: "चार राशियाँ और उनके तत्व",
    body: "12 राशियों को अग्नि (मेष, सिंह, धनु), पृथ्वी (वृषभ, कन्या, मकर), वायु (मिथुन, तुला, कुंभ) और जल (कर्क, वृश्चिक, मीन) तत्वों में विभाजित किया गया है।",
  },
  {
    value: "how-to-use",
    title: "दैनिक राशिफल और पंचांग का साथ में उपयोग कैसे करें?",
    body: "महत्वपूर्ण निर्णयों, शुभ कार्यों या आध्यात्मिक अभ्यास की योजना बनाने के लिए अपने राशिफल को आज के पंचांग (अभिजीत मुहूर्त व राहुकाल) के साथ देखें।",
  },
] as const;

/**
 * Accessible FAQ accordion section for the `/astrology/horoscope` guide.
 */
export function HoroscopeFaq() {
  const locale = useLocale();
  const isHindi = locale === "hi";
  const items = isHindi ? HI_FAQ_ITEMS : EN_FAQ_ITEMS;
  const heading = isHindi
    ? "राशिफल से जुड़ी महत्वपूर्ण जानकारी"
    : "Everything You Need to Know About Horoscopes";
  const intro = isHindi
    ? "ग्रहों की चाल और वैदिक ज्योतिष के आधार पर अपने दिन को बेहतर ढंग से समझें।"
    : "Understand how planetary transits, Moon sign (Rashi), and daily Muhurat timings work together.";

  return (
    <section className={styles.faqBand}>
      <Container px={{ base: "md", md: "xl" }}>
        <Box className={styles.faqInner}>
          <h2 className="section-heading-premium heading-full-line mb-0">
            <span>{heading}</span>
          </h2>
          <Text fz="sm" c="aibInk.5" mt="xs" mb="lg">
            {intro}
          </Text>

          <Accordion variant="separated" radius="md">
            {items.map((item) => (
              <Accordion.Item key={item.value} value={item.value}>
                <Accordion.Control fw={600}>{item.title}</Accordion.Control>
                <Accordion.Panel>
                  <Text fz="sm" c="aibInk.6" lh={1.65}>
                    {item.body}
                  </Text>
                </Accordion.Panel>
              </Accordion.Item>
            ))}
          </Accordion>
        </Box>
      </Container>
    </section>
  );
}
