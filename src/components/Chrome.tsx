'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { ArrowUp, Languages, Menu, Moon, Sun, X } from 'lucide-react';
import { useLocaleStore } from '@/lib/stores/localeStore';
import { resolveTheme, useThemeStore } from '@/lib/stores/themeStore';

const items = [
  ['about', 'About', '关于我'],
  ['research', 'Research', '研究项目'],
  ['publications', 'Publications', '论文'],
  ['cv', 'CV', '简历'],
  ['patent', 'Patent', '专利'],
  ['awards', 'Awards', '荣誉'],
];
const pages = new Set(['publications', 'cv', 'awards']);

export function Header({ name }: { name: string }) {
  const { locale, setLocale } = useLocaleStore();
  const { theme, setTheme } = useThemeStore();
  const [open, setOpen] = useState(false);
  const page = usePathname().split('/')[1];
  const home = !page;
  const [section, setSection] = useState('about');
  const zh = locale === 'zh';
  const close = () => setOpen(false);

  useEffect(() => {
    if (!home) return;
    const sections = items.map(([id]) => document.getElementById(id));
    function update() {
      const bottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      const current = sections.filter(el => el && el.getBoundingClientRect().top <= 126).pop();
      const target = window.location.hash.slice(1);
      setSection(bottom ? (target === 'patent' ? target : 'awards') : current?.id || 'about');
    }
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('hashchange', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('hashchange', update);
    };
  }, [home, locale]);

  return (
    <header onKeyDown={e => { if (e.key === 'Escape') close(); }}>
      <div className="bar">
        <Link className="brand" href="/#about" onClick={close}>{name}</Link>
        <nav id="menu" className={open ? 'expanded' : ''} aria-label={zh ? '主导航' : 'Main navigation'}>
          {items.map(([id, en, cn]) => (
            <a key={id} href={pages.has(id) ? '/' + id + '/' : '/#' + id}
              onClick={close} aria-current={home ? (section === id ? 'location' : undefined) : (page === id ? 'page' : undefined)}>
              {zh ? cn : en}
            </a>
          ))}
        </nav>
        <div className="tools">
          <button className="locale" lang={zh ? 'en' : 'zh'} aria-label={zh ? 'English' : '中文'}
            onClick={() => { setLocale(zh ? 'en' : 'zh'); close(); }}>
            <Languages size={17} />{zh ? 'EN' : '中文'}
          </button>
          <button className="theme" aria-label={zh ? '切换明暗模式' : 'Toggle color theme'}
            onClick={() => setTheme(resolveTheme(theme) === 'dark' ? 'light' : 'dark')}>
            <Sun className="day" size={18} /><Moon className="night" size={17} />
          </button>
          <button className="menu-toggle" aria-label={zh ? '导航菜单' : 'Navigation menu'}
            aria-controls="menu" aria-expanded={open} onClick={() => setOpen(!open)}>
            {open ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </div>
    </header>
  );
}

export function Footer({ name, year }: { name: string; year: number }) {
  const zh = useLocaleStore(s => s.locale === 'zh');
  return (
    <footer>
      <div className="wrap foot">
        <span>© {year} {name}</span>
        <a href="https://github.com/xyjoey/PRISM">{zh ? '基于 PRISM 构建' : 'Built with PRISM'}</a>
        <a href="#top" aria-label={zh ? '回到顶部' : 'Back to top'}><ArrowUp size={16} /></a>
      </div>
    </footer>
  );
}
