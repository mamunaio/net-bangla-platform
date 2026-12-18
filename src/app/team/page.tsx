import type { Metadata } from "next";
import Image from "next/image";
import { Mail, MapPin, MessageSquare, Phone } from "lucide-react";
import { CtaBand } from "@/components/ui/CtaBand";
import { HeroPhoto } from "@/components/ui/HeroPhoto";
import { PageHero } from "@/components/ui/PageHero";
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

function MemberCard({ member }: { member: TeamMember }) {
  return (
    <article className="cx-member">
      <div className="cx-member-top">
        {member.portrait ? (
          <div className="cx-member-photo">
            <Image src={member.portrait} alt={member.name} fill sizes="72px" />
          </div>
        ) : (
          <div className="cx-member-initials" aria-hidden="true">{member.initials}</div>
        )}
        <div className="cx-member-id">
          <span className="cx-member-role">{member.role}</span>
          <h3>{member.name}</h3>
          {member.credentials && <p className="cx-member-meta">{member.credentials}</p>}
          {member.department && <p className="cx-member-dept">{member.department}</p>}
        </div>
      </div>

      <div className="cx-member-contact">
        {member.phones.map((phone) => (
          <a key={phone} href={formatTelHref(phone)}>
            <Phone aria-hidden="true" />
            <span>{phone}</span>
          </a>
        ))}
        <a href={`mailto:${member.email}`}>
          <Mail aria-hidden="true" />
          <span>{member.email}</span>
        </a>
      </div>
    </article>
  );
}

export default function TeamPage() {
  const { hero, office, groups, members, cta } = teamContent;

  return (
    <main id="team-page" className="cx-page">
      <PageHero
        badge={hero.badge}
        titlePrefix={hero.titlePrefix}
        titleHighlight={hero.titleHighlight}
        description={hero.description}
        breadcrumbs={[{ label: "Team" }]}
        primaryCta={hero.primaryCta}
        secondaryCta={hero.secondaryCta}
        visual={<HeroPhoto src="/partner-success/cx-collab.jpg" alt="Net Bangla team members in a planning meeting" width={2000} height={1312} />}
      />

      <section className="cx-hq-section" aria-label="Headquarters contact details">
        <div className="cx-wrap">
          <div className="cx-hq">
            <div className="cx-hq-item">
              <span className="cx-hq-icon"><MapPin aria-hidden="true" /></span>
              <div>
                <p className="cx-hq-label">{office.label} · {office.divisionNote}</p>
                <p className="cx-hq-value">{office.address}</p>
              </div>
            </div>
            <div className="cx-hq-item">
              <span className="cx-hq-icon"><MessageSquare aria-hidden="true" /></span>
              <div>
                <p className="cx-hq-label">Microsoft Teams</p>
                <p className="cx-hq-value cx-hq-strong">{office.teamsId}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {groups.map((group, index) => {
        const groupMembers = members.filter((m) => m.group === group.id);
        return (
          <section
            key={group.id}
            id={group.id}
            className={`cx-section${index % 2 === 0 ? "" : " cx-section-alt"}`}
            aria-labelledby={`team-group-${group.id}`}
          >
            <div className="cx-wrap">
              <div className="cx-head">
                <div>
                  <span className="cx-eyebrow">{group.eyebrow}</span>
                  <h2 id={`team-group-${group.id}`} className="cx-title">
                    {group.title} <em>{group.titleHighlight}</em>
                  </h2>
                  <p className="cx-lead">{group.description}</p>
                </div>
              </div>
              <ul className="cx-cards cx-members">
                {groupMembers.map((member) => (
                  <li key={member.id}>
                    <MemberCard member={member} />
                  </li>
                ))}
              </ul>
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
