import Image from "next/image";
import Link from "next/link";

export function AdminBrand({ href = "/admin" }: { href?: string }) {
  return (
    <Link href={href} className="admin-brand">
      <Image src="/brand/net-bangla-logo-white.svg" width={132} height={38} alt="Net Bangla" priority />
      <span>Admin workspace</span>
    </Link>
  );
}
