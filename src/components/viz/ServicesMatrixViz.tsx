import Link from "next/link";
import { ArrowUpRight, ChartNoAxesCombined, Database, Headset, Megaphone, Target } from "lucide-react";
import { divisionsData } from "@/content/services";

const links = [
  { slug: "contact-center", label: "Contact Center & CX", icon: Headset },
  { slug: "lead-generation", label: "Lead Generation", icon: Target },
  { slug: "seo", label: "SEO", icon: ChartNoAxesCombined },
  { slug: "digital-marketing", label: "Digital Marketing", icon: Megaphone },
  { slug: "data-back-office", label: "Data & Back Office", icon: Database },
];

export function ServicesMatrixViz() {
  return (
    <nav
      aria-label="Service divisions"
      className="relative isolate w-full max-w-[500px] overflow-hidden rounded-[30px] border border-[#8a9cff40] bg-[#0b1028] p-4 shadow-[0_24px_64px_-20px_#030515] sm:p-6"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,#3441a066,transparent_68%),linear-gradient(140deg,#18234f,transparent_55%)]" />
      <div className="mb-4 flex items-center gap-3 px-1">
        <span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-[#9bb0ff] shadow-[0_0_14px_#8398ff]" />
        <span className="display text-lg font-bold text-white">Service divisions</span>
      </div>
      <ul className="grid grid-cols-2 gap-2.5 sm:gap-3">
        {links.map(({ slug, label, icon: Icon }) => {
          const color = divisionsData.find((division) => division.slug === slug)?.color ?? "#9bb0ff";
          return (
            <li key={slug} className={slug === "data-back-office" ? "col-span-2" : undefined}>
              <Link
                href={`/services/${slug}`}
                className="group flex h-full min-h-[76px] items-center gap-2 rounded-[18px] border border-white/10 bg-[#0a1129]/80 px-2.5 py-3 transition-colors hover:border-[#899fff]/70 hover:bg-[#19254e] focus-visible:border-[#899fff] sm:gap-3 sm:px-3"
              >
                <span
                  aria-hidden="true"
                  className="grid size-8 shrink-0 place-items-center rounded-xl border sm:size-10"
                  style={{ color, borderColor: `${color}4d`, backgroundColor: `${color}1a` }}
                >
                  <Icon size={17} />
                </span>
                <span className="min-w-0 flex-1 text-xs font-semibold leading-tight text-[#eef1ff] sm:text-sm">{label}</span>
                <ArrowUpRight size={15} aria-hidden="true" className="hidden shrink-0 text-[#a4b5f3] transition-colors group-hover:text-white sm:block" />
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
