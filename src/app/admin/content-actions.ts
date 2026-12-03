"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { writeContent } from "@/lib/admin-content";
import { partnerLogos } from "@/content/admin-defaults";
import { requireAdmin } from "./session";

function field(data: FormData, name: string, limit: number) {
  const value = data.get(name);
  return typeof value === "string" && value.trim().length <= limit ? value.trim() : "";
}

export async function saveEntry(section: "faq" | "reviews" | "partners", key: string, data: FormData) {
  await requireAdmin();
  if (!["faq", "reviews", "partners"].includes(section) || !/^\d+$/.test(key)) return;
  const title = field(data, "title", 240);
  const body = field(data, "body", 5000);
  const role = field(data, "role", 250);
  const rating = Number(field(data, "rating", 4));
  const logo = field(data, "logo", 160);
  const valid = title && (section === "partners"
    ? partnerLogos.some((item) => item.image === logo)
    : body && (section !== "reviews" || (role && rating >= 1 && rating <= 5)));
  if (!valid) redirect("/admin/" + section + "?error=1");

  // Store entries individually so edits to different cards do not overwrite one another.
  await writeContent(section + "-" + key, { title, body, role, rating, logo });
  const publicPath = { faq: "/faq", reviews: "/success-stories", partners: "/technology-partners" };
  revalidatePath(publicPath[section]);
  redirect("/admin/" + section + "?saved=" + key + "#entry-" + key);
}

export async function saveSettings(data: FormData) {
  await requireAdmin();
  const recentLimit = Number(field(data, "recentLimit", 2));
  if (!Number.isInteger(recentLimit) || recentLimit < 1 || recentLimit > 20) redirect("/admin/settings?error=1");
  await writeContent("settings", { recentLimit });
  revalidatePath("/admin");
  redirect("/admin/settings?saved=1");
}
