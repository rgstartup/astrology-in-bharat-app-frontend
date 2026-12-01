import { KundaliMatchingRoot } from "@/features/kundali-matching/components/kundali-matching.root";
import { MatchingGuide } from "@/features/kundali-matching/components/matching-guide.component";
import { MatchingHero } from "@/features/kundali-matching/components/matching-hero.component";
import { WhatYouGet } from "@/features/kundali-matching/components/what-you-get.component";

export default function KundaliMatchingByNamePage() {
  return (
    <>
      <MatchingHero />
      <KundaliMatchingRoot />
      <WhatYouGet />
      <MatchingGuide />
    </>
  );
}
