import React from "react";
import Image from "next/image";
import { siteConfig } from "@/content/site";
import { Marquee } from "@/components/ui/Marquee";
import { Reveal } from "@/components/ui/Reveal";

export function LogoMarquee({ stationary = false }: { stationary?: boolean }) {
  const { clientLogos } = siteConfig;

  const logos = clientLogos.map((logo) => (
    <div key={logo.src} className="lt">
      <Image
        src={logo.src}
        alt={logo.name}
        width={logo.width}
        height={logo.height}
        loading="lazy"
        decoding="async"
      />
    </div>
  ));

  return (
    <div className="w">
      <Reveal>
        <div className="lg py-4">
          {stationary ? (
            <div className="logo-strip-static">{logos}</div>
          ) : (
            <Marquee>{logos}</Marquee>
          )}
        </div>
      </Reveal>
    </div>
  );
}
