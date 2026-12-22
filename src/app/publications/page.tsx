import { readPapers } from '@/lib/homepage';
import Papers from './Papers';

export const metadata = { title: 'Publications' };

export default function Publications() {
  return <Papers entries={readPapers()} />;
}
