import { Suspense } from "react";
import { notFound } from "next/navigation";
import { isEditablePage } from "@/content/page-editor";
import { readEditorPage } from "@/lib/page-editor";
import { EditableHero } from "@/components/ui/EditableHero";
import { Hero } from "@/components/home/Hero";
import { requireAdmin } from "../../../session";

async function Preview({ params }: { params: Promise<{ page: string }> }) {
  await requireAdmin();
  const { page } = await params;
  if (!isEditablePage(page)) notFound();
  const { draft } = await readEditorPage(page);
  if (page === "home") return <main><Hero content={draft} /></main>;
  const image = draft.image.startsWith("/page-media/") ? "/admin" + draft.image : draft.image;
  return <main><EditableHero page={page} hero={{ ...draft, image }} preview /></main>;
}

export default function PreviewPage(props: Parameters<typeof Preview>[0]) {
  return <Suspense fallback={<p>Loading preview…</p>}><Preview {...props} /></Suspense>;
}
