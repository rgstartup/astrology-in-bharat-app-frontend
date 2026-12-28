import React from "react";
import HeroSection from "@/features/home/hero";
import { BrowseByCategory } from "@/features/home/browse-by-category";
import WhyChooseUs from "@/features/home/why-choose-us";
import CTA from "@/features/home/cta";
import ClientLayout from "@/components/layout/ClientLayout";

export default function HomeLayout({
  experts,
  horoscope,
  panchang,
  testimonials,
}: {
  children: React.ReactNode;
  experts: React.ReactNode;
  horoscope: React.ReactNode;
  panchang: React.ReactNode;
  testimonials: React.ReactNode;
}) {
  return (
    <ClientLayout>
      <HeroSection />
      {experts}
      <BrowseByCategory />
      {horoscope}
      {panchang}
      <WhyChooseUs />
      {testimonials}
      <CTA />
    </ClientLayout>
  );
}
