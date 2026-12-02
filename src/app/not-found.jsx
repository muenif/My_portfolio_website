import Link from 'next/link';

export const metadata = {
  title: 'Page not found',
};

const suggestions = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Publications', href: '/research/publications' },
  { label: 'Contact', href: '/contact' },
];

export default function NotFound() {
  return (
    <div style={{ backgroundColor: '#E8F3EA' }} className="min-h-[60vh] flex items-center">
      <div className="max-w-6xl mx-auto px-6 py-16 w-full">
        <p className="text-sm font-semibold tracking-widest uppercase mb-2" style={{ color: '#1a7266' }}>
          404
        </p>
        <h1
          className="text-3xl md:text-4xl font-medium mb-4"
          style={{ fontFamily: 'var(--font-playfair)', color: '#12355B' }}
        >
          This page could not be found
        </h1>
        <p className="text-sm leading-relaxed mb-8 max-w-xl" style={{ color: '#1b2a38' }}>
          The link may be out of date, or the page may have moved. Try one of these instead:
        </p>
        <ul className="flex flex-wrap gap-3">
          {suggestions.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="inline-block text-sm px-5 py-2 rounded bg-white hover:shadow-md transition-shadow"
                style={{ color: '#12355B', border: '1px solid #12355B22' }}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
