'use client';

import ReactMarkdown from 'react-markdown';
import Link from 'next/link';
import { ArrowRight, Printer } from 'lucide-react';
import EmailLinks from '@/components/EmailLinks';
import type { SiteConfig } from '@/lib/config';
import { useLocaleStore } from '@/lib/stores/localeStore';

interface CVProps {
  name: string;
  nameZh: string;
  social: SiteConfig['social'];
  en: string;
  zh: string;
}

export default function CV(props: CVProps) {
  const zh = useLocaleStore(s => s.locale === 'zh');
  return (
    <article className="cv">
      <div className="title-line">
        <h1>{zh ? '个人简历' : 'CV'}</h1>
        <button className="print" onClick={() => window.print()}>
          <Printer size={15} />{zh ? '打印或保存 PDF' : 'Print / Save PDF'}
        </button>
      </div>
      <h2 className="cv-name">{zh ? props.nameZh : props.name}</h2>
      <p>{zh ? '哈尔滨工业大学 · 控制科学与工程硕士研究生' : 'Master’s student in Control Science and Engineering, Harbin Institute of Technology'}</p>
      <EmailLinks social={props.social} />
      <div className="cv-body">
        <ReactMarkdown>{zh ? props.zh : props.en}</ReactMarkdown>
      </div>
      <div className="cv-links">
        <Link className="back" href="/publications/">{zh ? '已发表论文' : 'Publications'} <ArrowRight size={15} /></Link>
        <Link className="back" href="/awards/">{zh ? '荣誉与奖励' : 'Honors & Awards'} <ArrowRight size={15} /></Link>
      </div>
    </article>
  );
}
