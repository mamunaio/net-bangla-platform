import React from "react";
import Link from "next/link";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "white" | "ghost" | "cta";
  href?: string;
  children: React.ReactNode;
  className?: string;
}

export function Button({
  variant = "primary",
  href,
  children,
  className = "",
  ...props
}: ButtonProps) {
  const baseClasses =
    "inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-200 cursor-pointer text-center select-none";

  let variantClasses = "";
  if (variant === "cta") {
    // Header cta with light sweep
    variantClasses =
      "relative px-6 py-3 text-white overflow-hidden bg-gradient-to-r from-[#2b4bff] to-[#5a3cff] shadow-[0_10px_30px_-10px_#2b4bff] hover:shadow-[0_14px_35px_-8px_#2b4bff]";
  } else if (variant === "white") {
    // White pill button (pbtn)
    variantClasses =
      "pbtn px-7 py-4 bg-white !text-[#060d28] hover:-translate-y-0.5 hover:shadow-[0_14px_40px_-10px_#6d94ff]";
  } else if (variant === "ghost") {
    // Glass ghost button (gbtn)
    variantClasses =
      "gbtn px-7 py-4 text-white shadow-[inset_0_0_0_1px_rgba(255,255,255,0.28)] bg-[rgba(255,255,255,0.04)] hover:bg-[rgba(255,255,255,0.1)] hover:-translate-y-0.5";
  } else {
    // Primary gradient
    variantClasses =
      "px-7 py-4 text-white bg-gradient-to-r from-[#2b4bff] to-[#5a3cff] shadow-[0_10px_30px_-10px_#2b4bff] hover:shadow-[0_14px_35px_-8px_#2b4bff] hover:-translate-y-0.5";
  }

  const combinedClass = `${baseClasses} ${variantClasses} ${className}`;

  if (href) {
    const isInternal = href.startsWith("#") || href.startsWith("/");
    if (isInternal) {
      return (
        <Link href={href} className={combinedClass}>
          {variant === "cta" && (
            <span
              className="cta-sweep"
              aria-hidden="true"
            />
          )}
          {children}
        </Link>
      );
    }
    return (
      <a
        href={href}
        className={combinedClass}
        target="_blank"
        rel="noopener noreferrer"
      >
        {variant === "cta" && (
          <span
            className="cta-sweep"
            aria-hidden="true"
          />
        )}
        {children}
      </a>
    );
  }

  return (
    <button className={combinedClass} {...props}>
      {variant === "cta" && (
        <span
          className="cta-sweep"
          aria-hidden="true"
        />
      )}
      {children}
    </button>
  );
}
