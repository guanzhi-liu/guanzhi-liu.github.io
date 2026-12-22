import { cache } from 'react';
import { getConfig } from './config';
import { getBibtexContent, getMarkdownContent, getTomlContent } from './content';
import { parseBibTeX } from './bibtexParser';

export const readPapers = cache(() => parseBibTeX(getBibtexContent('publications.bib')));

export interface Honor {
  title: string;
  title_zh: string;
  source: string;
  source_zh: string;
  year?: string;
  featured?: boolean;
}

export const readAwards = cache(() => {
  const data = getTomlContent<{ awards: Honor[] }>('awards.toml');
  if (!data?.awards.length) throw new Error('Check awards.toml');
  return structuredClone(data.awards);
});

interface Research {
  robotics: {
    title: string; stage: string; image: string; caption: string; alt: string;
    summary: string; details: string; tags: string[];
  };
  review: { title: string; authors: string; venue: string; status: string };
  ongoing: { title: string; note: string; reference?: string }[];
  patent: {
    title: string; original?: string; applicant: string; number: string;
    date: string; status: string;
  };
}

export function readHome(locale: string) {
  const { author, social } = getConfig(locale);
  const research = getTomlContent<Research>('research.toml', locale);
  if (!research) throw new Error('Check research.toml for ' + locale);
  // smol-toml uses null prototypes. React needs plain objects at the client boundary.
  return structuredClone({
    author, social, ...research,
    bio: getMarkdownContent('bio.md', locale),
  });
}

export type HomeData = ReturnType<typeof readHome>;
