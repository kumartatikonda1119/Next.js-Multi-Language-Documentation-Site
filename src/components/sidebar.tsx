"use client";

import Link from "next/link";
import { useState } from "react";

type Item = { slug: string; title: string };

type Props = {
  items: Item[];
  basePath: string;
  activeSlug: string;
};

export function Sidebar({ items, basePath, activeSlug }: Props) {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside
      data-testid="sidebar"
      className="w-full rounded border p-3 lg:max-w-xs"
    >
      <button
        type="button"
        className="mb-3 rounded border px-3 py-1 text-sm"
        onClick={() => setCollapsed((value) => !value)}
        aria-expanded={!collapsed}
        aria-controls="sidebar-nav"
      >
        {collapsed ? "Expand" : "Collapse"}
      </button>
      {!collapsed && (
        <nav id="sidebar-nav" className="space-y-1">
          {items.map((item) => (
            <Link
              key={item.slug}
              data-testid={`sidebar-nav-link-${item.slug}`}
              href={`${basePath}/${item.slug}`}
              aria-current={activeSlug === item.slug ? "page" : undefined}
              className={`block rounded px-2 py-1 text-sm ${activeSlug === item.slug ? "bg-foreground text-background" : "hover:underline"}`}
            >
              {item.title}
            </Link>
          ))}
        </nav>
      )}
    </aside>
  );
}
