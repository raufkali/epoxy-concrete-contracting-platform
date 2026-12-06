"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export function GoldHairline({
  className,
  orientation = "horizontal",
}: {
  className?: string;
  orientation?: "horizontal" | "vertical";
}) {
  return (
    <motion.div
      initial={
        orientation === "horizontal" ? { scaleX: 0 } : { scaleY: 0 }
      }
      whileInView={
        orientation === "horizontal" ? { scaleX: 1 } : { scaleY: 1 }
      }
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "bg-[#B99A55]/45 origin-left rtl:origin-right",
        orientation === "horizontal" ? "h-px w-full" : "w-px h-full origin-top",
        className
      )}
    />
  );
}

export function ArchitecturalFrameCorners({
  className,
}: {
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={cn("pointer-events-none absolute inset-0", className)}
    >
      <span className="absolute top-0 start-0 h-5 w-5 border-t border-s border-[#B99A55]/60" />
      <span className="absolute top-0 end-0 h-5 w-5 border-t border-e border-[#B99A55]/60" />
      <span className="absolute bottom-0 start-0 h-5 w-5 border-b border-s border-[#B99A55]/60" />
      <span className="absolute bottom-0 end-0 h-5 w-5 border-b border-e border-[#B99A55]/60" />
    </div>
  );
}
