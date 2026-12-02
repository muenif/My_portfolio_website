import Link from 'next/link';
import Breadcrumbs from '@/components/Breadcrumbs';

const gridColumns = {
  2: 'md:grid-cols-2',
  3: 'md:grid-cols-3',
};

// Overview page for a top-level section (Research, Teaching, Service):
// a heading, an optional intro, and a card linking to each sub-page.
export default function SectionIndex({ title, path, intro, links, columns = 3 }) {
  return (
    <div style={{ backgroundColor: '#E8F3EA' }} className="min-h-screen">
      <Breadcrumbs path={path} items={[{ label: title }]} />
      <div className="max-w-6xl mx-auto px-6 pb-12">
        <h1
          className={`text-2xl font-bold uppercase tracking-wide ${intro ? 'mb-2' : 'mb-8'}`}
          style={{ fontFamily: 'var(--font-lora)', color: '#12355B' }}
        >
          {title}
        </h1>
        {intro && (
          <p
            className="text-sm leading-relaxed mb-8 max-w-3xl"
            style={{ fontFamily: 'var(--font-lora)', color: '#1b2a38' }}
          >
            {intro}
          </p>
        )}
        <div className={`grid grid-cols-1 ${gridColumns[columns]} gap-5`}>
          {links.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className="block rounded-lg p-6 hover:shadow-md transition-shadow"
                style={{ backgroundColor: '#ffffff' }}
              >
                <Icon size={20} style={{ color: '#2a9d8f' }} className="mb-3" aria-hidden="true" />
                <h2
                  className="text-sm font-semibold mb-1"
                  style={{ fontFamily: 'var(--font-lora)', color: '#12355B' }}
                >
                  {item.title}
                </h2>
                <p
                  className="text-xs leading-relaxed"
                  style={{ fontFamily: 'var(--font-lora)', color: '#1b2a38AA' }}
                >
                  {item.description}
                </p>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
