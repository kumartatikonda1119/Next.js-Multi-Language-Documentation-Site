"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Locale, SUPPORTED_LOCALES } from "@/lib/constants";

const localeLabel: Record<Locale, string> = {
  en: "English",
  es: "Español",
  fr: "Français",
  de: "Deutsch",
};

type Props = {
  currentLocale: Locale;
  label?: string;
};

export function LanguageSwitcher({ currentLocale, label }: Props) {
  const pathname = usePathname();

  const getLocalePath = (targetLocale: Locale) => {
    const segments = pathname.split("/").filter(Boolean);
    if (
      segments.length > 0 &&
      SUPPORTED_LOCALES.includes(segments[0] as Locale)
    ) {
      segments[0] = targetLocale;
      return `/${segments.join("/")}`;
    }
    if (segments[0] === "docs") {
      return `/${targetLocale}/${segments.join("/")}`;
    }
    return `/${targetLocale}/docs/v1/introduction`;
  };

  return (
    <div
      data-testid="language-switcher"
      className="flex items-center gap-2 text-sm"
      aria-label={label ?? "Language"}
    >
      {label ? <span className="text-xs opacity-80">{label}</span> : null}
      {SUPPORTED_LOCALES.map((locale) => (
        <Link
          key={locale}
          href={getLocalePath(locale)}
          aria-label={`Switch language to ${localeLabel[locale]}`}
          className={`rounded px-2 py-1 ${locale === currentLocale ? "bg-foreground text-background" : "border"}`}
        >
          {localeLabel[locale]}
        </Link>
      ))}
    </div>
  );
}
