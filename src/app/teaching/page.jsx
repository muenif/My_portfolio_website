import { BookOpen, GraduationCap } from 'lucide-react';
import SectionIndex from '@/components/SectionIndex';
import { pageMetadata } from '@/lib/site';
import { teachingPhilosophy } from '@/data/teachingData';

export const metadata = pageMetadata('/teaching');

const teachingLinks = [
  {
    title: 'Teaching Portfolio',
    description: 'Teaching philosophy, approach, and the courses I teach',
    href: '/teaching/portfolio',
    icon: BookOpen,
  },
  {
    title: 'Postgraduate Supervision',
    description: 'Masters and PhD supervision, from proposal development to publication',
    href: '/teaching/supervision',
    icon: GraduationCap,
  },
];

export default function TeachingPage() {
  return (
    <SectionIndex
      title="Teaching"
      path="/teaching"
      intro={teachingPhilosophy.belief}
      links={teachingLinks}
      columns={2}
    />
  );
}
