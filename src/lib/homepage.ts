import { cache } from 'react';
import { getConfig } from './config';
import { getBibtexContent, getMarkdownContent, getTomlContent } from './content';
import { parseBibTeX } from './bibtexParser';
import type { CardPageConfig } from '@/types/page';

export const readPapers = cache(() => parseBibTeX(getBibtexContent('publications.bib')));

interface News {
  news: { date: string; content: string }[];
}

export function readHome(locale: string) {
  const { author, social } = getConfig(locale);
  const projects = getTomlContent<CardPageConfig>('projects.toml', locale);
  const news = getTomlContent<News>('news.toml', locale);
  if (!projects || !news) throw new Error('Check projects.toml and news.toml for ' + locale);
  // smol-toml uses null prototypes. React needs plain objects at the client boundary.
  return structuredClone({
    author,
    social,
    projects,
    news: news.news || [],
    bio: getMarkdownContent('bio.md', locale),
  });
}

export type HomeData = ReturnType<typeof readHome>;
