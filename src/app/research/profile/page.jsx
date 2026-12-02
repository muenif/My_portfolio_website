import { researchInterests, currentResearchThemes } from '@/data/researchData';
import Breadcrumbs from '@/components/Breadcrumbs';
import { pageMetadata } from '@/lib/site';

export const metadata = pageMetadata('/research/profile');

export default function ResearchProfilePage() {
  return (
    <div style={{ backgroundColor: '#E8F3EA' }} className="min-h-screen">
      <Breadcrumbs path="/research/profile" items={[{ label: 'Research', href: '/research' }, { label: 'Research Profile' }]} />
      <div className="max-w-6xl mx-auto px-6 pb-12">

        <h1 className="text-2xl font-bold uppercase tracking-wide mb-2"
          style={{ fontFamily: 'var(--font-lora)', color: '#12355B' }}>
          Research Profile
        </h1>
        <p className="text-sm leading-relaxed mb-8 max-w-2xl"
          style={{ fontFamily: 'var(--font-lora)', color: '#1b2a38' }}>
          My research explores how digital technologies can be responsibly designed and applied
          to improve decision-making, service delivery, and societal outcomes. My work integrates
          Artificial Intelligence, Health Informatics, Data Governance, and emerging digital
          technologies to create practical and scalable solutions.
        </p>

        <h3 className="text-xl font-medium mb-4"
          style={{ fontFamily: 'var(--font-lora)', color: '#1b2a38' }}>
          Research Interests
        </h3>
        <div className="flex flex-wrap gap-2 mb-10">
          {researchInterests.map((interest) => (
            <span key={interest} className="text-xs px-3 py-2 rounded-full"
              style={{ backgroundColor: '#ffffff', color: '#12355B', fontFamily: 'var(--font-lora)', border: '1px solid #12355B22' }}>
              {interest}
            </span>
          ))}
        </div>

        <h3 className="text-xl font-medium mb-5"
          style={{ fontFamily: 'var(--font-lora)', color: '#1b2a38' }}>
          Current Research Themes
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {currentResearchThemes.map((theme) => (
            <div key={theme.id} className="rounded-lg p-5" style={{ backgroundColor: '#ffffff' }}>
              <div className="w-8 h-1 rounded mb-3" style={{ backgroundColor: '#2a9d8f' }} />
              <h4 className="text-sm font-semibold mb-2"
                style={{ fontFamily: 'var(--font-lora)', color: '#1b2a38' }}>
                {theme.title}
              </h4>
              <p className="text-xs leading-relaxed"
                style={{ fontFamily: 'var(--font-lora)', color: '#1b2a38' }}>
                {theme.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}