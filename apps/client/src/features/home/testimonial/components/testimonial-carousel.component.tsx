"use client";

import { Avatar, Badge, Card, Group, Text, Title } from "@mantine/core";
import { Swiper, SwiperSlide } from "@repo/design/swiper";
import { Autoplay, Navigation } from "@repo/design/swiper";
import "@repo/design/swiper/css";
import "@repo/design/swiper/css/navigation";
import styles from "../testimonial.module.css";

export interface TestimonialReview {
  id?: string;
  user?: { name?: string; avatar?: string };
  rating?: number;
  comment?: string;
  text?: string;
  tags?: string[];
}

export default function TestimonialCarousel({
  reviews,
  emptyMessage,
}: {
  reviews: TestimonialReview[];
  emptyMessage: string;
}) {
  if (reviews.length === 0) {
    return (
      <Text py="xl" ta="center" c="var(--app-text-muted)" fw={500} fs="italic">
        {emptyMessage}
      </Text>
    );
  }

  return (
    <Swiper
      modules={[Navigation, Autoplay]}
      spaceBetween={24}
      slidesPerView={1}
      speed={800}
      grabCursor
      autoplay={{ delay: 4000, disableOnInteraction: false }}
      breakpoints={{
        640: { slidesPerView: 2, spaceBetween: 24 },
        1024: { slidesPerView: 3, spaceBetween: 30 },
      }}
      className="!pb-10 !pt-4"
    >
      {reviews.map((testimonial, index) => (
        <SwiperSlide key={testimonial.id ?? index} className="h-auto">
          <Card p="lg" radius="lg" className={styles.card}>
            <Group mb="md" wrap="nowrap">
              <Avatar
                src={testimonial.user?.avatar}
                alt={testimonial.user?.name ?? "User"}
                size={56}
                radius="xl"
                color="aibMaroon"
                variant="light"
              >
                {testimonial.user?.name?.charAt(0)?.toUpperCase() ?? "U"}
              </Avatar>
              <div>
                <Title order={3} fz={{ base: "md", md: "lg" }} fw={700} c="var(--app-text)">
                  {testimonial.user?.name}
                </Title>
                <Text fz="sm" c="var(--app-text-secondary)" fw={500}>
                  Verified User
                </Text>
              </div>
            </Group>

            <Text c="var(--app-accent)" fz={24} mb="xs" lts={2} lh={1}>
              {"★".repeat(testimonial.rating ?? 0)}
            </Text>

            {testimonial.tags && testimonial.tags.length > 0 && (
              <Group gap="xs" mb="md">
                {testimonial.tags.map((tag) => (
                  <Badge
                    key={tag}
                    variant="light"
                    color="aibMaroon"
                    size="sm"
                    radius="xl"
                  >
                    {tag}
                  </Badge>
                ))}
              </Group>
            )}

            <Text
              c="var(--app-text-secondary)"
              fz={15}
              lh={1.6}
              fs="italic"
              mb="md"
              style={{ flexGrow: 1 }}
            >
              “{testimonial.comment ?? testimonial.text}”
            </Text>
          </Card>
        </SwiperSlide>
      ))}
    </Swiper>
  );
}
