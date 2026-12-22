import { getConfig } from '@/lib/config';
import { getMarkdownContent } from '@/lib/content';
import CV from './CV';

export const metadata = { title: 'CV' };

export default function Page() {
  const { author, social } = getConfig();
  return (
    <CV name={author.name} nameZh={author.name_zh} social={structuredClone(social)}
      en={getMarkdownContent('cv.md', 'en')} zh={getMarkdownContent('cv.md', 'zh')} />
  );
}
