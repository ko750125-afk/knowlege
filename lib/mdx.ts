import fs from "node:fs";
import path from "node:path";
import type { ReactElement } from "react";

import matter from "gray-matter";
import { compileMDX } from "next-mdx-remote/rsc";
import rehypePrettyCode from "rehype-pretty-code";
import rehypeSlug from "rehype-slug";
import remarkGfm from "remark-gfm";

import { getWikiMdxComponents } from "@/components/wiki/mdx-components";
import { CATEGORY_ORDER, isCategoryId, type CategoryId } from "@/lib/categories";
import type { CategoryMetaFile, TermFrontmatter, TermListItem } from "@/lib/types";

const WIKI_ROOT = path.join(process.cwd(), "content", "wiki");

function readCategoryMeta(categoryDir: string): CategoryMetaFile | null {
  const metaPath = path.join(categoryDir, "_meta.json");
  if (!fs.existsSync(metaPath)) return null;
  try {
    const raw = fs.readFileSync(metaPath, "utf8");
    return JSON.parse(raw) as CategoryMetaFile;
  } catch {
    return null;
  }
}

function assertTermFrontmatter(
  data: Record<string, unknown>,
  filePath: string,
): TermFrontmatter {
  const required = ["title", "slug", "category", "order", "summary", "mnemonic"] as const;
  for (const key of required) {
    if (data[key] === undefined || data[key] === null) {
      throw new Error(`Missing frontmatter "${key}" in ${filePath}`);
    }
  }
  return {
    title: String(data.title),
    slug: String(data.slug),
    category: String(data.category),
    icon: data.icon !== undefined ? String(data.icon) : undefined,
    order: Number(data.order),
    summary: String(data.summary),
    mnemonic: String(data.mnemonic),
    relatedSlugs: Array.isArray(data.relatedSlugs)
      ? data.relatedSlugs.map(String)
      : undefined,
  };
}

/** All .mdx term files under content/wiki */
export function getAllTerms(): TermListItem[] {
  if (!fs.existsSync(WIKI_ROOT)) return [];

  const terms: TermListItem[] = [];
  const categoryDirs = fs
    .readdirSync(WIKI_ROOT, { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => d.name);

  for (const cat of categoryDirs) {
    const dir = path.join(WIKI_ROOT, cat);
    const files = fs.readdirSync(dir).filter((f) => f.endsWith(".mdx") && f !== "index.mdx");
    for (const file of files) {
      const filePath = path.join(dir, file);
      const raw = fs.readFileSync(filePath, "utf8");
      const { data } = matter(raw);
      const fm = assertTermFrontmatter(data as Record<string, unknown>, filePath);
      if (fm.category !== cat) {
        throw new Error(
          `Category mismatch in ${filePath}: folder "${cat}" vs frontmatter.category "${fm.category}"`,
        );
      }
      terms.push({ ...fm, filePath });
    }
  }

  const catIndex = (id: string): number => {
    const i = CATEGORY_ORDER.indexOf(id as CategoryId);
    return i === -1 ? 999 : i;
  };

  return terms.sort((a, b) => {
    const ca = catIndex(a.category);
    const cb = catIndex(b.category);
    if (ca !== cb) return ca - cb;
    return a.order - b.order;
  });
}

export function getTermsByCategory(categoryId: string): TermListItem[] {
  return getAllTerms().filter((t) => t.category === categoryId);
}

export function getTermByCategoryAndSlug(
  categoryId: string,
  slug: string,
): TermListItem | undefined {
  return getAllTerms().find((t) => t.category === categoryId && t.slug === slug);
}

/** Slug is unique across the wiki */
export function getTermBySlugGlobal(slug: string): TermListItem | undefined {
  return getAllTerms().find((t) => t.slug === slug);
}

export function getCategoryMetaMap(): Map<string, CategoryMetaFile | null> {
  const map = new Map<string, CategoryMetaFile | null>();
  if (!fs.existsSync(WIKI_ROOT)) return map;
  for (const name of fs.readdirSync(WIKI_ROOT, { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => d.name)) {
    map.set(name, readCategoryMeta(path.join(WIKI_ROOT, name)));
  }
  return map;
}

const prettyCodeOptions = {
  theme: "github-dark",
  keepBackground: true,
} as const;

export async function compileTermBody(mdxBody: string): Promise<ReactElement> {
  const components = getWikiMdxComponents();
  const { content } = await compileMDX({
    source: mdxBody,
    components,
    options: {
      parseFrontmatter: false,
      mdxOptions: {
        remarkPlugins: [remarkGfm],
        rehypePlugins: [
          rehypeSlug,
          [rehypePrettyCode, prettyCodeOptions],
        ],
      },
    },
  });
  return content;
}

export async function loadTermPage(categoryId: string, slug: string) {
  if (!isCategoryId(categoryId)) return null;
  const term = getTermByCategoryAndSlug(categoryId, slug);
  if (!term) return null;

  const raw = fs.readFileSync(term.filePath, "utf8");
  const { content: body } = matter(raw);
  const mdxContent = await compileTermBody(body);
  return { term, mdxContent };
}
