"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  number?: string;
  label: string;
  title: string;
  subtitle?: string;
  outlinedText?: string;
  align?: "start" | "center";
  className?: string;
}

export function SectionHeading({
  number,
  label,
  title,
  subtitle,
  outlinedText,
  align = "start",
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "relative",
        align === "center" && "text-center mx-auto max-w-3xl",
        className
      )}
    >
      {outlinedText && (
        <span
          aria-hidden="true"
          className="text-outlined font-editorial pointer-events-none absolute -top-10 start-0 select-none text-[5.5rem] sm:text-[8.5rem] lg:text-[11rem] font-light leading-none tracking-tight uppercase opacity-80"
        >
          {outlinedText}
        </span>
      )}

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className={cn(
          "relative z-10 flex items-center gap-4 mb-5",
          align === "center" && "justify-center"
        )}
      >
        {number && (
          <span className="font-tech text-xs tracking-[0.22em] text-[#B99A55] font-medium">
            {number}
          </span>
        )}
        <span className="h-px w-8 bg-[#B99A55]/60" />
        <span className="text-[11px] uppercase tracking-[0.26em] text-[#B99A55] font-medium">
          {label}
        </span>
      </motion.div>

      <motion.h2
        initial={{ opacity: 0, y: 26 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 0.85, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 font-editorial display-section font-normal text-[var(--text-primary)]"
      >
        {title}
      </motion.h2>

      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.85, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
          className={cn(
            "relative z-10 mt-5 text-sm sm:text-base leading-relaxed text-[var(--text-secondary)] max-w-xl",
            align === "center" && "mx-auto"
          )}
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
}
