import React from "react";

interface SectionHeadingProps {
  label: string;
  title: React.ReactNode;
  description?: string;
  alignment?: "between" | "stacked";
  theme?: "light" | "dark";
  className?: string;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  label,
  title,
  description,
  alignment = "between",
  theme = "light",
  className = "",
}) => {
  const isDark = theme === "dark";

  return (
    <div className={`mb-10 md:mb-12 ${className}`}>
      <div
        className={`text-[10px] uppercase tracking-[2.1px] font-semibold mb-6 ${
          isDark ? "text-[#8cb9c8]" : "text-[#587480]"
        }`}
      >
        {label}
      </div>

      {alignment === "between" && description ? (
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 md:gap-10">
          <h2
            className={`text-[32px] sm:text-[38px] md:text-[45px] leading-[1.18] tracking-[-1.6px] font-normal m-0 ${
              isDark ? "text-white" : "text-[#102b40]"
            }`}
          >
            {title}
          </h2>
          <p
            className={`max-w-[360px] text-[14px] leading-[1.8] mb-1 ${
              isDark ? "text-[#a8bbcf]" : "text-[#566776]"
            }`}
          >
            {description}
          </p>
        </div>
      ) : (
        <div>
          <h2
            className={`text-[32px] sm:text-[38px] md:text-[45px] leading-[1.18] tracking-[-1.6px] font-normal m-0 ${
              isDark ? "text-white" : "text-[#102b40]"
            }`}
          >
            {title}
          </h2>
          {description && (
            <p
              className={`mt-4 max-w-[540px] text-[14px] leading-[1.8] ${
                isDark ? "text-[#a8bbcf]" : "text-[#566776]"
              }`}
            >
              {description}
            </p>
          )}
        </div>
      )}
    </div>
  );
};

