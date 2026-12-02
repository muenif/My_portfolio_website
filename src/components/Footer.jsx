import Link from 'next/link';
import { PROFILE_LINKS } from '@/lib/site';

const footerLinks = {
  Explore: [
    { label: 'Research Profile', href: '/research/profile' },
    { label: 'Publications', href: '/research/publications' },
    { label: 'Grants & Projects', href: '/research/grants' },
    { label: 'Teaching Portfolio', href: '/teaching/portfolio' },
    { label: 'Conferences & Talks', href: '/service/conferences' },
  ],
  Navigate: [
    { label: 'Home', href: '/' },
    { label: 'About', href: '/about' },
    { label: 'Research', href: '/research' },
    { label: 'Teaching', href: '/teaching' },
    { label: 'Service', href: '/service' },
    { label: 'Contact', href: '/contact' },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-footer-bg text-white">
      <div className="max-w-6xl mx-auto px-6 py-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Brand */}
        <div>
          <p className="font-playfair text-xl font-semibold mb-3 text-white">
            Dr. Faith Mueni Musyoka
          </p>
          <p className="font-lora text-white/60 text-xs leading-relaxed mb-5">
            Senior Lecturer | Researcher | Grant-Funded Project Leader | AI and Digital Innovation Advocate
          </p>
          <div className="flex gap-3">
            <a
              href={PROFILE_LINKS.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/50 hover:text-accent transition-colors"
              aria-label="LinkedIn"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/>
              </svg>
            </a>
          </div>
        </div>

        {/* Link Columns */}
        {Object.entries(footerLinks).map(([heading, links]) => (
          <div key={heading}>
            <h2 className="font-lora text-xs tracking-widest uppercase text-accent mb-4">
              {heading}
            </h2>
            <ul className="space-y-2">
              {links.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="font-lora text-xs text-white/60 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}

       
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-6xl mx-auto px-6 py-4 flex flex-col sm:flex-row justify-between items-center gap-2">
          <p className="font-lora text-white/60 text-xs">
            © {new Date().getFullYear()} Dr. Faith Mueni Musyoka. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}