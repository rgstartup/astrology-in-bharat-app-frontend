"use client";

import { Accordion } from "@mantine/core";
import { Plus } from "@repo/design/lucide";
import styles from "../faq.module.css";

export interface FaqItem {
  question: string;
  answer: string;
}

interface FaqAccordionProps {
  items: FaqItem[];
}

/**
 * Client Mantine Accordion displaying home page FAQs with crisp
 * warm-editorial styling and animated Lucide Plus chevron.
 */
export function FaqAccordion({ items }: FaqAccordionProps) {
  return (
    <Accordion
      variant="separated"
      radius="md"
      defaultValue={items[0]?.question}
      chevron={<Plus size={18} strokeWidth={2} />}
      classNames={{
        root: styles.accordionRoot,
        item: styles.item,
        control: styles.control,
        label: styles.label,
        chevron: styles.chevron,
        panel: styles.panel,
        content: styles.content,
      }}
    >
      {items.map((item) => (
        <Accordion.Item key={item.question} value={item.question}>
          <Accordion.Control>{item.question}</Accordion.Control>
          <Accordion.Panel>{item.answer}</Accordion.Panel>
        </Accordion.Item>
      ))}
    </Accordion>
  );
}
