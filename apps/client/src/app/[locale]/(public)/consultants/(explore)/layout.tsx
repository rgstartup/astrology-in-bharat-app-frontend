import React, { Suspense } from "react";
import classes from "@/features/consultants/explore/components/ExplorePage.module.css";
import { ExploreExpertsProvider } from "@/features/consultants/explore/context/ExploreExpertsContext";
import CardsLoading from "./@cards/loading";
import HeaderLoading from "./@header/loading";

export const dynamic = "force-dynamic";

export default function ExpertsLayout({
  children,
  header,
  cards,
}: {
  children: React.ReactNode;
  header: React.ReactNode;
  sidebar: React.ReactNode;
  cards: React.ReactNode;
}) {
  return (
    <ExploreExpertsProvider>
      <div className={classes.pageRoot}>
        <Suspense fallback={<HeaderLoading />}>{header}</Suspense>

        <div className={classes.gridContainer}>
          <main className={classes.mainGrid}>
            <Suspense fallback={<CardsLoading />}>{cards}</Suspense>
          </main>
          {children}
        </div>
      </div>
    </ExploreExpertsProvider>
  );
}
