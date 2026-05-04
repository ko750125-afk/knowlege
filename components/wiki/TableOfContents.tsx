"use client";

import { useEffect, useState } from "react";

type TocItem = { id: string; text: string; level: 2 | 3 };

export function TableOfContents() {
  const [items, setItems] = useState<TocItem[]>([]);

  useEffect(() => {
    const root = document.querySelector("[data-wiki-article]");
    if (!root) return;
    const hs = Array.from(root.querySelectorAll("h2, h3")) as HTMLElement[];
    const next: TocItem[] = [];
    hs.forEach((el, i) => {
      let id = el.id;
      if (!id) {
        id = `wiki-section-${i}`;
        el.id = id;
      }
      next.push({
        id,
        text: el.textContent?.trim() ?? "",
        level: el.tagName === "H2" ? 2 : 3,
      });
    });
    setItems(next);
  }, []);

  if (items.length === 0) return null;

  return (
    <nav className="text-sm" aria-label="???�이지 목차">
      <p className="mb-2 font-semibold text-muted-foreground">???�이지</p>
      <ul className="space-y-1.5 border-l border-border pl-3">
        {items.map((it) => (
          <li
            key={it.id}
            className={it.level === 3 ? "pl-2" : undefined}
            style={{ marginLeft: it.level === 3 ? undefined : 0 }}
          >
            <a
              href={`#${it.id}`}
              className="block text-muted-foreground transition-colors hover:text-foreground"
            >
              {it.text}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
