import { trainingIntro, trainingAreas, certifications } from '@/data/serviceData';
import { Award } from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';
import RecordList, { RecordSectionHeading } from '@/components/RecordList';
import { pageMetadata } from '@/lib/site';

export const metadata = pageMetadata('/service/training');

export default function TrainingPage() {
  return (
    <div style={{ backgroundColor: '#E8F3EA' }} className="min-h-screen">

      <Breadcrumbs path="/service/training" items={[{ label: 'Service', href: '/service' }, { label: 'Training & Certifications' }]} />

      <div className="max-w-6xl mx-auto px-6 pb-12">

        <h1 className="text-2xl font-bold uppercase tracking-wide mb-2"
          style={{ fontFamily: 'var(--font-lora)', color: '#12355B' }}>
          Training & Certifications
        </h1>

        <p className="text-sm leading-relaxed mb-2 max-w-3xl"
          style={{ fontFamily: 'var(--font-lora)', color: '#1b2a38' }}>
          {trainingIntro.description}
        </p>
        <p className="text-sm leading-relaxed mb-8 max-w-3xl"
          style={{ fontFamily: 'var(--font-lora)', color: '#1b2a38' }}>
          {trainingIntro.closing}
        </p>

        <h2 className="text-xl font-medium mb-5"
          style={{ fontFamily: 'var(--font-playfair)', color: '#1b2a38' }}>
          Training Areas
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {trainingAreas.map((area) => (
            <div
              key={area}
              className="flex items-center gap-3 rounded-lg p-4"
              style={{ backgroundColor: '#ffffff' }}
            >
              <div
                className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0"
                style={{ backgroundColor: '#E8F3EA' }}
              >
                <Award size={15} style={{ color: '#2a9d8f' }} />
              </div>
              <p
                className="text-sm font-medium"
                style={{ fontFamily: 'var(--font-lora)', color: '#12355B' }}
              >
                {area}
              </p>
            </div>
          ))}
        </div>


        <RecordSectionHeading>Certifications & Professional Training</RecordSectionHeading>
        <RecordList items={certifications.map((r) => ({ key: `${r.period}-${r.title}`, ...r }))} />

      </div>
    </div>
  );
}