import { editablePages, isEditablePage } from "@/content/page-editor";
import { getPageImage, readEditorPage } from "@/lib/page-editor";

export async function GET(_request: Request, { params }: { params: Promise<{ name: string }> }) {
  const { name } = await params;
  if (!/^[0-9a-f-]{36}\.(png|jpg|webp)$/.test(name)) return new Response(null, { status: 404 });
  const states = await Promise.all(Object.keys(editablePages).filter(isEditablePage).map(readEditorPage));
  if (!states.some(({ published }) => published?.image === "/page-media/" + name)) return new Response(null, { status: 404 });
  const image = await getPageImage(name);
  if (!image) return new Response(null, { status: 404 });
  return new Response(new Uint8Array(image.bytes), { headers: {
    "Content-Type": image.type,
    "X-Content-Type-Options": "nosniff",
    "Cache-Control": "public, max-age=31536000, immutable",
  } });
}
