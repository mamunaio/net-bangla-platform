import type { Metadata } from "next";
import Image from "next/image";
import { Mail, MapPin, MessageSquare, Phone } from "lucide-react";
import { CtaBand } from "@/components/ui/CtaBand";
import { GlassCard } from "@/components/ui/GlassCard";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { teamContent, type TeamMember } from "@/content/team";

export const metadata: Metadata = {
  title: teamContent.seo.title,
  description: teamContent.seo.description,
  alternates: { canonical: "/team" },
  openGraph: {
    title: teamContent.seo.title,
    description: teamContent.seo.description,
    url: "/team",
    siteName: "Net Bangla Ltd",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: teamContent.seo.title,
    description: teamContent.seo.description,
  },
};

function formatTelHref(phone: string): string {
  return `tel:${phone.replace(/[^\d+]/g, "")}`;
}

function TeamNetworkVisual() {
  return (
    <div className="relative w-full max-w-[440px] aspect-square flex items-center justify-center">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-6 rounded-full blur-3xl opacity-40 animate-pulse"
        style={{
          background:
            "radial-gradient(circle at 40% 40%, #3a6fd8, #34589f 55%, #7fb2d9 100%)",
          animationDuration: "6s",
        }}
      />
      <svg
        viewBox="0 0 400 400"
        className="relative z-10 w-full h-full"
        role="img"
        aria-label="Connected leadership and operations network"
      >
        <defs>
          <linearGradient id="team-ring-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#3a6fd8" stopOpacity="0.75" />
            <stop offset="50%" stopColor="#8ea7d1" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#7fb2d9" stopOpacity="0.75" />
          </linearGradient>
          <linearGradient id="team-core-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#2457c5" />
            <stop offset="60%" stopColor="#6a3cff" />
            <stop offset="100%" stopColor="#5e9ccb" />
          </linearGradient>
          <style>{`
            .team-orbit-cw {
              transform-origin: 200px 200px;
              animation: teamOrbitCw 44s linear infinite;
            }
            .team-orbit-ccw {
              transform-origin: 200px 200px;
              animation: teamOrbitCcw 26s linear infinite;
            }
            .team-core-pulse {
              transform-origin: 200px 200px;
              animation: teamCorePulse 3.6s ease-in-out infinite;
            }
            .team-spoke-flow {
              stroke-dasharray: 5 9;
              animation: teamSpokeFlow 2.6s linear infinite;
            }
            .team-node-glow {
              animation: teamNodeGlow 3.2s ease-in-out infinite;
            }
            @keyframes teamOrbitCw {
              from { transform: rotate(0deg); }
              to { transform: rotate(360deg); }
            }
            @keyframes teamOrbitCcw {
              from { transform: rotate(360deg); }
              to { transform: rotate(0deg); }
            }
            @keyframes teamCorePulse {
              0%, 100% { transform: scale(1); opacity: 0.45; }
              50% { transform: scale(1.22); opacity: 0.1; }
            }
            @keyframes teamSpokeFlow {
              from { stroke-dashoffset: 28; }
              to { stroke-dashoffset: 0; }
            }
            @keyframes teamNodeGlow {
              0%, 100% { opacity: 0.75; }
              50% { opacity: 1; }
            }
            @media (prefers-reduced-motion: reduce) {
              .team-orbit-cw,
              .team-orbit-ccw,
              .team-core-pulse,
              .team-spoke-flow,
              .team-node-glow {
                animation: none;
              }
            }
          `}</style>
        </defs>

        {/* Outer rotating orbit with 6 nodes */}
        <g className="team-orbit-cw">
          <circle
            cx="200"
            cy="200"
            r="158"
            fill="none"
            stroke="url(#team-ring-grad)"
            strokeWidth="1.4"
            strokeDasharray="6 8"
          />

          {/* Animated connecting spokes */}
          <g
            stroke="rgba(141,155,198,0.34)"
            strokeWidth="1.3"
            className="team-spoke-flow"
          >
            <line x1="200" y1="42" x2="200" y2="200" />
            <line x1="337" y1="121" x2="200" y2="200" />
            <line x1="337" y1="279" x2="200" y2="200" />
            <line x1="200" y1="358" x2="200" y2="200" />
            <line x1="63" y1="279" x2="200" y2="200" />
            <line x1="63" y1="121" x2="200" y2="200" />
          </g>

          {/* Outer nodes */}
          <circle cx="200" cy="42" r="14" fill="#0e1a2e" stroke="#4776d4" strokeWidth="2.5" className="team-node-glow" />
          <circle cx="337" cy="121" r="14" fill="#0e1a2e" stroke="#7fb2d9" strokeWidth="2.5" className="team-node-glow" />
          <circle cx="337" cy="279" r="14" fill="#0e1a2e" stroke="#8ea7d1" strokeWidth="2.5" className="team-node-glow" />
          <circle cx="200" cy="358" r="14" fill="#0e1a2e" stroke="#ffb54d" strokeWidth="2.5" className="team-node-glow" />
          <circle cx="63" cy="279" r="14" fill="#0e1a2e" stroke="#d99a5b" strokeWidth="2.5" className="team-node-glow" />
          <circle cx="63" cy="121" r="14" fill="#0e1a2e" stroke="#4776d4" strokeWidth="2.5" className="team-node-glow" />
        </g>

        {/* Inner counter-rotating orbit with 3 executive nodes */}
        <g className="team-orbit-ccw">
          <circle
            cx="200"
            cy="200"
            r="106"
            fill="none"
            stroke="rgba(255,255,255,0.16)"
            strokeWidth="1.1"
          />
          <circle cx="200" cy="94" r="8" fill="#4776d4" />
          <circle cx="292" cy="253" r="8" fill="#7fb2d9" />
          <circle cx="108" cy="253" r="8" fill="#8ea7d1" />
        </g>

        {/* Pulsing halo behind center hub */}
        <circle
          cx="200"
          cy="200"
          r="52"
          fill="none"
          stroke="url(#team-core-grad)"
          strokeWidth="2"
          className="team-core-pulse"
        />

        {/* Center hub */}
        <circle cx="200" cy="200" r="46" fill="url(#team-core-grad)" />
        <text
          x="200"
          y="196"
          textAnchor="middle"
          fill="#ffffff"
          fontSize="16"
          fontWeight="800"
          fontFamily="var(--font-display), sans-serif"
        >
          9 Core
        </text>
        <text
          x="200"
          y="215"
          textAnchor="middle"
          fill="rgba(255,255,255,0.85)"
          fontSize="11"
          fontWeight="600"
          fontFamily="var(--font-body), sans-serif"
        >
          Leaders
        </text>
      </svg>
    </div>
  );
}

