import { readAwards } from '@/lib/homepage';
import Awards from './Awards';

export const metadata = { title: 'Honors & Awards' };

export default function Page() {
  return <Awards awards={readAwards()} />;
}
