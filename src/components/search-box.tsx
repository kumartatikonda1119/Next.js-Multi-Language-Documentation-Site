"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";

type SearchItem = {
  locale: string;
  version: string;
  slug: string;
  title: string;
  text: string;
};

type Props = {
  placeholder: string;
  noResultsLabel: string;
};

export function SearchBox({ placeholder, noResultsLabel }: Props) {
  const [query, setQuery] = useState("");
  const [items, setItems] = useState<SearchItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    fetch("/api/search")
      .then((response) => response.json())
      .then((data) => setItems(data.items ?? []))
      .catch(() => setItems([]))
      .finally(() => setLoading(false));
  }, []);

  const results = useMemo(() => {
    const text = query.trim().toLowerCase();
    if (!text) return [];
    return items
      .filter((item) =>
        `${item.title} ${item.text}`.toLowerCase().includes(text),
      )
      .slice(0, 8);
  }, [items, query]);

  const showNoResults = query.trim().length > 0 && results.length === 0;

  return (
    <div className="w-full max-w-md">
      <input
        data-testid="search-input"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder={placeholder}
        aria-label="Search documentation"
        className="w-full rounded border px-3 py-2 text-sm"
      />

      {loading && query.trim().length > 0 ? (
        <div className="mt-2 text-sm opacity-80">Loading...</div>
      ) : null}

      {results.length > 0 && (
        <div data-testid="search-results" className="mt-2 rounded border p-2">
          {results.map((result) => (
            <Link
              key={`${result.locale}-${result.version}-${result.slug}`}
              href={`/${result.locale}/docs/${result.version}/${result.slug}`}
              className="block rounded px-2 py-1 text-sm hover:bg-foreground hover:text-background"
            >
              <div className="font-medium">{result.title}</div>
              <div className="text-xs opacity-80">
                {result.locale.toUpperCase()} / {result.version.toUpperCase()}
              </div>
            </Link>
          ))}
        </div>
      )}

      {showNoResults && (
        <div
          data-testid="search-no-results"
          className="mt-2 text-sm opacity-80"
        >
          {noResultsLabel}
        </div>
      )}
    </div>
  );
}
