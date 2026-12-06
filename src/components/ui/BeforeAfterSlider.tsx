"use client";

import { useState } from "react";
import Image from "next/image";
import { MoveHorizontal } from "lucide-react";

interface BeforeAfterSliderProps {
  beforeImage: string;
  afterImage: string;
  beforeLabel: string;
  afterLabel: string;
  alt: string;
}

export function BeforeAfterSlider({
  beforeImage,
  afterImage,
  beforeLabel,
  afterLabel,
  alt,
}: BeforeAfterSliderProps) {
  const [position, setPosition] = useState(50);

  return (
    <div className="relative w-full aspect-[16/9] overflow-hidden bg-[#141414] select-none border border-[var(--border-subtle)]">
      {/* After Image (Full Background) */}
      <Image
        src={afterImage}
        alt={`${alt} - ${afterLabel}`}
        fill
        className="object-cover"
        sizes="(max-width: 1024px) 100vw, 80vw"
      />

      {/* Before Image (Clipped) */}
      <div
        className="absolute inset-0 overflow-hidden"
        style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
      >
        <Image
          src={beforeImage}
          alt={`${alt} - ${beforeLabel}`}
          fill
          className="object-cover"
          sizes="(max-width: 1024px) 100vw, 80vw"
        />
      </div>

      {/* Labels */}
      <span className="absolute top-4 start-4 z-10 bg-[#141414]/80 px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-[#F8F6F1] border border-[#B99A55]/40">
        {beforeLabel}
      </span>
      <span className="absolute top-4 end-4 z-10 bg-[#141414]/80 px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-[#F8F6F1] border border-[#B99A55]/40">
        {afterLabel}
      </span>

      {/* Divider Line & Handle */}
      <div
        className="absolute inset-y-0 z-10 w-px bg-[#B99A55]"
        style={{ left: `${position}%` }}
      >
        <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 h-10 w-10 bg-[#141414] border border-[#B99A55] flex items-center justify-center text-[#B99A55]">
          <MoveHorizontal className="h-4 w-4" />
        </div>
      </div>

      {/* Range Input Overlay */}
      <input
        type="range"
        min={5}
        max={95}
        value={position}
        onChange={(e) => setPosition(Number(e.target.value))}
        aria-label="Before and after comparison slider"
        className="absolute inset-0 z-20 h-full w-full cursor-ew-resize opacity-0"
      />
    </div>
  );
}
