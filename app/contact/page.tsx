
import { LocalizedContent } from '@/components/LanguageProvider';
import type { Metadata } from 'next';
import { SITE_METADATA } from '@/lib/constants';
import styles from './page.module.css';
export const metadata: Metadata = { title: 'Contact', description: 'Get in touch with Jason Tyler Rodriguez.' };
export default function ContactPage() {
  const [emailName, emailDomain] = SITE_METADATA.email.split('@');
  return <LocalizedContent>{<section className={`container-max ${styles.contact}`}>
    <header className={styles.heading}><p className="eyebrow">Contact</p><h1>Email me.</h1><p>I’m looking for remote work in automation, accessibility, or AI-assisted development. Email is the easiest way to reach me.</p></header>
    <div className={styles.links}>
      <a className="focus-ring" href={`mailto:${SITE_METADATA.email}`}><span>Email</span><strong>{emailName}<wbr />@{emailDomain}</strong><span aria-hidden="true">↗</span></a>
      <a className="focus-ring" href={SITE_METADATA.linkedin} target="_blank" rel="noopener noreferrer"><span>LinkedIn</span><strong>Connect with Jason</strong><span aria-hidden="true">↗</span><span className="sr-only"> (new tab)</span></a>
      <a className="focus-ring" href={SITE_METADATA.github} target="_blank" rel="noopener noreferrer"><span>GitHub</span><strong>JsonTyler</strong><span aria-hidden="true">↗</span><span className="sr-only"> (new tab)</span></a>
    </div>
  </section>}</LocalizedContent>;
}
