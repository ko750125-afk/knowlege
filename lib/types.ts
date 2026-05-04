/** Frontmatter for each wiki term (.mdx) */
export interface TermFrontmatter {
  title: string;
  slug: string;
  category: string;
  /** Lucide icon component name, e.g. "Github" */
  icon?: string;
  order: number;
  summary: string;
  mnemonic: string;
  relatedSlugs?: string[];
}

/** Parsed term for listings & routing */
export interface TermListItem extends TermFrontmatter {
  /** Absolute path to the .mdx file */
  filePath: string;
}

/** Optional per-folder metadata (human-readable) */
export interface CategoryMetaFile {
  title: string;
  description?: string;
}
