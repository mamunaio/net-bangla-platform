import { siteConfig } from "@/content/site";
import { CountUp } from "@/components/ui/CountUp";

/** The company figures as a row of counting tiles. */
export function Stats({ heading, eyebrow }: { heading?: string; eyebrow?: string }) {
  return (
    <section className="cx-section cx-section-alt" aria-labelledby={heading ? "stats-heading" : undefined} aria-label={heading ? undefined : "Net Bangla in numbers"}>
      <div className="cx-wrap">
        {heading && (
          <div className="cx-head">
            <div>
              {eyebrow && <span className="cx-eyebrow">{eyebrow}</span>}
              <h2 id="stats-heading" className="cx-title">{heading}</h2>
            </div>
          </div>
        )}
        <dl className="cx-stats">
          {siteConfig.stats.map((stat) => (
            <div key={stat.label}>
              <dt>{stat.label}</dt>
              <dd><CountUp end={stat.value} suffix={stat.suffix} /></dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
