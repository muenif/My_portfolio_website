import { supervisionIntro, supervisionPhilosophy } from '@/data/teachingData';
import { GraduationCap } from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';
import { pageMetadata } from '@/lib/site';

export const metadata = pageMetadata('/teaching/supervision');

export default function SupervisionPage() {
  return (
    <div style={{ backgroundColor: '#E8F3EA' }} className="min-h-screen">

      <Breadcrumbs path="/teaching/supervision" items={[{ label: 'Teaching', href: '/teaching' }, { label: 'Postgraduate Supervision' }]} />

      <div className="max-w-6xl mx-auto px-6 pb-12">

        <h1
          className="text-2xl font-bold uppercase tracking-wide mb-2"
          style={{ fontFamily: 'var(--font-lora)', color: '#12355B' }}
        >
          Postgraduate Supervision
        </h1>

        <p
          className="text-sm leading-relaxed mb-2 max-w-3xl"
          style={{ fontFamily: 'var(--font-lora)', color: '#1b2a38' }}
        >
          {supervisionIntro.description}
        </p>
        <p
          className="text-sm leading-relaxed mb-8 max-w-3xl"
          style={{ fontFamily: 'var(--font-lora)', color: '#1b2a38' }}
        >
          {supervisionIntro.closing}
        </p>

        <h3
          className="text-xl font-medium mb-5"
          style={{ fontFamily: 'var(--font-lora)', color: '#1b2a38' }}
        >
          My Supervision Philosophy
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {supervisionPhilosophy.map((item) => (
            <div
              key={item.id}
              className="rounded-lg p-5"
              style={{ backgroundColor: '#ffffff' }}
            >
              <div
                className="w-9 h-9 rounded-full flex items-center justify-center mb-3"
                style={{ backgroundColor: '#E8F3EA' }}
              >
                <GraduationCap size={17} style={{ color: '#2a9d8f' }} />
              </div>
              <h4
                className="text-sm font-semibold mb-2"
                style={{ fontFamily: 'var(--font-lora)', color: '#1b2a38' }}
              >
                {item.title}
              </h4>
              <p
                className="text-xs leading-relaxed"
                style={{ fontFamily: 'var(--font-lora)', color: '#1b2a38' }}
              >
                {item.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}