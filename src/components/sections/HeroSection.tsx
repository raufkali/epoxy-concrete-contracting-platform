"use client";

import { useRef } from "react";
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { ArchitecturalButton } from "@/components/ui/Button";
import { ArchitecturalFrameCorners } from "@/components/ui/ArchitecturalLines";
import type { HeroSectionConfig, Locale } from "@/lib/data/types";
import { cn } from "@/lib/utils";

export function HeroSection({ config }: { config: HeroSectionConfig }) {
  const locale = useLocale() as Locale;
  const t = useTranslations("hero");
  const containerRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "16%"]);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1.03, 1.14]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0.15]);

  if (!config.enabled) return null;

  const alignClasses =
    config.alignment === "center"
      ? "items-center text-center mx-auto"
      : config.alignment === "right"
      ? "items-end text-end ms-auto"
      : "items-start text-start";

  return (
    <section
      ref={containerRef}
      className="relative min-h-[94vh] w-full overflow-hidden bg-[#141414] text-[#F8F6F1] flex items-end pb-16 sm:pb-24 pt-32"
    >
      {/* Single Cinematic Architectural Photograph with Subtle Parallax */}
      <motion.div
        style={{ y: imageY, scale: imageScale }}
        className="absolute inset-0 z-0"
      >
        <Image
          src={config.imageUrl}
          alt={config.imageAlt[locale]}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      </motion.div>

      {/* Architectural Darkening Overlay */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-[1]"
        style={{
          background: `linear-gradient(180deg, rgba(20,20,20,${
            config.overlayOpacity * 0.65
          }) 0%, rgba(20,20,20,${config.overlayOpacity * 0.45}) 45%, rgba(20,20,20,${
            Math.min(0.92, config.overlayOpacity + 0.32)
          }) 100%)`,
        }}
      />

      {/* Architectural Framing Lines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-6 sm:inset-10 lg:inset-14 z-[2]"
      >
        <ArchitecturalFrameCorners className="opacity-60" />
      </div>

      {/* Main Content */}
      <motion.div
        style={{ opacity: contentOpacity }}
        className="relative z-10 mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-16"
      >
        <div className={cn("flex flex-col max-w-4xl", alignClasses)}>
          {/* Introductory Label */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="flex items-center gap-4 mb-6"
          >
            <span className="font-tech text-xs tracking-[0.24em] text-[#B99A55]">
              01
            </span>
            <span className="h-px w-10 bg-[#B99A55]/70" />
            <span className="text-[11px] uppercase tracking-[0.28em] text-[#D8C49A]">
              {config.label[locale]}
            </span>
          </motion.div>

          {/* Staggered Editorial Display Headline */}
          <h1 className="font-editorial display-hero font-normal tracking-tight text-[#F8F6F1]">
            <span className="block overflow-hidden">
              <motion.span
                initial={{ y: "105%" }}
                animate={{ y: 0 }}
                transition={{
                  duration: 0.95,
                  delay: 0.12,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="block"
              >
                {config.headingLine1[locale]}
              </motion.span>
            </span>
            <span className="block overflow-hidden">
              <motion.span
                initial={{ y: "105%" }}
                animate={{ y: 0 }}
                transition={{
                  duration: 0.95,
                  delay: 0.24,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="block text-[#D8C49A]"
              >
                {config.headingLine2[locale]}
              </motion.span>
            </span>
          </h1>

          {/* Concise Supporting Description */}
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.38, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 max-w-xl text-sm sm:text-base leading-relaxed text-[#F8F6F1]/80"
          >
            {config.description[locale]}
          </motion.p>

          {/* Primary CTA */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10"
          >
            <ArchitecturalButton href={config.ctaHref} variant="primary">
              {config.ctaText[locale]}
            </ArchitecturalButton>
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9, duration: 0.8 }}
        className="hidden sm:flex items-center gap-3 absolute bottom-10 end-10 lg:end-16 z-10 text-[10px] uppercase tracking-[0.26em] text-[#D8C49A]/85"
      >
        <span>{t("scroll")}</span>
        <motion.span
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="flex h-7 w-7 items-center justify-center border border-[#B99A55]/45"
        >
          <ArrowDown className="h-3.5 w-3.5 text-[#B99A55]" />
        </motion.span>
      </motion.div>
    </section>
  );
}
