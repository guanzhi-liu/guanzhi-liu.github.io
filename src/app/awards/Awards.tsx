'use client';

import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import AwardList from '@/components/AwardList';
import type { Honor } from '@/lib/homepage';
import { useLocaleStore } from '@/lib/stores/localeStore';

export default function Awards({ awards }: { awards: Honor[] }) {
  const zh = useLocaleStore(s => s.locale === 'zh');
  return (
    <section className="honors">
      <h1>{zh ? '荣誉与奖励' : 'Honors & Awards'}</h1>
      <AwardList awards={awards} zh={zh} />
      <Link className="back" href="/#awards">
        <ArrowLeft size={15} />{zh ? '返回首页' : 'Back to home'}
      </Link>
    </section>
  );
}
