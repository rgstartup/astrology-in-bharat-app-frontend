import React from "react";
import HeroSection from "@/features/home/components/hero-section.component";
import WhyChooseUs from "@/features/home/components/why-choose-us.component";
import CTA from "@/features/home/components/cta.component";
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
      {horoscope}
      {panchang}
      <WhyChooseUs />
      {testimonials}
      <CTA />
    </ClientLayout>
  );
}
