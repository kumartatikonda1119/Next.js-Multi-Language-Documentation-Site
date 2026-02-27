import { DocsScreen } from "@/components/docs-screen";
import { DEFAULT_LOCALE } from "@/lib/constants";
import { isVersion, getStaticDocParams } from "@/lib/docs";
import { notFound } from "next/navigation";

export const revalidate = 60;

type Props = {
  params: Promise<{ version: string; slug: string }>;
};

export async function generateStaticParams() {
  const localized = await getStaticDocParams();
  return localized
    .filter((item) => item.locale === DEFAULT_LOCALE)
    .map((item) => ({ version: item.version, slug: item.slug }));
}

export default async function DocPage({ params }: Props) {
  const { version, slug } = await params;
  if (!isVersion(version)) {
    notFound();
  }

  return <DocsScreen locale={DEFAULT_LOCALE} version={version} slug={slug} />;
}
