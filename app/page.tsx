import type { Metadata } from 'next';
import Link from 'next/link';
import { LocalizedContent } from '@/components/LanguageProvider';
import { LegacyPortfolioLinks } from '@/components/LegacyPortfolioLinks';
import styles from './home.module.css';
export const metadata: Metadata = {
  title: 'Quality engineering, accessibility & automation',
  description: 'Jason Tyler Rodriguez — software engineer building accessibility automation, shared component tests, and AI-assisted review workflows.',
  alternates: { canonical: '/' },
};
const work = [
  { number: '01', label: 'Accessibility automation', title: 'Make accessibility part of delivery.', description: 'Playwright + axe-core testing that runs in CI and locally, supported by reusable skills for contrast, keyboard navigation, and reflow exceptions.', tools: 'Playwright / axe-core / WCAG', href: '/work/automation#accessibility', link: 'Explore accessibility work' },
  { number: '02', label: 'Shared component quality', title: 'Build consistency. Test it centrally.', description: 'Ownership of an enterprise Blazor Design Library, with TestCafe E2E coverage, bUnit tests, and documented interface standards.', tools: 'Blazor / TestCafe / bUnit', href: '/work/enterprise', link: 'Explore component work' },
  { number: '03', label: 'AI-assisted engineering', title: 'Bring review into the workflow.', description: 'Azure DevOps AI review automation with line-level findings that update as the code changes.', tools: 'Azure DevOps / AI code review', href: '/work/automation#ai-review', link: 'Explore review automation' },
];
export default function Home() {
  return <LocalizedContent><LegacyPortfolioLinks /><div className={styles.home}>
    <section className={styles.hero} aria-labelledby="intro-title">
      <div><p className={styles.eyebrow}>Software engineer · Remote — United States</p>
      <h1 id="intro-title">Better software.<br /><span>Built with quality in mind.</span></h1>
      <p className={styles.intro}>I’m Jason. I build accessibility automation, test shared components, and create tools that help engineers deliver with confidence.</p>
      <div className={styles.actions}><Link className={styles.primary} href="/resume">View résumé <span aria-hidden="true">↗</span></Link><a href="mailto:jasontylerrodriguez@gmail.com">Get in touch <span aria-hidden="true">↗</span></a></div>
      </div>
      <aside className={styles.profile} aria-label="Experience at a glance"><p className={styles.eyebrow}>Engineering experience</p><strong>8 years</strong><p>Enterprise & aerospace software</p><dl><div><dt>Now</dt><dd>Springbrook Software</dd></div><div><dt>Previously</dt><dd>Moses Lake Industries<br />Lockheed Martin</dd></div></dl></aside>
    </section>
    <section className={styles.work} aria-labelledby="work-title"><div className={styles.sectionHeading}><div><p className={styles.eyebrow}>Selected contributions</p><h2 id="work-title">Where I make an impact</h2></div><Link href="/projects">All projects <span aria-hidden="true">↗</span></Link></div>
      <div className={styles.cards}>{work.map(item => <article key={item.number} className={styles.card}><div className={styles.cardTop}><span aria-hidden="true">{item.number}</span><p>{item.label}</p></div><h3>{item.title}</h3><p className={styles.description}>{item.description}</p><p className={styles.tools}>{item.tools}</p><Link href={item.href}>{item.link} <span aria-hidden="true">→</span></Link></article>)}</div>
    </section>
    <section className={styles.more} aria-labelledby="more-title"><div><p className={styles.eyebrow}>Beyond the day job</p><h2 id="more-title">Curiosity, put into practice.</h2><p>Independent tools and published undergraduate research.</p></div><div className={styles.moreLinks}><Link href="/projects/threadkeep"><strong>Threadkeep <span aria-hidden="true">↗</span></strong><span>A local context-memory app for AI-assisted projects</span></Link><Link href="/projects/timely"><strong>Timely <span aria-hidden="true">↗</span></strong><span>Digital-forensics research · IEEE SoutheastCon 2019</span></Link></div></section>
  </div></LocalizedContent>;
}
