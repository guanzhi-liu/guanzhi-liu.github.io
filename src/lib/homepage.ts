import { cache } from 'react';
import { getConfig } from './config';
import { getBibtexContent, getMarkdownContent, getTomlContent } from './content';
import { parseBibTeX } from './bibtexParser';

export const readPapers = cache(() => parseBibTeX(getBibtexContent('publications.bib')));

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
  award: { title: string; issuer: string; year: string };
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
