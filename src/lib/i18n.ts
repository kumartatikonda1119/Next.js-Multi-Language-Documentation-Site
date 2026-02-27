import fs from "node:fs/promises";
import path from "node:path";
import { DEFAULT_LOCALE, Locale } from "@/lib/constants";

export type Dictionary = {
  searchPlaceholder: string;
  editThisPage: string;
  feedbackLabel: string;
  feedbackButton: string;
  feedbackSuccess: string;
  noResults: string;
  versions: string;
  language: string;
};

const fallbackDictionary: Dictionary = {
  searchPlaceholder: "Search documentation...",
  editThisPage: "Edit this page on GitHub",
  feedbackLabel: "Was this page helpful?",
  feedbackButton: "Submit feedback",
  feedbackSuccess: "Thanks for your feedback!",
  noResults: "No results found",
  versions: "Version",
  language: "Language",
};

export async function getDictionary(locale: Locale): Promise<Dictionary> {
  const file = path.join(
    process.cwd(),
    "public",
    "locales",
    locale,
    "common.json",
  );
  const fallbackFile = path.join(
    process.cwd(),
    "public",
    "locales",
    DEFAULT_LOCALE,
    "common.json",
  );

  const content = await readJson(file).catch(() => readJson(fallbackFile));
  return {
    ...fallbackDictionary,
    ...(content as Partial<Dictionary>),
  };
}

async function readJson(filePath: string): Promise<unknown> {
  const raw = await fs.readFile(filePath, "utf8");
  return JSON.parse(raw);
}
