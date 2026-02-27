"use client";

import { useEffect, useMemo, useState } from "react";

type Item = {
  id: string;
  text: string;
  level: number;
};

type Props = {
  items: Item[];
};

export function TableOfContents({ items }: Props) {
  const [activeId, setActiveId] = useState<string>(items[0]?.id ?? "");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "0px 0px -70% 0px", threshold: [0, 1] },
    );

    for (const item of items) {
      const element = document.getElementById(item.id);
      if (element) observer.observe(element);
    }

    return () => observer.disconnect();
  }, [items]);

  const visibleItems = useMemo(
    () => items.filter((item) => item.level <= 3),
    [items],
  );

  return (
    <nav
      data-testid="table-of-contents"
      className="w-full max-w-xs rounded border p-3 text-sm"
      aria-label="Table of contents"
    >
      <p className="mb-2 font-semibold">On this page</p>
      {visibleItems.map((item) => (
        <a
          key={item.id}
          href={`#${item.id}`}
          data-testid={`toc-link-${item.id}`}
          data-active={activeId === item.id ? "true" : "false"}
          className={`block py-1 ${activeId === item.id ? "font-semibold" : "opacity-80"}`}
          aria-current={activeId === item.id ? "location" : undefined}
          style={{ paddingLeft: `${(item.level - 1) * 8}px` }}
        >
          {item.text}
        </a>
      ))}
    </nav>
  );
}
