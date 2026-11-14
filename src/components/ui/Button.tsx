"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, ArrowRight } from "lucide-react";

export type ButtonVariant =
  | "primary"
  | "secondary"
  | "secondary-glass"
  | "secondary-outline"
  | "secondary-white"
  | "text-link";

export type ButtonSize = "sm" | "md" | "lg";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  href?: string;
  showArrow?: boolean;
  arrowType?: "diagonal" | "horizontal";
  className?: string;
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  variant = "primary",
  size = "md",
  href,
  showArrow = true,
  arrowType = "diagonal",
  className = "",
  children,
  onClick,
  type = "button",
  disabled,
  ...rest
}) => {
  // Base button styles: min 44px touch target, fixed container, refined corner radius
  const baseStyles =
    "group inline-flex items-center justify-between font-sans transition-[transform,background-color,border-color,box-shadow,color] duration-200 ease-out cursor-pointer select-none text-left rounded-[8px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#18181b] focus-visible:ring-offset-2 active:scale-[0.985] disabled:opacity-50 disabled:pointer-events-none";

  let sizeStyles = "min-h-[46px] px-4 sm:px-5 py-2 text-[13px] gap-3";
  let tileStyles = "w-6 h-6 sm:w-7 sm:h-7 rounded-[5px] text-[12px]";

  if (size === "sm") {
    sizeStyles = "min-h-[44px] px-3.5 py-1.5 text-[12px] gap-2.5";
    tileStyles = "w-5 h-5 rounded-[4px] text-[11px]";
  } else if (size === "lg") {
    sizeStyles = "min-h-[50px] px-5 sm:px-6 py-2.5 text-[14px] gap-3.5";
    tileStyles = "w-7 h-7 sm:w-8 sm:h-8 rounded-[6px] text-[13px]";
  }

  let variantStyles = "";
  let arrowTileColorStyles = "";

  switch (variant) {
    case "primary":
      // Dark charcoal background, subtle white-tile accent
      variantStyles =
        "bg-[#18181b] hover:bg-[#27272a] text-white font-medium border border-[#18181b] shadow-xs";
      arrowTileColorStyles =
        "bg-white/10 text-white border border-white/15 group-hover:bg-white group-hover:text-[#18181b]";
      break;

    case "secondary":
    case "secondary-white":
    case "secondary-outline":
      // Warm white background, fine border, refined dark arrow tile on hover
      variantStyles =
        "bg-white hover:bg-[#f6f5f0] text-[#18181b] font-medium border border-[#e4e3dd] hover:border-[#18181b] shadow-2xs";
      arrowTileColorStyles =
        "bg-[#faf9f5] text-[#18181b] border border-[#e4e3dd] group-hover:bg-[#18181b] group-hover:text-white group-hover:border-[#18181b]";
      break;

    case "secondary-glass":
      variantStyles =
        "bg-white/80 hover:bg-white text-[#18181b] font-medium border border-[#e4e3dd] backdrop-blur-xs shadow-2xs";
      arrowTileColorStyles =
        "bg-[#faf9f5] text-[#18181b] border border-[#e4e3dd] group-hover:bg-[#18181b] group-hover:text-white";
      break;

    case "text-link":
      sizeStyles = "p-0 min-h-[44px] text-[13px] font-medium gap-2";
      variantStyles =
        "text-[#18181b] hover:text-[#5c4eb4] bg-transparent border-0 rounded-none shadow-none active:scale-100";
      arrowTileColorStyles =
        "bg-transparent text-current border-0 group-hover:translate-x-0.5";
      break;
  }

  const combinedClasses = `${baseStyles} ${sizeStyles} ${variantStyles} ${className}`.trim();
  const IconComponent = arrowType === "horizontal" ? ArrowRight : ArrowUpRight;

  const content = (
    <>
      <span className="leading-snug tracking-[0.01em]">{children}</span>
      {showArrow && (
        <span
          className={`flex items-center justify-center shrink-0 transition-[background-color,border-color,color,transform] duration-200 ${tileStyles} ${arrowTileColorStyles}`}
          aria-hidden="true"
        >
          <IconComponent className="w-3.5 h-3.5 sm:w-4 sm:h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      )}
    </>
  );

  if (href) {
    const isInternal = href.startsWith("/") || href.startsWith("#");
    if (isInternal) {
      return (
        <Link href={href} className={combinedClasses}>
          {content}
        </Link>
      );
    }
    return (
      <a
        href={href}
        className={combinedClasses}
        target="_blank"
        rel="noopener noreferrer"
      >
        {content}
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={combinedClasses}
      {...rest}
    >
      {content}
    </button>
  );
};
