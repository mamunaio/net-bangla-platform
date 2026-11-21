import React from "react";
import Image from "next/image";
import { siteConfig } from "@/content/site";
import { Marquee } from "@/components/ui/Marquee";
import { Reveal } from "@/components/ui/Reveal";

export function LogoMarquee() {
  const { clientLogos } = siteConfig;

  return (
    <div className="w">
      <Reveal>
        <div className="lg py-4">
          <Marquee>
            {clientLogos.map((logo, index) => (
              <div key={`${logo.name}-${index}`} className="lt">
                <Image
                  src={logo.src}
                  alt={logo.name}
                  width={logo.width}
                  height={logo.height}
                  loading="lazy"
                  decoding="async"
                />
              </div>
            ))}
          </Marquee>
        </div>
      </Reveal>
    </div>
  );
}
