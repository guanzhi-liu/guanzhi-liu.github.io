'use client';

import Image from 'next/image';
import ReactMarkdown from 'react-markdown';
import { ArrowDown, ArrowUpRight, Github, Mail } from 'lucide-react';
import { useLocaleStore } from '@/lib/stores/localeStore';
import type { HomeData } from '@/lib/homepage';

export default function Home(props: { en: HomeData; zh: HomeData }) {
  const zh = useLocaleStore(s => s.locale === 'zh');
  const { author, social, bio, projects, news } = zh ? props.zh : props.en;
  const subtitle = [author.title, author.institution].filter(Boolean).join(' · ');

  return (
    <>
      <section className="hero" id="about">
        <div className="intro">
          <h1>{author.name}<span>.</span></h1>
          {subtitle && <p className="affiliation">{subtitle}</p>}
          <div className="bio"><ReactMarkdown>{bio}</ReactMarkdown></div>
          <div className="contacts">
            {social.github && <a className="github" href={social.github} target="_blank" rel="noreferrer">
              <Github size={18} />GitHub<ArrowUpRight size={15} />
            </a>}
            {social.email && <a href={'mailto:' + social.email}><Mail size={17} />{zh ? '邮件' : 'Email'}</a>}
            {social.google_scholar && <a href={social.google_scholar}>Google Scholar<ArrowUpRight size={16}/></a>}
            {social.orcid && <a href={social.orcid}>ORCID<ArrowUpRight size={16}/></a>}
            <a href="#projects">{zh ? '浏览项目' : 'View projects'}<ArrowDown size={16}/></a>
          </div>
        </div>
        <div className={author.avatar ? 'portrait' : 'landscape'}>
          <Image src={author.avatar || '/mountains.svg'} width={640} height={362} priority alt="" />
        </div>
      </section>
      <section id="projects" className="block-section">
        <div className="section-title">
          <h2>{projects.title}</h2>
          {social.github && <a href={social.github + '?tab=repositories'} target="_blank" rel="noreferrer">
            {zh ? '全部项目' : 'All projects'} <ArrowUpRight size={16} />
          </a>}
        </div>
        <div className="projects">
          {projects.items.map(item => (
            <a key={item.title} className="project" href={item.link} target="_blank" rel="noreferrer">
              {item.image && <Image src={item.image} width={154} height={154} alt="" />}
              <div className="details">
                <h3>{item.title}</h3>
                <p>{item.content}</p>
                <div className="tags">{item.tags?.map(tag => <span key={tag}>{tag}</span>)}</div>
              </div>
              <ArrowUpRight className="outbound" size={19} />
            </a>
          ))}
        </div>
      </section>
      {news.length > 0 && <section id="news" className="block-section">
        <h2>{zh ? '近期动态' : 'Recent news'}</h2>
        <ol>{news.map(({ date, content }) => (
          <li key={date + content}>
            <time dateTime={date}>{new Intl.DateTimeFormat(zh ? 'zh-CN' : 'en-US', {
              month: 'short', year: 'numeric', timeZone: 'UTC',
            }).format(new Date(date))}</time>
            <div><ReactMarkdown>{content}</ReactMarkdown></div>
          </li>
        ))}</ol>
      </section>}
    </>
  );
}
