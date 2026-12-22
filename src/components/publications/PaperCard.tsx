'use client';

import { useState } from 'react';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import { useLocaleStore } from '@/lib/stores/localeStore';
import type { Publication } from '@/types/publication';
import FormattedBibTeXText from './FormattedBibTeXText';

function venue(entry: Publication) {
  const volume = entry.volume && entry.volume + (entry.issue ? '(' + entry.issue + ')' : '');
  const pages = entry.pages?.replaceAll('--', '–');
  const venueName = entry.journal || entry.conference;
  const year = venueName?.startsWith(entry.year + ' ') ? '' : String(entry.year);
  return [venueName, volume, pages, year].filter(Boolean).join(', ');
}

export function PaperCard({ entry }: { entry: Publication }) {
  const zh = useLocaleStore(s => s.locale === 'zh');
  const [panel, setPanel] = useState<'bib' | 'abstract' | null>(null);
  const [copy, setCopy] = useState<'ready' | 'copied' | 'manual'>('ready');
  const url = entry.doi ? 'https://doi.org/' + entry.doi : entry.url;
  const title = <FormattedBibTeXText nodes={entry.titleNodes} fallback={entry.title} />;
  async function copyCitation() {
    try {
      await navigator.clipboard.writeText(entry.bibtex || '');
      setCopy('copied');
    } catch {
      setCopy('manual');
    }
  }
  return (
    <article className="paper">
      <h3>{url ? <a href={url} target="_blank" rel="noreferrer">{title}</a> : title}</h3>
      <p className="authors">{entry.authors.map((author, i) => (
        <span key={i}>{i > 0 && ', '}{author.isHighlighted ? <strong>{author.name}</strong> : author.name}</span>
      ))}</p>
      <p className="venue">{venue(entry)}</p>
      {entry.description && <p>{entry.description}</p>}
      <div className="paper-actions">
        {url && <a href={url} target="_blank" rel="noreferrer">{entry.doi ? 'DOI' : zh ? '论文' : 'Paper'} <ArrowUpRight size={13}/></a>}
        {entry.code && <a href={entry.code}>{zh ? '代码' : 'Code'}</a>}
        {entry.abstract && <button aria-expanded={panel === 'abstract'}
          onClick={() => setPanel(panel === 'abstract' ? null : 'abstract')}>{zh ? '摘要' : 'Abstract'}</button>}
        {entry.bibtex && <button aria-expanded={panel === 'bib'}
          onClick={() => { setPanel(panel === 'bib' ? null : 'bib'); setCopy('ready'); }}>BibTeX</button>}
      </div>
      {panel === 'abstract' && <p>{entry.abstract}</p>}
      {panel === 'bib' && (
        <div className="citation">
          <pre>{entry.bibtex}</pre>
          <button aria-live="polite" onClick={copyCitation}>
            {copy === 'copied' ? <Check size={15} /> : <Copy size={15} />}
            {copy === 'manual' ? (zh ? '请选中上方文字复制' : 'Select the text above to copy') :
              copy === 'copied' ? (zh ? '已复制' : 'Copied') : (zh ? '复制引用' : 'Copy citation')}
          </button>
        </div>
      )}
    </article>
  );
}
