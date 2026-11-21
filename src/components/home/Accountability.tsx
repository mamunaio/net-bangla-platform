import React from "react";
import Link from "next/link";
import Image from "next/image";
import { siteConfig } from "@/content/site";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";

export function Accountability() {
  const { accountability } = siteConfig;

  return (
    <section id="trust">
      <div className="w">
        <Reveal>
          <div className="sh">
            <h2 className="t2 display">
              {accountability.title} <span>{accountability.titleHighlight}</span>
            </h2>
            <Button variant="ghost" href={accountability.cta.href}>
              {accountability.cta.label}
            </Button>
          </div>
        </Reveal>

        <Reveal>
          <div className="tr">
            {accountability.items.map((item) => (
              <Link
                key={item.title}
                href={item.href}
                className={`tr-card tr-card-${item.id}`}
              >
                <div className={`tr-glow tr-glow-${item.id}`} />
                <div className="tr-bg-logo-wrap">
                  <Image
                    src={item.logo}
                    alt={`${item.title} Logo`}
                    width={180}
                    height={120}
                    className="tr-bg-logo"
                  />
                </div>
                <div className="tr-top">
                  <span className="tr-badge">
                    <span className={`tr-dot tr-dot-${item.id}`} />
                    {item.tag}
                  </span>
                  <span className="tr-arrow" aria-hidden="true">
                    ↗
                  </span>
                </div>
                <div className="tr-body">
                  <b className="tr-title display">{item.title}</b>
                </div>
                <span className="tr-sub">{item.subtitle}</span>
              </Link>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
