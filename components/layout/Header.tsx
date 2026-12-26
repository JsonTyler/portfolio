'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LanguageSwitcher, LocalizedContent } from '@/components/LanguageProvider';
import styles from './HiringChrome.module.css';
export function Header() {
  const pathname = usePathname();
  return <LocalizedContent><header className={styles.header}>
    <div className={styles.row}>
      <Link href="/" className={styles.name} aria-label="Jason Tyler Rodriguez - Home">Jason Tyler Rodriguez<span>Quality · Accessibility · Automation</span></Link>
      <nav aria-label="Main navigation" className={styles.nav}>
        {[['Work', '/projects'], ['Résumé', '/resume'], ['Contact', '/contact']].map(([label, href]) => <Link key={href} href={href} aria-current={pathname === href || (href === '/projects' && pathname.startsWith('/work/')) ? 'page' : undefined}>{label}</Link>)}
        <LanguageSwitcher compact />
      </nav>
    </div>
  </header></LocalizedContent>;
}
