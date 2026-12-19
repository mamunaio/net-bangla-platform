import Image from "next/image";

/** A photo for the right-hand side of a page hero, with the hover zoom. */
export function HeroPhoto({ src, alt, width, height, position }: { src: string; alt: string; width: number; height: number; position?: string }) {
  return (
    <div className="cx-hero-photo">
      <Image src={src} alt={alt} width={width} height={height} sizes="(max-width: 980px) calc(100vw - 48px), 560px" priority style={position ? { objectPosition: position } : undefined} />
    </div>
  );
}
