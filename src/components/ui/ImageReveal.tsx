"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface ImageRevealProps {
  src: string;
  alt: string;
  className?: string;
  aspectClassName?: string;
  priority?: boolean;
  sizes?: string;
  cutCorner?: boolean;
}

export function ImageReveal({
  src,
  alt,
  className,
  aspectClassName = "aspect-[4/3]",
  priority = false,
  sizes = "(max-width: 768px) 100vw, 50vw",
  cutCorner = false,
}: ImageRevealProps) {
  return (
    <motion.div
      initial={{ clipPath: "inset(12% 0% 0% 0%)", opacity: 0.4 }}
      whileInView={{ clipPath: "inset(0% 0% 0% 0%)", opacity: 1 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "relative overflow-hidden bg-[#1C1C1C]",
        aspectClassName,
        cutCorner && "clip-architectural-cut",
        className
      )}
    >
      <motion.div
        initial={{ scale: 1.1 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 1.3, ease: [0.22, 1, 0.36, 1] }}
        className="relative h-full w-full"
      >
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes={sizes}
          className="object-cover transition-transform duration-700 ease-architectural hover:scale-[1.03]"
        />
      </motion.div>
    </motion.div>
  );
}
