'use client';

import { useState } from 'react';
import { Search } from 'lucide-react';
import type { Publication } from '@/types/publication';
import { useLocaleStore } from '@/lib/stores/localeStore';
import { useMessages } from '@/lib/i18n/useMessages';
import { PaperCard } from './PaperCard';

export default function PublicationsList({ publications }: { publications: Publication[] }) {
  const zh = useLocaleStore(s => s.locale === 'zh');
  const { publications: labels } = useMessages();
  const [query, setQuery] = useState('');
  const [year, setYear] = useState('');
  const [type, setType] = useState('');
  const years = [...new Set(publications.map(p => p.year))];
  const types = [...new Set(publications.map(p => p.type))];
  const filtered = publications.filter(p => {
    if (year && String(p.year) !== year) return false;
    if (type && p.type !== type) return false;
    const haystack = [p.title, p.conference, p.journal, p.doi, ...p.authors.map(a => a.name)].join(' ').toLowerCase();
    return haystack.includes(query.trim().toLowerCase());
  });

  return (
    <>
      <div className="filters">
        <label><Search size={17}/><input type="search" placeholder={labels.searchPlaceholder}
          aria-label={labels.searchPlaceholder} value={query} onChange={e => setQuery(e.target.value)} /></label>
        <select value={year} onChange={e => setYear(e.target.value)} aria-label={labels.year}>
          <option value="">{zh ? '全部年份' : 'All years'}</option>
          {years.map(y => <option key={y}>{y}</option>)}
        </select>
        <select value={type} onChange={e => setType(e.target.value)} aria-label={labels.type}>
          <option value="">{zh ? '全部类型' : 'All types'}</option>
          {types.map(t => <option key={t} value={t}>
            {t === 'journal' ? (zh ? '期刊' : 'Journal') : t === 'conference' ? (zh ? '会议' : 'Conference') : t}
          </option>)}
        </select>
      </div>
      <div className="paper-list">
        {filtered.map(p => <PaperCard key={p.id} entry={p} />)}
        {!filtered.length && <div role="status">
          <p>{labels.noResults}</p>
          <button className="reset" onClick={() => { setQuery(''); setYear(''); setType(''); }}>
            {zh ? '重置筛选' : 'Clear filters'}
          </button>
        </div>}
      </div>
    </>
  );
}
