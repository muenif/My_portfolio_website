import { professionalIntro, professionalContributions, examinerRoles, editorialService, memberships, intellectualProperty } from '@/data/serviceData';
import { Star } from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';
import RecordList, { RecordSectionHeading } from '@/components/RecordList';
import { pageMetadata } from '@/lib/site';

export const metadata = pageMetadata('/service/professional');

export default function ProfessionalServicePage() {
  return (
    <div style={{ backgroundColor: '#E8F3EA' }} className="min-h-screen">

      <Breadcrumbs path="/service/professional" items={[{ label: 'Service', href: '/service' }, { label: 'Professional Service' }]} />

      <div className="max-w-6xl mx-auto px-6 pb-12">

        <h1 className="text-2xl font-bold uppercase tracking-wide mb-2"
          style={{ fontFamily: 'var(--font-lora)', color: '#12355B' }}>
          Professional Service
        </h1>

        <p className="text-sm leading-relaxed mb-2 max-w-3xl"
          style={{ fontFamily: 'var(--font-lora)', color: '#1b2a38' }}>
          {professionalIntro.description}
        </p>
        <p className="text-sm leading-relaxed mb-8 max-w-3xl"
          style={{ fontFamily: 'var(--font-lora)', color: '#1b2a38' }}>
          {professionalIntro.closing}
        </p>

        <h2 className="text-xl font-medium mb-5"
          style={{ fontFamily: 'var(--font-lora)', color: '#1b2a38' }}>
          My Contributions
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {professionalContributions.map((item) => (
            <div key={item.id} className="rounded-lg p-5" style={{ backgroundColor: '#ffffff' }}>
              <div className="w-9 h-9 rounded-full flex items-center justify-center mb-3"
                style={{ backgroundColor: '#E8F3EA' }}>
                <Star size={17} style={{ color: '#2a9d8f' }} />
              </div>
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


        <RecordSectionHeading>External & Internal Examiner</RecordSectionHeading>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {examinerRoles.map((role) => (
            <div key={role.id} className="rounded-lg p-5" style={{ backgroundColor: '#ffffff' }}>
              <h3 className="text-sm font-semibold"
                style={{ fontFamily: 'var(--font-lora)', color: '#12355B' }}>
                {role.title}
              </h3>
              <p className="text-xs mt-1 mb-3"
                style={{ fontFamily: 'var(--font-lora)', color: '#1a7266' }}>
                {role.summary}
              </p>
              <ul className="list-disc pl-5 space-y-1.5">
                {role.duties.map((duty) => (
                  <li key={duty} className="text-xs leading-relaxed"
                    style={{ fontFamily: 'var(--font-lora)', color: '#1b2a38' }}>
                    {duty}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <RecordSectionHeading>Peer Review</RecordSectionHeading>
        <RecordList items={editorialService.map((r) => ({ key: `${r.period}-${r.title}`, ...r }))} />

        <RecordSectionHeading>Professional Memberships</RecordSectionHeading>
        <RecordList columns={2} items={memberships.map((r) => ({ key: `${r.period}-${r.title}`, ...r }))} />

        <RecordSectionHeading>Intellectual Property</RecordSectionHeading>
        <RecordList items={intellectualProperty.map((r) => ({ key: `${r.period}-${r.title}`, ...r }))} />

      </div>
    </div>
  );
}