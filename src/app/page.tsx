import { readHome, readPapers } from '@/lib/homepage';
import Home from '@/components/Home';

export default function Page() {
  const selected = readPapers().filter(entry => entry.selected);
  return <Home en={readHome('en')} zh={readHome('zh')} selected={selected} />;
}
