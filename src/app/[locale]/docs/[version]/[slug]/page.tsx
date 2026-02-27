import { DocsScreen } from "@/components/docs-screen";
import { isLocale, isVersion, getStaticDocParams } from "@/lib/docs";
import { notFound } from "next/navigation";

export const revalidate = 60;

type Props = {
  params: Promise<{ locale: string; version: string; slug: string }>;
};

export async function generateStaticParams() {
  return getStaticDocParams();
}

export default async function LocalizedDocPage({ params }: Props) {
  const { locale, version, slug } = await params;

  if (!isLocale(locale) || !isVersion(version)) {
    notFound();
  }

  return <DocsScreen locale={locale} version={version} slug={slug} />;
}
