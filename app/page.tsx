import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { LocalizedContent } from '@/components/LanguageProvider';
import { LegacyPortfolioLinks } from '@/components/LegacyPortfolioLinks';
import styles from './home.module.css';
export const metadata: Metadata = {
  title: 'Software engineering, testing & accessibility',
  description: 'Jason Tyler Rodriguez. Software engineer at Springbrook, working on accessibility testing, shared Blazor components, and developer tools.',
  alternates: { canonical: '/' },
};
export default function Home() {
  return <LocalizedContent><LegacyPortfolioLinks /><div className={styles.home}>
    <section className={styles.intro} aria-labelledby="intro-title">
      <p className={styles.byline}>Remote — United States</p>
      <h1 id="intro-title">Hi, I’m Jason.</h1>
      <p className={styles.lead}>I’m a software engineer at Springbrook. Lately, I’ve been building accessibility tests and working on our shared Blazor component library.</p>
      <div className={styles.introBottom}><p>Before Springbrook, I worked at Moses Lake Industries and Lockheed Martin.</p><div className={styles.contact}><Link href="/resume">My résumé</Link><a href="mailto:jasontylerrodriguez@gmail.com">Email me</a></div></div>
    </section>
    <section className={styles.work} aria-labelledby="work-title">
      <div className={styles.margin}><h2 id="work-title">At work</h2><p>Springbrook Software<br />2022–present</p></div>
      <div className={styles.notes}>
        <article className={styles.recent}><p className={styles.note}>What I’m working on lately</p><h3><Link href="/work/automation#accessibility">Accessibility testing</Link></h3><p>I set up our Playwright + axe-core suite to run in CI and locally. I also built reusable skills for contrast checks, keyboard navigation, and reflow exceptions.</p></article>
        <article><h3><Link href="/work/enterprise">The shared component library</Link></h3><p>I own the Blazor Design Library, document UI standards, and help other engineers use it. Testing has included TestCafe E2E tests and bUnit.</p></article>
        <article><h3><Link href="/work/automation#ai-review">Code review tooling</Link></h3><p>I built an AI review tool for Azure DevOps. It leaves line-level findings and updates them when the code changes.</p></article>
      </div>
    </section>
    <section className={styles.personal} aria-labelledby="personal-title">
      <div className={styles.margin}><h2 id="personal-title">On my own time</h2><Link href="/projects">All projects</Link></div>
      <div className={styles.project}><div><h3><Link href="/projects/threadkeep">Threadkeep</Link></h3><p>A local app I built to keep the stopping point, decisions, and next step together between AI coding sessions.</p><Link className={styles.projectLink} href="/projects/threadkeep">Take a look inside</Link></div>
        <figure><Link href="/projects/threadkeep" aria-label="See the Threadkeep project"><Image src="/projects/threadkeep/return-to-work.png" alt="Threadkeep showing a saved stopping point and next step for a fictional accessibility project." width={1280} height={820} sizes="(min-width: 900px) 340px, (min-width: 600px) 50vw, 100vw" unoptimized /></Link><figcaption>The app, with demo records.</figcaption></figure>
      </div>
    </section>
    <div className={styles.research}><p><Link href="/projects/timely">Timely</Link> — my undergraduate digital-forensics project. The research was published at IEEE SoutheastCon 2019.</p><Link href="/about">A little about me</Link></div>
  </div></LocalizedContent>;
}
