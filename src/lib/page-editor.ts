import { randomUUID } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { editablePages, type EditablePage, type HeroDraft } from "@/content/page-editor";
import { enquiryDirectory } from "./enquiries";
import { readContent, writeContent } from "./admin-content";

type Version = { id: string; createdAt: string; hero: HeroDraft };
type PageState = { draft: HeroDraft; published: HeroDraft | null; versions: Version[] };

export function readEditorPage(page: EditablePage) {
  return readContent<PageState>("page-" + page, { draft: editablePages[page].hero, published: null, versions: [] });
}

const pendingWrites = new Map<EditablePage, Promise<void>>();
export async function changeEditorPage(page: EditablePage, update: (state: PageState) => PageState) {
  const previous = pendingWrites.get(page) ?? Promise.resolve();
  const next = previous.catch(() => {}).then(async () => {
    const state = await readEditorPage(page);
    await writeContent("page-" + page, update(state));
  });
  pendingWrites.set(page, next);
  try {
    await next;
  } finally {
    if (pendingWrites.get(page) === next) pendingWrites.delete(page);
  }
}

export function newVersion(hero: HeroDraft): Version {
  return { id: randomUUID(), createdAt: new Date().toISOString(), hero };
}

const imagePattern = /^[0-9a-f-]{36}\.(png|jpg|webp)$/;
const mediaTypes = { png: "image/png", jpg: "image/jpeg", webp: "image/webp" } as const;

export async function storePageImage(file: File) {
  const directory = enquiryDirectory();
  if (!directory || file.size > 750_000) return null;
  const bytes = Buffer.from(await file.arrayBuffer());
  const extension = bytes.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10])) ? "png" :
    bytes.subarray(0, 3).equals(Buffer.from([255, 216, 255])) ? "jpg" :
    bytes.toString("ascii", 0, 4) === "RIFF" && bytes.toString("ascii", 8, 12) === "WEBP" ? "webp" : null;
  if (!extension || file.type !== mediaTypes[extension]) return null;
  const folder = join(directory, "page-media");
  await mkdir(folder, { recursive: true, mode: 0o700 });
  const name = randomUUID() + "." + extension;
  await writeFile(join(folder, name), bytes, { flag: "wx", mode: 0o600 });
  return "/page-media/" + name;
}

export async function getPageImage(name: string) {
  const match = imagePattern.exec(name);
  const directory = enquiryDirectory();
  if (!match || !directory) return null;
  try {
    return { bytes: await readFile(join(directory, "page-media", name)), type: mediaTypes[match[1] as keyof typeof mediaTypes] };
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return null;
    throw error;
  }
}
