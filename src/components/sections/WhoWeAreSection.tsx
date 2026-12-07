"use client";

import { useEffect, useRef, useState } from "react";
import { useLocale } from "next-intl";
import { motion, useInView } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ImageReveal } from "@/components/ui/ImageReveal";
import { ArchitecturalButton } from "@/components/ui/Button";
import { GoldHairline } from "@/components/ui/ArchitecturalLines";
import type { CompanyStat, Locale, WhoWeAreConfig } from "@/lib/data/types";

function AnimatedStatValue({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const isInView = useInView(ref, { once: true, margin: "-40px" });

  // Parse leading/embedded number and suffix/prefix (e.g. "12+", "420K", "100%")
  const match = value.match(/^([^\d]*)(\d+(?:\.\d+)?)(.*)$/);
  const target = match ? parseFloat(match[2]) : 0;
  const prefix = match ? match[1] : "";
  const suffix = match ? match[3] : value;
  const isDecimal = match ? match[2].includes(".") : false;

  const [display, setDisplay] = useState(match ? `${prefix}0${suffix}` : value);

  useEffect(() => {
    if (!isInView || !match) return;
    const duration = 1400;
    const startTime = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = target * eased;
      const formatted = isDecimal
        ? current.toFixed(1)
        : Math.round(current).toLocaleString("en-US");
      setDisplay(`${prefix}${formatted}${suffix}`);
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setDisplay(value);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isInView, value, target, prefix, suffix, isDecimal, match]);

  return <span ref={ref}>{display}</span>;
}

interface WhoWeAreSectionProps {
  config: WhoWeAreConfig;
  stats: CompanyStat[];
}

export function WhoWeAreSection({ config, stats }: WhoWeAreSectionProps) {
  const locale = useLocale() as Locale;

  if (!config.enabled) return null;

  return (
    <section className="relative bg-[var(--bg-secondary)] concrete-grain py-section-lg overflow-hidden">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-16">
        {/* Asymmetrical Editorial Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left: Overlapping Architectural Portrait Image */}
          <div className="lg:col-span-5 relative">
            <div className="relative">
              <ImageReveal
                src={config.imageUrl}
                alt={config.imageAlt[locale]}
                aspectClassName="aspect-[3/4]"
                cutCorner
                sizes="(max-width: 1024px) 100vw, 42vw"
              />
              {/* Thin golden offset architectural frame */}
              <div
                aria-hidden="true"
                className="pointer-events-none hidden sm:block absolute -bottom-5 -end-5 inset-x-6 top-6 border border-[#B99A55]/40 -z-0"
              />
            </div>

            {/* Floating Craftsmanship Note Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative z-10 -mt-12 ms-6 sm:ms-12 me-4 bg-[var(--bg-primary)] border border-[var(--border-gold)] p-6 shadow-sm"
            >
              <span className="block h-px w-8 bg-[#B99A55] mb-3" />
              <p className="text-xs sm:text-sm leading-relaxed text-[var(--text-secondary)]">
                {config.craftsmanshipNote[locale]}
              </p>
            </motion.div>
          </div>

          {/* Right: Oversized Typography + Philosophy */}
          <div className="lg:col-span-7 lg:ps-8">
            <SectionHeading
              number={config.sectionNumber}
              label={config.label[locale]}
              title={config.heading[locale]}
              outlinedText={config.outlinedBackgroundText[locale]}
            />

            <div className="mt-10 space-y-5 max-w-2xl">
              <p className="text-base sm:text-lg leading-relaxed text-[var(--text-primary)]">
                {config.introduction[locale]}
              </p>
              <p className="text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]">
                {config.philosophy[locale]}
              </p>
            </div>

            <div className="mt-9">
              <ArchitecturalButton href="/about" variant="outline">
                {config.ctaText[locale]}
              </ArchitecturalButton>
            </div>

            {/* Animated Statistics */}
            {stats.length > 0 && (
              <div className="mt-14">
                <GoldHairline className="mb-8" />
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-8">
                  {stats.map((stat, idx) => (
                    <motion.div
                      key={stat.id}
                      initial={{ opacity: 0, y: 16 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: "-30px" }}
                      transition={{ duration: 0.65, delay: idx * 0.08 }}
                      className="space-y-1.5"
                    >
                      <div className="flex items-baseline gap-1.5">
                        <span className="font-tech text-2xl sm:text-3xl lg:text-4xl font-medium text-[var(--text-primary)]">
                          <AnimatedStatValue value={stat.value} />
                        </span>
                        {stat.unit?.[locale] && (
                          <span className="text-[11px] uppercase tracking-[0.16em] text-[#B99A55]">
                            {stat.unit[locale]}
                          </span>
                        )}
                      </div>
                      <p className="text-xs leading-snug text-[var(--text-muted)]">
                        {stat.label[locale]}
                      </p>
                    </motion.div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
