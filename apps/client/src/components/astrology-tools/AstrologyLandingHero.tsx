"use client";

import React from "react";
import { GiLotus, GiFlowerEmblem, GiStarShuriken } from "@repo/design/react-icons";

export function AstrologyLandingHero() {
  return (
    <section className="relative pt-6 md:pt-10 pb-4 md:pb-6 bg-cream overflow-hidden">
      <style dangerouslySetInnerHTML={{
        __html: `
          @keyframes float {
            0% { transform: translateY(0px) rotate(0deg); }
            50% { transform: translateY(-20px) rotate(5deg); }
            100% { transform: translateY(0px) rotate(0deg); }
          }
          @keyframes spin-slow {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
          }
          @keyframes pulse-soft {
            0%, 100% { opacity: 0.4; transform: scale(1); }
            50% { opacity: 0.8; transform: scale(1.05); }
          }
          @keyframes wiggle {
            0%, 100% { transform: rotate(-3deg); }
            50% { transform: rotate(3deg); }
          }
          .animate-float { animation: float 6s ease-in-out infinite; }
          .animate-spin-slow { animation: spin-slow 20s linear infinite; }
          .animate-pulse-soft { animation: pulse-soft 4s ease-in-out infinite; }
          .animate-wiggle { animation: wiggle 3s ease-in-out infinite; }
        `
      }} />

      {/* Floating Vedic Symbols — primary/gold accents on cream */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] bg-primary opacity-[0.12] rounded-full blur-[120px] animate-pulse-soft"></div>
        <div className="absolute bottom-[-10%] left-[-5%] w-[500px] h-[500px] bg-gold opacity-[0.08] rounded-full blur-[100px] animate-pulse-soft"></div>

        <div className="absolute top-[18%] right-[10%] opacity-80 animate-float animate-wiggle">
          <GiLotus size={160} className="text-primary" />
        </div>

        <div className="absolute bottom-[15%] left-[8%] opacity-50 animate-spin-slow">
          <GiFlowerEmblem size={220} className="text-primary-600 font-thin" />
        </div>

        <div className="absolute top-[45%] left-[15%] opacity-80 animate-float" style={{ animationDelay: "2s" }}>
          <GiStarShuriken size={70} className="text-primary" />
        </div>
      </div>

      <div className="container relative z-10 px-6">
        <div className="flex flex-col items-center text-center max-w-4xl mx-auto">
          <span className="inline-block px-3 py-1.5 rounded-pill bg-primary-soft text-primary font-bold text-[12px] sm:text-sm uppercase tracking-wider mb-3">
            Astrology Tools
          </span>
          <h1 className="font-display text-[30px] sm:text-4xl md:text-6xl lg:text-7xl font-semibold mb-1 md:mb-2 tracking-tight leading-none overflow-visible py-2 text-ink">
            Astrology{" "}
            <span className="text-transparent bg-clip-text bg-linear-to-r from-primary via-primary-hover to-primary">
              Tools
            </span>
          </h1>

          <p className="font-ui text-[14px] md:text-lg lg:text-xl text-ink-2 leading-relaxed mb-2 md:mb-4 max-w-2xl">
            Discover 25+ Vedic astrology tools — daily horoscopes, birth chart analysis, compatibility matching, numerology calculators & remedial consultations
          </p>
        </div>
      </div>
    </section>
  );
}