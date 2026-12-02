import Link from 'next/link';
import JsonLd from '@/components/JsonLd';
import { absoluteUrl, getPage } from '@/lib/site';

// Visible breadcrumb trail plus matching BreadcrumbList structured data.
// `items` lists the trail after Home, e.g. [{ label: 'Research', href: '/research' }, { label: 'Publications' }];
// the last item is the current page and is not linked.
export default function Breadcrumbs({ items, path }) {
  const trail = [{ label: 'Home', href: '/' }, ...items];

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: trail.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.label,
      item: absoluteUrl(item.href ?? path),
    })),
  };

  // Fail the build early if the current page is missing from the SEO registry.
  getPage(path);

  return (
    <div className="max-w-6xl mx-auto px-6 py-3">
      <nav aria-label="Breadcrumb">
        <ol
          className="flex flex-wrap items-center text-sm"
          style={{ fontFamily: 'var(--font-lora)', color: '#1b2a38' }}
        >
          {trail.map((item, index) => {
            const isLast = index === trail.length - 1;
            return (
              <li key={item.label} className="flex items-center">
                {isLast ? (
                  <span aria-current="page">{item.label}</span>
                ) : (
                  <>
                    <Link href={item.href} style={{ color: '#1b2a38' }} className="hover:underline">
                      {item.label}
                    </Link>
                    <span className="mx-1" aria-hidden="true">/</span>
                  </>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
      <JsonLd data={jsonLd} />
    </div>
  );
}
