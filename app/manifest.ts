import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Jason Tyler Rodriguez Portfolio',
    short_name: 'JTR Portfolio',
    description: 'Quality engineering, accessibility, and automation portfolio for Jason Tyler Rodriguez.',
    start_url: '/',
    display: 'standalone',
    background_color: '#0d0f10',
    theme_color: '#0d1412',
    icons: [],
  };
}
