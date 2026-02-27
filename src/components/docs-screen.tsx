import Link from "next/link";
import { notFound } from "next/navigation";
import { DocMarkdown } from "@/components/doc-markdown";
import { FeedbackWidget } from "@/components/feedback-widget";
import { LanguageSwitcher } from "@/components/language-switcher";
import { SearchBox } from "@/components/search-box";
import { Sidebar } from "@/components/sidebar";
import { TableOfContents } from "@/components/table-of-contents";
import { ThemeToggle } from "@/components/theme-toggle";
import { VersionSelector } from "@/components/version-selector";
import { Locale, Version } from "@/lib/constants";
import { getDocNav, getDocPage } from "@/lib/docs";
import { getDictionary } from "@/lib/i18n";

type Props = {
  locale: Locale;
  version: Version;
  slug: string;
};

export async function DocsScreen({ locale, version, slug }: Props) {
  const [dictionary, doc, navItems] = await Promise.all([
    getDictionary(locale),
    getDocPage(locale, version, slug),
    getDocNav(locale, version),
  ]);

  if (!doc) {
    notFound();
  }

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-20 border-b bg-background/95 px-3 py-3 backdrop-blur">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="text-sm font-semibold">Documentation Portal</div>
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-2">
            <SearchBox
              placeholder={dictionary.searchPlaceholder}
              noResultsLabel={dictionary.noResults}
            />
            <VersionSelector version={version} label={dictionary.versions} />
            <LanguageSwitcher
              currentLocale={locale}
              label={dictionary.language}
            />
            <ThemeToggle />
          </div>
        </div>
      </header>

      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-4 p-3 lg:grid-cols-[260px_minmax(0,1fr)_240px]">
        <div className="lg:sticky lg:top-22 lg:h-[calc(100vh-6rem)] lg:overflow-auto">
          <Sidebar
            items={navItems}
            activeSlug={slug}
            basePath={`/${locale}/docs/${version}`}
          />
        </div>

        <main className="min-w-0">
          <h1 className="mb-4 text-2xl font-semibold">{doc.title}</h1>
          <DocMarkdown content={doc.content} />
          <div className="mt-5">
            <Link
              href={`https://github.com/your-org/your-repo/blob/main/_docs/${locale}/${version}/${slug}.md`}
              target="_blank"
              rel="noreferrer"
              className="text-sm underline"
            >
              {dictionary.editThisPage}
            </Link>
          </div>
          <FeedbackWidget
            label={dictionary.feedbackLabel}
            buttonLabel={dictionary.feedbackButton}
            successLabel={dictionary.feedbackSuccess}
          />
        </main>

        <div className="hidden lg:sticky lg:top-22 lg:block lg:h-[calc(100vh-6rem)] lg:overflow-auto">
          <TableOfContents items={doc.headings} />
        </div>
      </div>
    </div>
  );
}
