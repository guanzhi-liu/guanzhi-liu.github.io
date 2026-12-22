'use client';

import Link from 'next/link';
import PublicationsList from '@/components/publications/PublicationsList';
import type { Publication } from '@/types/publication';
import { useLocaleStore } from '@/lib/stores/localeStore';

export default function Papers({ entries }: { entries: Publication[] }) {
  const zh = useLocaleStore(s => s.locale === 'zh');
  const title = zh ? '学术论文' : 'Publications';
  return (
    <section className="papers">
      {entries.length ? (
        <PublicationsList config={{ type: 'publication', title, source: 'publications.bib' }} publications={entries} />
      ) : (
        <>
          <h1>{title}</h1>
          <p>{zh ? '暂无公开的论文条目。' : 'No publications listed yet.'}</p>
          <Link href="/">{zh ? '返回主页' : 'Back to homepage'} →</Link>
        </>
      )}
    </section>
  );
}
