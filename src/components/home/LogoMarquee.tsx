import { ClientLogos } from "@/components/corporate/HomeSections";

/** Client logo strip; the corporate design always shows the moving marquee. */
export function LogoMarquee(props: { stationary?: boolean }) {
  void props;
  return <ClientLogos />;
}
