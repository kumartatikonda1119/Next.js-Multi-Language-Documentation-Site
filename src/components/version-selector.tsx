"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { SUPPORTED_VERSIONS, Version } from "@/lib/constants";

type Props = {
  version: Version;
  label?: string;
};

export function VersionSelector({ version, label }: Props) {
  const pathname = usePathname();

  const buildVersionPath = (targetVersion: Version) => {
    const segments = pathname.split("/").filter(Boolean);
    const docsIndex = segments.findIndex((value) => value === "docs");
    if (docsIndex >= 0 && segments[docsIndex + 1]) {
      segments[docsIndex + 1] = targetVersion;
      return `/${segments.join("/")}`;
    }
    return `/en/docs/${targetVersion}/introduction`;
  };

  return (
    <details className="relative">
      <summary
        data-testid="version-selector"
        className="cursor-pointer list-none rounded border px-3 py-2 text-sm"
        aria-label={label ?? "Version"}
      >
        <span className="inline-flex items-center gap-2">
          {label ? <span className="text-xs opacity-80">{label}</span> : null}
          <span>{version.toUpperCase()}</span>
        </span>
      </summary>
      <div className="absolute right-0 z-20 mt-1 w-32 rounded border bg-background p-1 shadow">
        {SUPPORTED_VERSIONS.map((option) => (
          <Link
            key={option}
            data-testid={`version-option-${option}`}
            href={buildVersionPath(option)}
            aria-label={`Switch to ${option.toUpperCase()}`}
            className="block rounded px-2 py-1 text-sm hover:bg-foreground hover:text-background"
          >
            {option.toUpperCase()}
          </Link>
        ))}
      </div>
    </details>
  );
}
