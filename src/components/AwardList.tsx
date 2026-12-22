import { Award } from 'lucide-react';
import type { Honor } from '@/lib/homepage';

export default function AwardList({ awards, zh }: { awards: Honor[]; zh: boolean }) {
  return (
    <ul className="award-list">
      {awards.map(item => (
        <li className="award" key={item.title}>
          <Award size={26} strokeWidth={1.6} aria-hidden="true" />
          <div>
            <h3>{zh ? item.title_zh : item.title}</h3>
            <p>{zh ? item.source_zh : item.source}</p>
          </div>
          {item.year && <span>{item.year}{zh && item.year.includes('–') && ' 学年'}</span>}
        </li>
      ))}
    </ul>
  );
}
