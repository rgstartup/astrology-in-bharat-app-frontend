import { Suspense } from "react";
import { Container, SimpleGrid, Skeleton, Title } from "@mantine/core";
import { getTranslations } from "next-intl/server";

import type HomeMessages from "@messages/en/home.json";
import { clientAPI } from "@/actions";

import TestimonialCarousel, {
  type TestimonialReview,
} from "./testimonial-carousel.component";
import styles from "./testimonial.module.css";

function TestimonialSkeleton() {
  return (
    <section className={styles.section}>
      <Container px={{ base: "md", md: "xl", lg: 64 }}>
        <Skeleton height={36} width={256} radius="sm" />
        <SimpleGrid cols={{ base: 1, md: 2, lg: 3 }} spacing="lg" py="lg">
          {Array.from({ length: 3 }, (_, index) => (
            <Skeleton key={index} height={256} radius="lg" />
          ))}
        </SimpleGrid>
      </Container>
    </section>
  );
}

async function TestimonialContent() {
  const t = await getTranslations("Home");
  const fallbackReviews = (
    t.raw("testimonials.list") as typeof HomeMessages.testimonials.list
  ).map((review, index): TestimonialReview => ({
    id: `fallback-${index}`,
    user: { name: review.name },
    rating: 5,
    text: review.text,
  }));

  const result = await clientAPI.get<TestimonialReview[]>(
    "/reviews/platform/approved?limit=6",
  );
  const displayedReviews =
    result.ok && Array.isArray(result.data) && result.data.length > 0
      ? result.data
      : fallbackReviews;

  return (
    <section className={styles.section}>
      <Container px={{ base: "md", md: "xl", lg: 64 }}>
        <Title
          order={2}
          fz={{ base: 20, md: 32 }}
          fw={600}
          className={styles.heading}
        >
          <span className={styles.headingAccent}>
            {t("testimonials.title")}
          </span>
        </Title>
        <div className="py-2">
          <TestimonialCarousel
            reviews={displayedReviews}
            emptyMessage="Be the first to share your experience!"
          />
        </div>
      </Container>
    </section>
  );
}

export default function Testimonial() {
  return (
    <Suspense fallback={<TestimonialSkeleton />}>
      <TestimonialContent />
    </Suspense>
  );
}
