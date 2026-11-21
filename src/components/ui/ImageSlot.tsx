import React from "react";
import Image from "next/image";

interface ImageSlotProps {
  src?: string;
  alt: string;
  aspectRatio?: "16/9" | "4/3" | "1/1" | "21/9";
  className?: string;
  priority?: boolean;
  caption?: string;
  placeholderSubject?: string;
}

/**
 * ImageSlot strictly follows the photography policy:
 * - Uses next/image when real source is provided with 30px radius and blue duotone styling.
 * - When no photo is available, renders an intentional gradient, grid, and camera badge placeholder.
 */
export function ImageSlot({
  src,
  alt,
  aspectRatio = "16/9",
  className = "",
  priority = false,
  caption,
  placeholderSubject = "Operations & Enterprise Facility",
}: ImageSlotProps) {
  const aspectClass = {
    "16/9": "aspect-[16/9]",
    "4/3": "aspect-[4/3]",
    "1/1": "aspect-square",
    "21/9": "aspect-[21/9]",
  }[aspectRatio];

  if (src) {
    return (
      <figure className={`relative rounded-[30px] overflow-hidden border border-[var(--line)] ${className}`}>
        <div className={`relative w-full ${aspectClass}`}>
          <Image
            src={src}
            alt={alt}
            fill
            priority={priority}
            className="object-cover transition-transform duration-700 hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          {/* Blue duotone overlay for brand cohesion */}
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#040817]/80 via-[#2b4bff]/20 to-transparent pointer-events-none"
            aria-hidden="true"
          />
        </div>
        {caption && (
          <figcaption className="p-3 text-xs text-[var(--muted)] bg-[#070d26]/80 text-center">
            {caption}
          </figcaption>
        )}
      </figure>
    );
  }

  // Designed gradient and grid placeholder
  return (
    <div
      className={`relative rounded-[30px] overflow-hidden border border-[var(--line)] bg-[linear-gradient(135deg,rgba(14,22,52,0.8),rgba(4,8,23,0.95))] backdrop-blur-[12px] flex flex-col items-center justify-center p-8 text-center ${aspectClass} ${className}`}
    >
      {/* Background geometric grid texture */}
      <div
        className="absolute inset-0 opacity-20 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.15) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
        aria-hidden="true"
      />

      {/* Aurora glow blob */}
      <div
        className="absolute w-44 h-44 rounded-full bg-[#4d6bff]/20 blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative z-10 flex flex-col items-center max-w-sm">
        <div className="w-12 h-12 rounded-2xl bg-[rgba(77,107,255,0.15)] border border-[rgba(77,107,255,0.3)] flex items-center justify-center text-[#4d6bff] mb-3">
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <rect width="18" height="18" x="3" y="3" rx="2" ry="2" />
            <circle cx="9" cy="9" r="2" />
            <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
          </svg>
        </div>
        <span className="text-xs uppercase tracking-wider text-[var(--muted)] font-semibold mb-1">
          {placeholderSubject}
        </span>
        <p className="text-sm text-[#dde4ff] font-medium leading-snug">
          {alt}
        </p>
      </div>

      {caption && (
        <span className="absolute bottom-3 left-4 right-4 text-[11px] text-[var(--muted)] opacity-70">
          {caption}
        </span>
      )}
    </div>
  );
}
