
import { LocalizedContent } from '@/components/LanguageProvider';
import { Metadata } from 'next';
import { ResumeContent } from '@/components/ResumeContent';

export const metadata: Metadata = {
  title: 'Resume',
  description: 'Jason Tyler Rodriguez’s resume: quality engineering, test automation, accessibility, and shared component development.',
};

export default function ResumePage() {
  return <LocalizedContent>{<ResumeContent />}</LocalizedContent>;
}
