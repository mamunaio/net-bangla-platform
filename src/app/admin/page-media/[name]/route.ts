import { getPageImage } from "@/lib/page-editor";
import { isAdmin } from "../../session";

export async function GET(_request: Request, { params }: { params: Promise<{ name: string }> }) {
  if (!(await isAdmin())) return new Response(null, { status: 404 });
  const image = await getPageImage((await params).name);
  if (!image) return new Response(null, { status: 404 });
  return new Response(new Uint8Array(image.bytes), { headers: {
    "Content-Type": image.type,
    "X-Content-Type-Options": "nosniff",
    "Cache-Control": "private, no-store",
  } });
}
