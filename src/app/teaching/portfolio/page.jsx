import { teachingPhilosophy, teachingAreas } from '@/data/teachingData';
import { BookOpen } from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';
import { pageMetadata } from '@/lib/site';

export const metadata = pageMetadata('/teaching/portfolio');

export default function TeachingPortfolioPage() {
  return (
    <div style={{ backgroundColor: '#E8F3EA' }} className="min-h-screen">

      <Breadcrumbs path="/teaching/portfolio" items={[{ label: 'Teaching', href: '/teaching' }, { label: 'Teaching Portfolio' }]} />

      <div className="max-w-6xl mx-auto px-6 pb-12">

        {/* Heading */}
        <h1
          className="text-2xl font-bold uppercase tracking-wide mb-2"
          style={{ fontFamily: 'var(--font-lora)', color: '#12355B' }}
        >
          Teaching Portfolio
        </h1>

        {/* Philosophy Block */}
<div className="mb-8">
  <p
    className="text-sm leading-relaxed mb-3"
    style={{ fontFamily: 'var(--font-playfair)', color: '#1b2a38' }}
  >
    {teachingPhilosophy.belief}
  </p>
  <p
    className="text-sm leading-relaxed mb-3"
    style={{ fontFamily: 'var(--font-lora)', color: '#1b2a38' }}
  >
    {teachingPhilosophy.approach}
  </p>
  <p
    className="text-sm"
    style={{ fontFamily: 'var(--font-lora)', color: '#1b2a38' }}
  >
    {teachingPhilosophy.closing}
  </p>
</div>

        {/* Teaching Areas */}
        <h2
          className="text-xl font-medium mb-5"
          style={{ fontFamily: 'var(--font-playfair)', color: '#1b2a38' }}
        >
          Teaching Areas
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {teachingAreas.map((area) => (
            <div
              key={area}
              className="flex items-start gap-3 rounded-lg p-4"
              style={{ backgroundColor: '#ffffff' }}
            >
              <div
                className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0"
                style={{ backgroundColor: '#E8F3EA' }}
              >
                <BookOpen size={15} style={{ color: '#2a9d8f' }} />
              </div>
              <p
                className="text-sm leading-snug mt-1"
                style={{ fontFamily: 'var(--font-lora)', color: '#12355B' }}
              >
                {area}
              </p>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}