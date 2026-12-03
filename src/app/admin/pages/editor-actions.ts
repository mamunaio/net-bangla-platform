"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { editablePages, isEditablePage, layouts, themes, spacingOptions, type HeroDraft } from "@/content/page-editor";
import { changeEditorPage, newVersion, storePageImage } from "@/lib/page-editor";
import { requireAdmin } from "../session";

function text(data: FormData, name: string, limit: number) {
  const value = data.get(name);
  if (typeof value !== "string" || value.trim().length > limit) return "";
  return value.trim();
}

function choice<T extends string>(value: FormDataEntryValue | null, values: readonly T[]) {
  return values.find((item) => item === value);
}

export async function saveHero(page: string, data: FormData) {
  await requireAdmin();
  if (!isEditablePage(page)) return;
  const editor = "/admin/pages/" + page;
  const title = text(data, "title", 140);
  const highlight = text(data, "highlight", 100);
  const description = text(data, "description", 600);
  const alt = text(data, "alt", 200);
  const ctaLabel = text(data, "ctaLabel", 50);
  const ctaHref = text(data, "ctaHref", 200);
  const layout = choice(data.get("layout"), layouts);
  const theme = choice(data.get("theme"), themes);
  const spacing = choice(data.get("spacing"), spacingOptions);
  const file = data.get("upload");
  let image = text(data, "image", 180);

  if (!title || !description || !ctaLabel || !layout || !theme || !spacing ||
      !/^(?:\/(?![\/\\])|#)[a-z0-9/_#?&=.%~-]*$/i.test(ctaHref) ||
      !/^\/(?![\/\\])[a-z0-9/_-]+\.(png|webp|jpe?g|avif)$/i.test(image)) {
    redirect(editor + "?error=fields");
  }
  if (file instanceof File && file.size) {
    const uploaded = await storePageImage(file);
    if (!uploaded) redirect(editor + "?error=image");
    image = uploaded;
  }
  const draft: HeroDraft = { title, highlight, description, alt, ctaLabel, ctaHref, layout, theme, spacing, image, mobileImageFirst: data.has("mobileImageFirst") };
  await changeEditorPage(page, (state) => ({ ...state, draft }));
  revalidatePath(editor);
  redirect(editor + "?saved=draft");
}

export async function publishHero(page: string) {
  await requireAdmin();
  if (!isEditablePage(page)) return;
  await changeEditorPage(page, (state) => ({
    ...state, published: state.draft, versions: [newVersion(state.draft), ...state.versions].slice(0, 30),
  }));
  revalidatePath(editablePages[page].path);
  redirect("/admin/pages/" + page + "?saved=published");
}

export async function restoreHero(page: string, version: string) {
  await requireAdmin();
  if (!isEditablePage(page)) return;
  await changeEditorPage(page, (state) => {
    if (version === "original") return { ...state, published: null };
    const selected = state.versions.find((item) => item.id === version);
    return selected ? { ...state, published: selected.hero } : state;
  });
  revalidatePath(editablePages[page].path);
  redirect("/admin/pages/" + page + "?saved=restored");
}
