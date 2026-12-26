'use client';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
// Keep saved links to the previous desktop-style portfolio useful.
export function LegacyPortfolioLinks() {
  const router = useRouter();
  useEffect(() => {
    const redirect = () => {
      const slug = globalThis.location.hash.slice(1).split('/')[0];
      const routes: Record<string, string> = { 'design-library': '/work/enterprise', experience: '/experience', about: '/about', resume: '/resume', contact: '/contact', cirrus: '/projects/cirrus', threadkeep: '/projects/threadkeep', timely: '/projects/timely', 'datadustr-tools': '/projects/datadustr-tools' };
      if (routes[slug]) router.replace(routes[slug]);
    };
    redirect();
    globalThis.addEventListener('hashchange', redirect);
    return () => globalThis.removeEventListener('hashchange', redirect);
  }, [router]);
  return null;
}
