import { FlaskConical, BookOpen, DollarSign } from 'lucide-react';
import SectionIndex from '@/components/SectionIndex';
import { pageMetadata } from '@/lib/site';

export const metadata = pageMetadata('/research');

const researchLinks = [
  { title: 'Research Profile', description: 'Focus areas, methods, and current projects', href: '/research/profile', icon: FlaskConical },
  { title: 'Publications', description: 'Journal articles, books, chapters, and reports', href: '/research/publications', icon: BookOpen },
  { title: 'Grants & Projects', description: 'Funded research and areas supported', href: '/research/grants', icon: DollarSign },
];

export default function ResearchPage() {
  return <SectionIndex title="Research" path="/research" links={researchLinks} />;
}
