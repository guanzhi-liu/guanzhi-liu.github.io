import { readHome } from '@/lib/homepage';
import Home from '@/components/Home';

export default function Page() {
  return <Home en={readHome('en')} zh={readHome('zh')} />;
}
