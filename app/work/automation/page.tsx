import type { Metadata } from 'next';
import styles from './page.module.css';
import Link from 'next/link';
import { LocalizedContent } from '@/components/LanguageProvider';
export const metadata: Metadata = { title: 'Accessibility & review automation', description: 'Playwright and axe-core accessibility testing, reusable testing skills, and Azure DevOps AI review automation at Springbrook Software.' };
export default function AutomationWork() {
  return <LocalizedContent><div className={`container-max case-story ${styles.story}`}>
    <nav className="story-navigation" aria-label="Return to portfolio"><Link className="story-link focus-ring" href="/">← Back to portfolio</Link></nav>
    <section className="story-summary"><p className="eyebrow">Springbrook Software · 2022–present</p><h1>Quality built into the workflow.</h1><p className="lead">Accessibility testing and review automation alongside my work on a shared Blazor Design Library.</p></section>
    <section id="accessibility"><h2>Accessibility automation</h2><p>I set up a Playwright and axe-core accessibility test suite for WCAG work. It runs in CI and can also run locally when needed.</p><h3>Reusable testing and refactoring skills</h3><ul><li>Contrast checker for accessibility review.</li><li>Keyboard navigation skill for interaction checks.</li><li>Reflow refactoring skill that accounts for exceptions.</li></ul><p>These skills support the testing and development workflow alongside the automated suite.</p></section>
    <section><h2>Shared component testing</h2><p>Before the accessibility suite, I built TestCafe end-to-end tests for the shared component library. I also use bUnit to test Blazor components.</p><Link className="story-link focus-ring" href="/work/enterprise">Explore component work →</Link></section>
    <section id="ai-review"><h2>AI-assisted code review</h2><p>I built Azure DevOps AI review automation that produces line-level findings and updates them as the code changes.</p><p>The work connects AI-assisted review with the team's existing development workflow.</p></section>
    <nav className="story-navigation" aria-label="Related work"><Link className="story-link focus-ring" href="/resume">View résumé →</Link><Link className="story-link focus-ring" href="/projects/threadkeep">Explore Threadkeep →</Link></nav>
  </div></LocalizedContent>;
}
