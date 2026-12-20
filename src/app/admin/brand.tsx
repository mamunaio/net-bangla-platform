import Image from "next/image";
import Link from "next/link";

export function AdminBrand({ href = "/admin" }: { href?: string }) {
  return (
    <Link href={href} className="admin-brand">
      <Image src="/brand/net-bangla-logo-nav.webp" width={480} height={169} sizes="140px" alt="Net Bangla" priority />
      <span>CRM workspace</span>
    </Link>
  );
}
