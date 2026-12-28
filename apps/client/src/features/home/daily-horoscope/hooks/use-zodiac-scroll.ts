import { useCallback, useEffect, useRef, useState } from "react";

const SCROLL_DISTANCE = 280;
const EDGE_THRESHOLD = 4;

function getScrollBehavior(): ScrollBehavior {
  if (typeof window === "undefined") {
    return "auto";
  }
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ? "auto"
    : "smooth";
}

/**
 * Horizontal scroll controller for the home daily-horoscope zodiac strip.
 * Tracks edge states for chevron buttons and keeps the active sign centered.
 */
export function useZodiacScroll(activeSign: string) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const updateEdgeState = useCallback(() => {
    const el = scrollRef.current;
    if (!el) {
      return;
    }
    setCanScrollLeft(el.scrollLeft > EDGE_THRESHOLD);
    setCanScrollRight(
      el.scrollLeft + el.clientWidth < el.scrollWidth - EDGE_THRESHOLD,
    );
  }, []);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) {
      return;
    }

    updateEdgeState();
    el.addEventListener("scroll", updateEdgeState, { passive: true });

    const resizeObserver = new ResizeObserver(updateEdgeState);
    resizeObserver.observe(el);

    return () => {
      el.removeEventListener("scroll", updateEdgeState);
      resizeObserver.disconnect();
    };
  }, [updateEdgeState]);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) {
      return;
    }

    const timeoutId = window.setTimeout(() => {
      const activeEl = el.querySelector<HTMLElement>('[data-active="true"]');
      activeEl?.scrollIntoView({
        behavior: getScrollBehavior(),
        inline: "center",
        block: "nearest",
      });
    }, 80);

    return () => window.clearTimeout(timeoutId);
  }, [activeSign]);

  const goLeft = useCallback(() => {
    scrollRef.current?.scrollBy({
      left: -SCROLL_DISTANCE,
      behavior: getScrollBehavior(),
    });
  }, []);

  const goRight = useCallback(() => {
    scrollRef.current?.scrollBy({
      left: SCROLL_DISTANCE,
      behavior: getScrollBehavior(),
    });
  }, []);

  return { scrollRef, canScrollLeft, canScrollRight, goLeft, goRight };
}
