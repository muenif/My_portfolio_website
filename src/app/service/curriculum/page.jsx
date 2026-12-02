import { curriculumIntro, curriculumPhilosophy, curriculumProjects } from '@/data/serviceData';
import { BookOpen } from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';
import RecordList, { RecordSectionHeading } from '@/components/RecordList';
import { pageMetadata } from '@/lib/site';

export const metadata = pageMetadata('/service/curriculum');

export default function CurriculumPage() {
  return (
    <div style={{ backgroundColor: '#E8F3EA' }} className="min-h-screen">

      <Breadcrumbs path="/service/curriculum" items={[{ label: 'Service', href: '/service' }, { label: 'Curriculum Development' }]} />

      <div className="max-w-6xl mx-auto px-6 pb-12">

        <h1 className="text-2xl font-bold uppercase tracking-wide mb-2"
          style={{ fontFamily: 'var(--font-lora)', color: '#12355B' }}>
          Curriculum Development
        </h1>

        <p className="text-sm leading-relaxed mb-2 max-w-3xl"
          style={{ fontFamily: 'var(--font-lora)', color: '#1b2a38' }}>
          {curriculumIntro.description}
        </p>
        <p className="text-sm leading-relaxed mb-8 max-w-3xl"
          style={{ fontFamily: 'var(--font-lora)', color: '#1b2a38' }}>
          {curriculumIntro.closing}
        </p>

        <h2 className="text-xl font-medium mb-5"
          style={{ fontFamily: 'var(--font-lora)', color: '#1b2a38' }}>
          My Curriculum Philosophy
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {curriculumPhilosophy.map((item) => (
            <div key={item.id} className="rounded-lg p-5" style={{ backgroundColor: '#ffffff' }}>
              <div className="w-9 h-9 rounded-full flex items-center justify-center mb-3"
                style={{ backgroundColor: '#E8F3EA' }}>
                <BookOpen size={17} style={{ color: '#2a9d8f' }} />
              </div>
              <div className="w-8 h-1 rounded mb-3" style={{ backgroundColor: '#2a9d8f' }} />
              <h3 className="text-sm font-semibold mb-2"
                style={{ fontFamily: 'var(--font-lora)', color: '#1b2a38' }}>
                {item.title}
              </h3>
              <p className="text-xs leading-relaxed"
                style={{ fontFamily: 'var(--font-lora)', color: '#1b2a38' }}>
                {item.description}
              </p>
            </div>
          ))}
        </div>


        <RecordSectionHeading>Curriculum Development & Review</RecordSectionHeading>
        <RecordList items={curriculumProjects.map((r) => ({ key: `${r.period}-${r.title}`, ...r }))} />

      </div>
    </div>
  );
}