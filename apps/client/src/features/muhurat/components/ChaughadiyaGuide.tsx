"use client";

import { useState } from "react";
import { AlertTriangle, ChevronDown, Flame, Star } from "@repo/design/lucide";
import { cx } from "@repo/design/cn";
import { CHAUGHADIYA_GUIDE, getQualityMeta } from "../utils/muhurat-helpers";
import type { ChaughadiyaType } from "../types/chaughadiya";
import classes from "./muhurat-page.module.css";

function GuideQualityIcon({ type }: { type: ChaughadiyaType }) {
  if (type === "Auspicious" || type === "Most Auspicious") {
    return <Star size={14} className={classes.guideIconAuspicious} />;
  }
  if (type === "Good") {
    return <Flame size={14} className={classes.guideIconGood} />;
  }
  return <AlertTriangle size={14} className={classes.guideIconInauspicious} />;
}

export function ChaughadiyaGuide() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section className={classes.guideSection} aria-label="Chaughadiya guide">
      <div className={classes.guideDetails}>
        <button
          type="button"
          className={classes.guideSummary}
          onClick={() => setIsOpen((v) => !v)}
          aria-expanded={isOpen}
        >
          <span className={classes.guideSummaryContent}>
            <span className={classes.guideTitle}>Chaughadiya Guide</span>
            <span className={classes.guideSubtitle}>
              Traditional significance of each period
            </span>
          </span>
          <span
            className={cx(
              classes.guideChevron,
              isOpen && classes.guideChevronOpen,
            )}
          >
            <ChevronDown size={18} />
          </span>
        </button>

        {isOpen && (
          <div className={classes.guideContent}>
            <div className={classes.guideGrid}>
              {CHAUGHADIYA_GUIDE.map((item) => {
                const quality = getQualityMeta(item.type);
                return (
                  <div key={item.name} className={classes.guideCard}>
                    <div className={classes.guideCardHeader}>
                      <span
                        className={classes.guideTypeIndicator}
                        style={{ backgroundColor: quality.color }}
                      />
                      <GuideQualityIcon type={item.type} />
                      <div className={classes.guideNames}>
                        <span className={classes.guideName}>{item.name}</span>
                        <span className={classes.guideSanskritName}>
                          {item.sanskritName}
                        </span>
                      </div>
                      <span
                        className={classes.typeBadge}
                        style={{
                          color: quality.color,
                          backgroundColor: quality.bg,
                          borderColor: quality.border,
                        }}
                      >
                        {quality.label}
                      </span>
                    </div>
                    <p className={classes.guideDescription}>
                      {item.description}
                    </p>
                    <p className={classes.guideSignificance}>
                      {item.significance}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
