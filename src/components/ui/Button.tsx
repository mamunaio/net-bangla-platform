"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, ArrowRight } from "lucide-react";

export type ButtonVariant =
  | "primary"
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
  const baseStyles =
    "group inline-flex items-center justify-between font-sans transition-all duration-200 cursor-pointer select-none text-left rounded-[11px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none disabled:shadow-none";

  let sizeStyles = "min-h-[46px] px-5 py-2.5 text-[13px]";
  if (size === "sm") {
    sizeStyles = "min-h-[44px] px-4 py-2 text-[12px]";
  } else if (size === "lg") {
    sizeStyles = "min-h-[50px] px-6 py-3 text-[14px]";
  }

  let variantStyles = "";

  switch (variant) {
    case "primary":
      variantStyles =
        "bg-gradient-to-b from-[#176fa3] to-[#105680] hover:from-[#1b7db7] hover:to-[#136494] text-white font-semibold border border-[#2381b8]/60 shadow-[0_2px_8px_rgba(10,45,70,0.22),inset_0_1px_0_rgba(255,255,255,0.25)] hover:shadow-[0_4px_16px_rgba(10,45,70,0.28)] active:scale-[0.98] focus-visible:ring-[#38bdf8] focus-visible:ring-offset-[#0b2437] gap-3.5";
      break;
    case "secondary-glass":
      variantStyles =
        "bg-white/12 hover:bg-white/20 text-white font-medium border border-white/25 hover:border-white/40 shadow-xs backdrop-blur-xs active:scale-[0.98] focus-visible:ring-white focus-visible:ring-offset-[#0b2437] gap-3.5";
      break;
    case "secondary-outline":
      variantStyles =
        "bg-white/80 hover:bg-white text-[#102b40] font-semibold border border-[#cbd9e2] hover:border-[#14628e] shadow-xs active:scale-[0.98] focus-visible:ring-[#14628e] gap-3.5";
      break;
    case "secondary-white":
      variantStyles =
        "bg-white hover:bg-[#f6f9fb] text-[#102b40] font-semibold border border-[#d6dfe4] shadow-xs active:scale-[0.98] focus-visible:ring-[#14628e] gap-3.5";
      break;
    case "text-link":
      sizeStyles = "p-0 min-h-0 text-[12px] font-semibold";
      variantStyles =
        "text-[#102b40] hover:text-[#14628e] border-b border-[#164967] pb-1 rounded-none gap-2";
      break;
  }

  const combinedClasses = `${baseStyles} ${sizeStyles} ${variantStyles} ${className}`.trim();

  const IconComponent = arrowType === "horizontal" ? ArrowRight : ArrowUpRight;

  const content = (
    <>
      <span className="leading-snug">{children}</span>
      {showArrow && (
        <IconComponent
          className="w-4 h-4 shrink-0 text-current transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          aria-hidden="true"
        />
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
