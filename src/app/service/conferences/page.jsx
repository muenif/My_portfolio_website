import { conferencesIntro, conferenceEvents } from '@/data/serviceData';
import Breadcrumbs from '@/components/Breadcrumbs';
import RecordList, { RecordSectionHeading } from '@/components/RecordList';
import { pageMetadata } from '@/lib/site';

export const metadata = pageMetadata('/service/conferences');

export default function ConferencesPage() {
  return (
    <div style={{ backgroundColor: '#E8F3EA' }} className="min-h-screen">

      <Breadcrumbs path="/service/conferences" items={[{ label: 'Service', href: '/service' }, { label: 'Conferences & Talks' }]} />

      <div className="max-w-6xl mx-auto px-6 pb-12">

        <h1 className="text-2xl font-bold uppercase tracking-wide mb-2"
          style={{ fontFamily: 'var(--font-lora)', color: '#12355B' }}>
          Conferences & Talks
        </h1>

        <p className="text-sm leading-relaxed mb-2 max-w-3xl"
          style={{ fontFamily: 'var(--font-lora)', color: '#1b2a38' }}>
          {conferencesIntro.description}
        </p>
        <p className="text-sm leading-relaxed max-w-3xl"
          style={{ fontFamily: 'var(--font-lora)', color: '#1b2a38' }}>
          {conferencesIntro.closing}
        </p>

        <RecordSectionHeading>Invited Talks, Conferences & Workshops</RecordSectionHeading>
        <RecordList
          items={conferenceEvents.map((event) => ({ key: `${event.period}-${event.title}`, ...event }))}
        />

      </div>
    </div>
  );
}