function MemberCard({ member }: { member: TeamMember }) {
  return (
    <GlassCard className="hover-panel flex h-full flex-col justify-between p-6 md:p-7">
      <div>
        <div className="flex items-start gap-4">
          {member.portrait ? (
            <div className="relative size-16 shrink-0 overflow-hidden rounded-[20px] border border-[var(--line)] bg-[#131d46]">
              <Image
                src={member.portrait}
                alt={member.name}
                fill
                sizes="64px"
                className="object-cover object-top"
              />
            </div>
          ) : (
            <div
              className="flex size-16 shrink-0 items-center justify-center rounded-[20px] border border-white/15 text-lg font-extrabold tracking-tight text-white shadow-lg display"
              style={{ background: member.avatarGradient }}
              aria-hidden="true"
            >
              {member.initials}
            </div>
          )}

          <div className="min-w-0 flex-1">
            <span className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-[rgba(120,150,255,0.12)] px-3 py-1 text-xs font-semibold text-[#dce4ff]">
              <span
                className="size-1.5 rounded-full"
                style={{ backgroundColor: member.accentColor }}
                aria-hidden="true"
              />
              {member.role}
            </span>
            <h3 className="display mt-2.5 text-xl font-bold leading-snug text-white">
              {member.name}
            </h3>
            {member.credentials && (
              <p className="mt-1 text-xs font-medium text-[var(--muted)]">
                {member.credentials}
              </p>
            )}
            {member.department && (
              <p className="mt-1 text-xs font-medium text-[#9bb4d9]">
                {member.department}
              </p>
            )}
          </div>
        </div>
      </div>

      <div className="mt-6 space-y-2.5 border-t border-[var(--line)] pt-5 text-sm text-[#cfd8f5]">
        {member.phones.map((phone) => (
          <a
            key={phone}
            href={formatTelHref(phone)}
            className="flex items-center gap-2.5 transition-colors hover:text-white"
          >
            <Phone size={15} className="shrink-0 text-[#86a6d6]" aria-hidden="true" />
            <span>{phone}</span>
          </a>
        ))}

        <a
          href={`mailto:${member.email}`}
          className="flex items-center gap-2.5 break-all transition-colors hover:text-white"
        >
          <Mail size={15} className="shrink-0 text-[#7fb2d9]" aria-hidden="true" />
          <span>{member.email}</span>
        </a>
      </div>
    </GlassCard>
  );
}

export default function TeamPage() {
  const { hero, office, groups, members, cta } = teamContent;

  return (
    <main id="team-page" className="relative">
      <PageHero
        badge={hero.badge}
        titlePrefix={hero.titlePrefix}
        titleHighlight={hero.titleHighlight}
        description={hero.description}
        breadcrumbs={[{ label: "Team" }]}
        primaryCta={hero.primaryCta}
        secondaryCta={hero.secondaryCta}
        visual={<TeamNetworkVisual />}
      />

      <section className="w pb-10" aria-label="Headquarters contact details">
        <Reveal>
          <GlassCard className="grid gap-6 p-6 md:grid-cols-3 md:items-center md:p-8">
            <div className="flex items-start gap-3.5 md:col-span-2">
              <div className="flex size-10 shrink-0 items-center justify-center rounded-2xl bg-[rgba(77,107,255,0.16)] text-[#86a6d6]">
                <MapPin size={18} aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">
                  {office.label} · {office.divisionNote}
                </p>
                <p className="mt-1 text-sm leading-relaxed text-[#dce4ff] md:text-base">
                  {office.address}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3.5 md:justify-end">
              <div className="flex size-10 shrink-0 items-center justify-center rounded-2xl bg-[rgba(46,230,197,0.14)] text-[#7fb2d9]">
                <MessageSquare size={18} aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">
                  Microsoft Teams
                </p>
                <p className="mt-0.5 text-sm font-semibold text-white">
                  {office.teamsId}
                </p>
              </div>
            </div>
          </GlassCard>
        </Reveal>
      </section>

      {groups.map((group) => {
        const groupMembers = members.filter((m) => m.group === group.id);
        return (
          <section
            key={group.id}
            id={group.id}
            className="w scroll-mt-24 py-14 md:py-20"
            aria-labelledby={`team-group-${group.id}`}
          >
            <Reveal>
              <div className="mb-10 max-w-2xl">
                <p className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#86a6d6]">
                  {group.eyebrow}
                </p>
                <h2 id={`team-group-${group.id}`} className="t2 display">
                  {group.title} <span>{group.titleHighlight}</span>
                </h2>
                <p className="mt-4 text-base leading-relaxed text-[var(--muted)] md:text-lg">
                  {group.description}
                </p>
              </div>
            </Reveal>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {groupMembers.map((member) => (
                <Reveal key={member.id} className="h-full">
                  <MemberCard member={member} />
                </Reveal>
              ))}
            </div>
          </section>
        );
      })}

      <CtaBand
        title={cta.title}
        description={cta.description}
        primaryCta={cta.primaryCta}
        secondaryCta={cta.secondaryCta}
      />
    </main>
  );
}
