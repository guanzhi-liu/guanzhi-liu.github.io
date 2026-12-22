'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { ArrowUp, Languages, Menu, Moon, Sun, X } from 'lucide-react';
import { useLocaleStore } from '@/lib/stores/localeStore';
import { resolveTheme, useThemeStore } from '@/lib/stores/themeStore';

export function Header({ name, papers }: { name: string; papers: boolean }) {
  const { locale, setLocale } = useLocaleStore();
  const { theme, setTheme } = useThemeStore();
  const [open, setOpen] = useState(false);
  const home = usePathname() === '/';
  const [section, setSection] = useState('#about');
  useEffect(() => {
    function update() {
      const hash = window.location.hash;
      setSection(hash === '#projects' || hash === '#news' ? hash : '#about');
    }
    update();
    window.addEventListener('hashchange', update);
    return () => window.removeEventListener('hashchange', update);
  }, [home]);
  const zh = locale === 'zh';
  const close = () => setOpen(false);
  const links = [
    { href: '/#about', text: zh ? '关于我' : 'About' },
    { href: '/#projects', text: zh ? '项目' : 'Projects' },
    ...(papers ? [{ href: '/publications/', text: zh ? '论文' : 'Publications' }] : []),
    { href: '/#news', text: zh ? '动态' : 'News' },
  ];
  return (
    <header id="top" onKeyDown={e => { if (e.key === 'Escape') close(); }}>
      <div className="wrap bar">
        <Link href="/" className="brand" onClick={close}>
          <svg viewBox="0 0 49 36" width="43" height="32" aria-hidden="true">
            <circle cx="36" cy="6" r="4.7" fill="var(--sun)" />
            <path d="M2 31 18 5l9 15 5-8 15 19Z M20 31l7-11" stroke="currentColor" strokeWidth="2.8" strokeLinejoin="round" fill="none" />
          </svg>
          {name}
        </Link>
        <nav id="menu" className={open ? 'expanded' : ''} aria-label={zh ? '主导航' : 'Main'}>
          {links.map(({ href, text }) => (
            <a key={href} href={href} onClick={close}
              aria-current={(home ? href === '/' + section : href === '/publications/') ? 'location' : undefined}>
              {text}
            </a>
          ))}
        </nav>
        <div className="tools">
          <button className="locale" lang={zh ? 'en' : 'zh'} onClick={() => { setLocale(zh ? 'en' : 'zh'); close(); }}>
            <Languages size={18} />{zh ? 'EN' : '中文'}
          </button>
          <button className="icon" aria-label={zh ? '切换明暗模式' : 'Toggle color theme'}
            onClick={() => setTheme(resolveTheme(theme) === 'dark' ? 'light' : 'dark')}>
            <Sun className="day" size={20} /><Moon className="night" size={19} />
          </button>
          <button className="icon menu-toggle" aria-label={zh ? '导航菜单' : 'Navigation menu'}
            aria-controls="menu" aria-expanded={open} onClick={() => setOpen(!open)}>
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>
    </header>
  );
}

export function Footer({ name, year }: { name: string; year: number }) {
  const zh = useLocaleStore(s => s.locale === 'zh');
  return (
    <footer className="wrap">
      <span>© {year} {name}</span>
      <a href="https://github.com/xyjoey/PRISM">{zh ? '基于 PRISM 构建' : 'Built with PRISM'}</a>
      <a className="icon" href="#top" aria-label={zh ? '回到顶部' : 'Back to top'}><ArrowUp size={17} /></a>
    </footer>
  );
}
