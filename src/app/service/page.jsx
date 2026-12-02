import { Shield, BookOpen, Star, Mic2, Award } from 'lucide-react';
import SectionIndex from '@/components/SectionIndex';
import { pageMetadata } from '@/lib/site';

export const metadata = pageMetadata('/service');

const serviceLinks = [
  {
    title: 'Leadership & Administration',
    description: 'Departmental leadership, committees, policy, and digital transformation',
    href: '/service/leadership',
    icon: Shield,
  },
  {
    title: 'Curriculum Development',
    description: 'Designing and reviewing undergraduate and postgraduate programmes',
    href: '/service/curriculum',
    icon: BookOpen,
  },
  {
    title: 'Professional Service',
    description: 'Manuscript review, thesis examination, and academic mentorship',
    href: '/service/professional',
    icon: Star,
  },
  {
    title: 'Conferences & Talks',
    description: 'Invited talks, panels, workshops, and regional research meetings',
    href: '/service/conferences',
    icon: Mic2,
  },
  {
    title: 'Training & Certifications',
    description: 'Continuous learning in AI, cybersecurity, and emerging technologies',
    href: '/service/training',
    icon: Award,
  },
];

export default function ServicePage() {
  return (
    <SectionIndex
      title="Service"
      path="/service"
      intro="Beyond teaching and research, I contribute to academic leadership, curriculum development, professional service, and knowledge sharing within academia and industry."
      links={serviceLinks}
    />
  );
}
