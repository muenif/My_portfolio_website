import Breadcrumbs from '@/components/Breadcrumbs';
import PublicationsBrowser from '@/components/research/PublicationsBrowser';
import { pageMetadata } from '@/lib/site';

export const metadata = pageMetadata('/research/publications');

export default function PublicationsPage() {
  return (
    <div style={{ backgroundColor: '#E8F3EA' }} className="min-h-screen">
      <Breadcrumbs
        path="/research/publications"
        items={[{ label: 'Research', href: '/research' }, { label: 'Publications' }]}
      />

      <div className="max-w-6xl mx-auto px-6 pb-12">
        <h1 className="text-2xl font-bold uppercase tracking-wide mb-2"
          style={{ fontFamily: 'var(--font-lora)', color: '#12355B' }}>
          Publications
        </h1>
        <p className="text-sm leading-relaxed mb-6 max-w-2xl"
          style={{ fontFamily: 'var(--font-lora)', color: '#1b2a38' }}>
          My publication portfolio reflects interdisciplinary contributions across Artificial Intelligence,
          Machine Learning, Health Informatics, Information Systems, Software Engineering, and Responsible Technology.
          My research has been published in peer-reviewed journals and international scholarly platforms with
          emphasis on innovation, practical application, and societal impact.
        </p>

        <PublicationsBrowser />
      </div>
    </div>
  );
}
