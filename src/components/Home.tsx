'use client';

import Image from 'next/image';
import Link from 'next/link';
import ReactMarkdown from 'react-markdown';
import { ArrowRight, ArrowUpRight, BookOpen, ChevronDown, Github } from 'lucide-react';
import { useLocaleStore } from '@/lib/stores/localeStore';
import type { HomeData, Honor } from '@/lib/homepage';
import type { Publication } from '@/types/publication';
import { PaperCard } from './publications/PaperCard';
import AwardList from './AwardList';
import EmailLinks from './EmailLinks';

function Profile({ data, zh }: { data: HomeData; zh: boolean }) {
  const { author, social } = data;
  return (
    <aside className="profile">
      <Image className="portrait" src={author.avatar} width={900} height={1260}
        alt={zh ? author.name_zh : author.name} priority />
      <h1>{zh ? author.name_zh : author.name}{!zh && <span lang="zh">{author.name_zh}</span>}</h1>
      <p className="profile-role">{author.title}</p>
      <p>{author.department}</p>
      <p>{author.institution}</p>
      <EmailLinks social={social} />
      <div className="contact">
        {social.github && <a href={social.github} aria-label="GitHub" title="GitHub"><Github size={19}/></a>}
        {social.orcid && <a href={social.orcid} aria-label="ORCID" title="ORCID"><span className="orcid">iD</span></a>}
        {social.google_scholar && <a href={social.google_scholar} aria-label="Google Scholar"><BookOpen size={19}/></a>}
      </div>
      <section className="interests">
        <h2>{zh ? '研究方向' : 'Research Interests'}</h2>
        <ul>{author.interests.map(item => <li key={item}>{item}</li>)}</ul>
      </section>
    </aside>
  );
}

function Robotics({ project, zh }: { project: HomeData['robotics']; zh: boolean }) {
  return (
    <section id="research">
      <h2>{zh ? '机器人与协同控制' : 'Featured Research & Robotics'}</h2>
      <article className="experiment">
        <figure>
          <Image src={project.image} width={1774} height={887} alt={project.alt} priority />
          <figcaption>{project.caption}</figcaption>
        </figure>
        <div className="experiment-text">
          <h3>{project.title}</h3>
          <p className="stage">{project.stage}</p>
          <p>{project.summary}</p>
          <ul className="tags">{project.tags.map(tag => <li key={tag}>{tag}</li>)}</ul>
          <details className="plan">
            <summary>{zh ? '实验方案' : 'Experiment plan'} <ChevronDown size={15} /></summary>
            <p>{project.details}</p>
          </details>
        </div>
      </article>
    </section>
  );
}

export default function Home(props: { en: HomeData; zh: HomeData; selected: Publication[]; awards: Honor[] }) {
  const zh = useLocaleStore(s => s.locale === 'zh');
  const data = zh ? props.zh : props.en;
  const { bio, robotics, review, ongoing, patent } = data;
  return (
    <div className="columns" id="about">
      <Profile data={data} zh={zh} />
      <div className="content">
        <section className="bio">
          <h2>{zh ? '个人简介' : 'About'}</h2>
          <ReactMarkdown>{bio}</ReactMarkdown>
        </section>
        <Robotics project={robotics} zh={zh} />
        <section id="publications">
          <div className="title-line">
            <h2>{zh ? '已发表论文' : 'Selected Publications'}</h2>
            <Link href="/publications/">{zh ? '全部论文' : 'View all'} <ArrowRight size={15} /></Link>
          </div>
          <div className="paper-list">
            {props.selected.map(entry => <PaperCard key={entry.id} entry={entry} />)}
          </div>
        </section>
        <section id="manuscripts">
          <h2>{zh ? '在投论文' : 'Manuscript Under Review'}</h2>
          <article className="paper">
            <h3>{review.title}</h3>
            <p>{review.authors}</p>
            <p className="venue">{review.venue} · <strong>{review.status}</strong></p>
          </article>
        </section>
        <section id="ongoing">
          <h2>{zh ? '在研工作' : 'Research in Progress'}</h2>
          <ul className="ongoing">
            {ongoing.map(work => (
              <li key={work.title}>
                <h3>{work.title}</h3>
                <p>{work.note}{work.reference && <> · <a href={work.reference}>
                  {zh ? '原论文' : 'Original paper'} <ArrowUpRight size={14}/></a></>}</p>
              </li>
            ))}
          </ul>
        </section>
        <section id="patent">
          <h2>{zh ? '发明专利申请' : 'Patent Application'}</h2>
          <article className="paper">
            <h3>{patent.title}</h3>
            {patent.original && <p lang="zh">{patent.original}</p>}
            <p>{zh ? '申请人' : 'Applicant'} · {patent.applicant}</p>
            <p>{zh ? '中国发明专利申请号' : 'Chinese invention patent application'} {patent.number}</p>
            <p>{patent.date} · <strong>{patent.status}</strong></p>
          </article>
        </section>
        <section id="awards">
          <div className="title-line">
            <h2>{zh ? '荣誉与奖励' : 'Honors & Awards'}</h2>
            <Link href="/awards/">{zh ? '全部荣誉' : 'View all'} <ArrowRight size={15} /></Link>
          </div>
          <AwardList awards={props.awards} zh={zh} />
        </section>
      </div>
    </div>
  );
}
