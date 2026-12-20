import { randomUUID } from "node:crypto";
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { connection } from "next/server";
import { replaceFile } from "./replace-file";
import { enquiryDirectory } from "./enquiries";

export async function readContent<T>(key: string, fallback: T): Promise<T> {
  await connection();
  const directory = enquiryDirectory();
  if (!directory) return fallback;
  try {
    return JSON.parse(await readFile(join(directory, "content", key + ".json"), "utf8")) as T;
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return fallback;
    throw error;
  }
}

export async function writeContent(key: string, value: unknown) {
  const directory = enquiryDirectory();
  if (!directory) throw new Error("Content storage has not been configured");
  const folder = join(directory, "content");
  await mkdir(folder, { recursive: true, mode: 0o700 });
  const temporary = join(folder, randomUUID() + ".tmp");
  try {
    await writeFile(temporary, JSON.stringify(value), { flag: "wx", mode: 0o600 });
    await replaceFile(temporary, join(folder, key + ".json"));
  } finally {
    await rm(temporary, { force: true });
  }
}
