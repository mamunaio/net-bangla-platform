import React from "react";
import Link from "next/link";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** primary, white and cta are the filled button; ghost is the outlined one. */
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
  const combinedClass = `cx-btn ${variant === "ghost" ? "cx-btn-outline" : "cx-btn-primary"} ${className}`;

  if (href) {
    const isInternal = href.startsWith("#") || href.startsWith("/");
    if (isInternal) {
      return <Link href={href} className={combinedClass}>{children}</Link>;
    }
    return (
      <a href={href} className={combinedClass} target="_blank" rel="noopener noreferrer">
        {children}
      </a>
    );
  }

  return <button className={combinedClass} {...props}>{children}</button>;
}
