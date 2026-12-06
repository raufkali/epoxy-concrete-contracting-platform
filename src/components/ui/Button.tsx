"use client";

import React, { useRef, useState } from "react";
import { Link } from "@/i18n/routing";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface ArchitecturalButtonProps {
  href?: string;
  onClick?: () => void;
  children: React.ReactNode;
  variant?: "primary" | "outline" | "ghost";
  className?: string;
  type?: "button" | "submit";
  disabled?: boolean;
  showArrow?: boolean;
}

export function ArchitecturalButton({
  href,
  onClick,
  children,
  variant = "primary",
  className,
  type = "button",
  disabled = false,
  showArrow = true,
}: ArchitecturalButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) * 0.14;
    const y = (e.clientY - rect.top - rect.height / 2) * 0.14;
    setOffset({ x, y });
  };

  const handleMouseLeave = () => {
    setOffset({ x: 0, y: 0 });
  };

  const baseStyles = cn(
    "group relative inline-flex items-center justify-center gap-3 px-7 py-3.5 text-xs uppercase tracking-[0.18em] font-medium transition-all duration-500 ease-architectural overflow-hidden",
    variant === "primary" &&
      "bg-[#B99A55] text-[#141414] hover:bg-[#96763D] hover:text-[#F8F6F1]",
    variant === "outline" &&
      "border border-[#B99A55]/60 text-[var(--text-primary)] hover:border-[#B99A55] hover:bg-[#B99A55] hover:text-[#141414]",
    variant === "ghost" &&
      "px-0 py-2 text-[var(--text-primary)] hover:text-[#B99A55]",
    disabled && "opacity-50 pointer-events-none",
    className
  );

  const innerContent = (
    <>
      <span className="relative z-10">{children}</span>
      {showArrow && (
        <ArrowUpRight className="relative z-10 h-4 w-4 transition-transform duration-500 ease-architectural group-hover:translate-x-0.5 group-hover:-translate-y-0.5 rtl:-scale-x-100 rtl:group-hover:-translate-x-0.5" />
      )}
    </>
  );

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
        transition: "transform 0.35s cubic-bezier(0.22, 1, 0.36, 1)",
      }}
      className="inline-block"
    >
      {href ? (
        <Link href={href} className={baseStyles}>
          {innerContent}
        </Link>
      ) : (
        <button
          type={type}
          onClick={onClick}
          disabled={disabled}
          className={baseStyles}
        >
          {innerContent}
        </button>
      )}
    </div>
  );
}
