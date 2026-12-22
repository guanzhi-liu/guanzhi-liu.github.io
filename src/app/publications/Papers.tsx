'use client';

import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import PublicationsList from '@/components/publications/PublicationsList';
import type { Publication } from '@/types/publication';
import { useLocaleStore } from '@/lib/stores/localeStore';

export default function Papers({ entries }: { entries: Publication[] }) {
  const zh = useLocaleStore(s => s.locale === 'zh');
  return (
    <section className="papers">
      <Link className="back" href="/#publications"><ArrowLeft size={16}/>{zh ? '返回主页' : 'Back to homepage'}</Link>
      <h1>{zh ? '已发表论文' : 'Publications'}</h1>
      <PublicationsList publications={entries} />
    </section>
  );
}
