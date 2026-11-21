import type { Metadata } from "next";
import { aboutContent } from "@/content/about";
import { PageHero } from "@/components/ui/PageHero";
import { GlobalMapViz } from "@/components/viz/GlobalMapViz";
import { GlassCard } from "@/components/ui/GlassCard";
import { Reveal } from "@/components/ui/Reveal";
import { ImageSlot } from "@/components/ui/ImageSlot";
import { WorkstationFloor } from "@/components/home/WorkstationFloor";
import { Stats } from "@/components/home/Stats";
import { CtaBand } from "@/components/ui/CtaBand";

export const metadata: Metadata = {
  title: "About Us | Net Bangla Ltd – Global BPO & Enterprise Operations",
  description:
    "Learn about Net Bangla Ltd: our strategic outsourcing partner story, 400+ seat delivery facility in Aftabnagar, global presence in Denmark & Canada, and verifiable quality governance.",
  openGraph: {
    title: "About Net Bangla Ltd – Global BPO & Technology Services",
    description:
      "Enterprise outsourcing operations across Bangladesh, Denmark, and Canada with 400+ seats and 24/7 delivery.",
    url: "https://netbanglaltd.com/about",
  },
};

export default function AboutPage() {
  const { hero, whoWeAre, globalPresence, governance } = aboutContent;

  return (
    <main id="about-page">
      {/* 1. Page Hero with Global Map Visual */}
      <PageHero
        badge={hero.badge}
        badgeColor="#4d6bff"
        titlePrefix={hero.titlePrefix}
        titleHighlight={hero.titleHighlight}
        description={hero.description}
        breadcrumbs={[{ label: "About Us" }]}
        primaryCta={hero.primaryCta}
        secondaryCta={hero.secondaryCta}
        visual={<GlobalMapViz />}
        accentColor="#4d6bff"
      />

      {/* 2. Who We Are: Strategic Partner Story */}
      <section className="py-20 md:py-28 border-t border-[var(--line)]">
        <div className="w">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <Reveal>
              <div>
                <span className="text-xs uppercase tracking-wider font-semibold text-[#4d6bff] mb-3 block">
                  {whoWeAre.badge}
                </span>
                <h2 className="t2 display text-3xl md:text-5xl font-extrabold text-white tracking-[-0.04em] leading-[1.05] mb-6">
                  {whoWeAre.heading}
                </h2>
                <div className="space-y-4 text-[var(--muted)] text-base md:text-lg leading-relaxed">
                  {whoWeAre.paragraphs.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal>
              <div className="grid grid-cols-1 gap-6">
                <ImageSlot
                  alt="Net Bangla Ltd Aftabnagar Operations Floor"
                  aspectRatio="16/9"
                  placeholderSubject="24/7 Operations Floor — Dhaka HQ"
                  caption="Dual fiber backbones, isolated VLANs, and biometric floor security at Aftabnagar."
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 3. Reused Workstation Floor at Scale */}
      <WorkstationFloor />

      {/* 4. Global Presence (Dhaka, Odense, Montreal) */}
      <section className="py-20 md:py-28 border-t border-[var(--line)]">
        <div className="w">
          <Reveal>
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="text-xs uppercase tracking-wider font-semibold text-[#2ee6c5] mb-3 block">
                {globalPresence.badge}
              </span>
              <h2 className="t2 display text-3xl md:text-5xl font-extrabold text-white tracking-[-0.04em] mb-4">
                {globalPresence.heading}
              </h2>
              <p className="text-[var(--muted)] text-base md:text-lg">
                {globalPresence.description}
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {globalPresence.locations.map((loc) => (
              <Reveal key={loc.city}>
                <GlassCard className="p-8 h-full flex flex-col justify-between hover:border-[var(--line)] transition-all">
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">
                        {loc.country}
                      </span>
                      <span className="w-2.5 h-2.5 rounded-full bg-[#2ee6c5] shadow-[0_0_10px_#2ee6c5]" />
                    </div>
                    <h3 className="display text-2xl font-bold text-white mb-2">
                      {loc.city}
                    </h3>
                    <p className="text-xs text-[#2ee6c5] font-semibold uppercase tracking-wider mb-4">
                      {loc.role}
                    </p>
                    <p className="text-sm text-[var(--muted)] mb-6 leading-relaxed">
                      {loc.details}
                    </p>
                  </div>
                  <div className="pt-4 border-t border-[rgba(255,255,255,0.06)] text-xs text-[#cfd8f5] font-medium">
                    {loc.highlights}
                  </div>
                </GlassCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Governance & Quality */}
      <section className="py-20 md:py-28 border-t border-[var(--line)]">
        <div className="w">
          <Reveal>
            <div className="mb-14">
              <span className="text-xs uppercase tracking-wider font-semibold text-[#a58bff] mb-3 block">
                {governance.badge}
              </span>
              <h2 className="t2 display text-3xl md:text-5xl font-extrabold text-white tracking-[-0.04em]">
                {governance.heading}
              </h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {governance.pillars.map((pillar) => (
              <Reveal key={pillar.title}>
                <GlassCard className="p-8 h-full transition-all hover:-translate-y-1">
                  <h3 className="display text-xl md:text-2xl font-bold text-white mb-3">
                    {pillar.title}
                  </h3>
                  <p className="text-[var(--muted)] text-base leading-relaxed">
                    {pillar.description}
                  </p>
                </GlassCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Enterprise Stats */}
      <Stats />

      {/* 7. Next Step CTA */}
      <CtaBand
        title="Build your dedicated operations pod."
        description="Connect with our managing partners to configure a team structure, volume SLAs, and compliance covenants for your enterprise."
        primaryCta={{ label: "Schedule an exploratory call ↗", href: "/contact" }}
        secondaryCta={{ label: "Download Business Profile", href: "/business-profile" }}
      />
    </main>
  );
}
