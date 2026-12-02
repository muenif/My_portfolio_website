import { Lora, Playfair_Display } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import JsonLd from '@/components/JsonLd';
import { SITE_URL, SITE_NAME, SITE_DESCRIPTION, LOCALE } from '@/lib/site';
import { siteGraph } from '@/lib/structuredData';

// Site-wide defaults. Each page supplies its own title, description, canonical URL,
// and Open Graph/Twitter fields via pageMetadata() in src/lib/site.js.
// The share image comes from app/opengraph-image.js and the icons from app/icon.js / app/apple-icon.js.
export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_NAME,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  keywords: [
    'Dr Faith Mueni',
    'Faith Mueni Musyoka',
    'University of Embu',
    'Artificial Intelligence Kenya',
    'Health Informatics',
    'Data Governance',
    'Machine Learning Kenya',
    'Senior Lecturer Computing',
    'IoT Kenya',
    'Research Kenya',
    'Academic Portfolio Kenya',
    'Computing Information Technology',
  ],
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  verification: {
    google: 'MUFZ1dDqQe9F305_sQOOIYpmmf9gIk07d_DutYlEKTg',
  },
  openGraph: {
    type: 'website',
    locale: LOCALE,
    siteName: SITE_NAME,
  },
  twitter: {
    card: 'summary_large_image',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
};

// Self-hosted at build time by next/font: no request to Google from visitors' browsers,
// no render-blocking stylesheet, and size-adjusted fallbacks to avoid layout shift.
// Both are variable fonts, so every weight the site uses comes from one file each.
const lora = Lora({
  subsets: ['latin'],
  display: 'swap',
  variable: '--next-font-lora',
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  display: 'swap',
  variable: '--next-font-playfair',
});

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${lora.variable} ${playfair.variable}`}>
      <body className="min-h-screen flex flex-col">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded focus:bg-[#12355B] focus:px-4 focus:py-2 focus:text-sm focus:text-white"
        >
          Skip to main content
        </a>
        <Navbar />
        <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
          {children}
        </main>
        <Footer />
        <JsonLd data={siteGraph} />
      </body>
    </html>
  );
}