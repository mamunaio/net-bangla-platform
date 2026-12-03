import { siteConfig } from "@/content/site";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { CredentialCards, type Certificate } from "./CredentialCards";

export function Accountability({
  id = "trust",
  contactHref,
  certificates = [],
}: {
  id?: string;
  contactHref?: string;
  certificates?: Certificate[];
}) {
  const { accountability } = siteConfig;

  return (
    <section id={id} className="scroll-mt-24" aria-labelledby={`${id}-heading`}>
      <div className="w">
        <Reveal>
          <div className="sh">
            <h2 id={`${id}-heading`} className="t2 display">
              {accountability.title} <span>{accountability.titleHighlight}</span>
            </h2>
            <Button variant="ghost" href={contactHref ?? accountability.cta.href}>
              {accountability.cta.label}
            </Button>
          </div>
        </Reveal>

        <Reveal>
          <CredentialCards items={accountability.items} certificates={certificates} contactHref={contactHref} />
        </Reveal>
      </div>
    </section>
  );
}
