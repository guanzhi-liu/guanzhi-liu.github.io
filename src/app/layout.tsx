import type { Metadata } from 'next';
import '@fontsource-variable/inter/index.css';
import '@fontsource-variable/newsreader/index.css';
import './globals.css';
import { getConfig } from '@/lib/config';
import { getRuntimeI18nConfig } from '@/lib/i18n/config';
import { readPapers } from '@/lib/homepage';
import { ThemeProvider } from '@/components/ui/ThemeProvider';
import { LocaleProvider } from '@/components/ui/LocaleProvider';
import { Header, Footer } from '@/components/Chrome';

const { author, site, i18n } = getConfig();
const config = getRuntimeI18nConfig(i18n);

export const metadata: Metadata = {
  metadataBase: new URL('https://guanzhi-liu.github.io'),
  title: { default: site.title, template: '%s | ' + site.title },
  authors: [{ name: author.name }],
  description: site.description,
  icons: { icon: site.favicon },
  openGraph: { type: 'website', title: site.title, description: site.description },
};

// Set the initial palette before first paint, including for static exports.
const palette = `try {
  const theme = JSON.parse(localStorage.getItem('theme-storage'))?.state?.theme;
  const dark = theme === 'dark' || (theme !== 'light' && matchMedia('(prefers-color-scheme: dark)').matches);
  document.documentElement.classList.add(dark ? 'dark' : 'light');
} catch {}`;

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang={config.defaultLocale} suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: palette }} /></head>
      <body>
        <ThemeProvider>
          <LocaleProvider config={config}>
            <Header name={author.name} papers={readPapers().length > 0} />
            <main className="wrap">{children}</main>
            <Footer name={author.name} year={new Date().getUTCFullYear()} />
          </LocaleProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
