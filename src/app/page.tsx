import { readAwards, readHome, readPapers } from '@/lib/homepage';
import Home from '@/components/Home';

export default function Page() {
  const selected = readPapers().filter(entry => entry.selected);
  const awards = readAwards().filter(item => item.featured);
  return <Home en={readHome('en')} zh={readHome('zh')} selected={selected} awards={awards} />;
}
