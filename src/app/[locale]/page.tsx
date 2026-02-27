import { redirect } from "next/navigation";
import { DEFAULT_LOCALE } from "@/lib/constants";
import { isLocale } from "@/lib/docs";

type Props = {
  params: Promise<{ locale: string }>;
};

export default async function LocaleHome({ params }: Props) {
  const { locale } = await params;
  const target = isLocale(locale) ? locale : DEFAULT_LOCALE;
  redirect(`/${target}/docs/v1/introduction`);
}
