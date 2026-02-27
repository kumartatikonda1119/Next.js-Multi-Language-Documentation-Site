import fs from "node:fs/promises";
import path from "node:path";
import matter from "gray-matter";
import {
  DEFAULT_LOCALE,
  Locale,
  SUPPORTED_LOCALES,
  SUPPORTED_VERSIONS,
  Version,
} from "@/lib/constants";
import { slugify } from "@/lib/slugify";

export type Heading = {
  id: string;
  text: string;
  level: number;
};

export type DocPage = {
  title: string;
  slug: string;
  version: Version;
  locale: Locale;
  content: string;
  headings: Heading[];
};

export type DocNavItem = {
  slug: string;
  title: string;
};

const docsRoot = path.join(process.cwd(), "_docs");

export function isLocale(value: string): value is Locale {
  return (SUPPORTED_LOCALES as readonly string[]).includes(value);
}

export function isVersion(value: string): value is Version {
  return (SUPPORTED_VERSIONS as readonly string[]).includes(value);
}

function extractHeadings(content: string): Heading[] {
  const headings: Heading[] = [];
  for (const line of content.split("\n")) {
    const match = /^(#{1,3})\s+(.+)$/.exec(line.trim());
    if (!match) continue;
    const text = match[2].replace(/`/g, "").trim();
    headings.push({ id: slugify(text), text, level: match[1].length });
  }
  return headings;
}

function getDocFilePath(locale: Locale, version: Version, slug: string) {
  return path.join(docsRoot, locale, version, `${slug}.md`);
}

export async function getDocPage(
  locale: Locale,
  version: Version,
  slug: string,
): Promise<DocPage | null> {
  const localePath = getDocFilePath(locale, version, slug);
  const fallbackPath = getDocFilePath(DEFAULT_LOCALE, version, slug);
  const filePath = (await exists(localePath))
    ? localePath
    : (await exists(fallbackPath))
      ? fallbackPath
      : null;

  if (!filePath) return null;

  const raw = await fs.readFile(filePath, "utf8");
  const parsed = matter(raw);
  const title = String(parsed.data.title ?? slug);

  return {
    title,
    slug,
    version,
    locale,
    content: parsed.content,
    headings: extractHeadings(parsed.content),
  };
}

export async function getDocNav(
  locale: Locale,
  version: Version,
): Promise<DocNavItem[]> {
  const dir = path.join(docsRoot, locale, version);
  const fallbackDir = path.join(docsRoot, DEFAULT_LOCALE, version);
  const targetDir = (await exists(dir)) ? dir : fallbackDir;

  const files = await fs.readdir(targetDir);
  const items: DocNavItem[] = [];

  for (const fileName of files) {
    if (!fileName.endsWith(".md")) continue;
    const slug = fileName.replace(/\.md$/, "");
    const page = await getDocPage(locale, version, slug);
    if (!page) continue;
    items.push({ slug, title: page.title });
  }

  return items;
}

export async function getStaticDocParams() {
  const params: Array<{ locale: Locale; version: Version; slug: string }> = [];
  for (const locale of SUPPORTED_LOCALES) {
    for (const version of SUPPORTED_VERSIONS) {
      const dir = path.join(docsRoot, locale, version);
      if (!(await exists(dir))) continue;
      const files = await fs.readdir(dir);
      for (const file of files) {
        if (!file.endsWith(".md")) continue;
        params.push({ locale, version, slug: file.replace(/\.md$/, "") });
      }
    }
  }
  return params;
}

export async function getAllDocsForSearch() {
  const entries: Array<{
    locale: Locale;
    version: Version;
    slug: string;
    title: string;
    text: string;
  }> = [];
  const params = await getStaticDocParams();

  for (const item of params) {
    const doc = await getDocPage(item.locale, item.version, item.slug);
    if (!doc) continue;
    entries.push({
      locale: item.locale,
      version: item.version,
      slug: item.slug,
      title: doc.title,
      text: doc.content,
    });
  }

  return entries;
}

async function exists(filePath: string) {
  try {
    await fs.access(filePath);
    return true;
  } catch {
    return false;
  }
}
