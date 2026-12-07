import {
  SITE_URL,
  SITE_NAME,
  SITE_DESCRIPTION,
  PROFILE_LINKS,
  PERSON_ID,
  WEBSITE_ID,
  absoluteUrl,
} from '@/lib/site';
import { education } from '@/data/aboutData';
import { researchInterests } from '@/data/researchData';
import { memberships } from '@/data/serviceData';

// schema.org Person describing Dr. Faith Mueni Musyoka. Rendered on every page
// (via the root layout) so search engines can connect the whole site to one person.
export const person = {
  '@type': 'Person',
  '@id': PERSON_ID,
  name: 'Faith Mueni Musyoka',
  alternateName: ['Dr. Faith Mueni', 'Faith Mueni'],
  honorificPrefix: 'Dr.',
  givenName: 'Faith',
  familyName: 'Musyoka',
  url: SITE_URL,
  image: absoluteUrl('/images/profile.jpg'),
  jobTitle: 'Senior Lecturer and Chair of Department, Computing and Information Technology',
  description: SITE_DESCRIPTION,
  worksFor: {
    '@type': 'CollegeOrUniversity',
    name: 'University of Embu',
    address: { '@type': 'PostalAddress', addressLocality: 'Embu', addressCountry: 'KE' },
  },
  affiliation: {
    '@type': 'Organization',
    name: 'African Institute for Capacity Development (AICAD)',
  },
  alumniOf: [...new Set(education.map((edu) => edu.institution.replace(/, Kenya$/, '').trim()))].map((name) => ({
    '@type': 'CollegeOrUniversity',
    name,
  })),
  knowsAbout: researchInterests,
  memberOf: memberships.map((m) => ({ '@type': 'Organization', name: m.title })),
  sameAs: [PROFILE_LINKS.orcid, PROFILE_LINKS.googleScholar, PROFILE_LINKS.linkedin],
};

export const website = {
  '@type': 'WebSite',
  '@id': WEBSITE_ID,
  url: SITE_URL,
  name: SITE_NAME,
  description: SITE_DESCRIPTION,
  inLanguage: 'en',
  author: { '@id': PERSON_ID },
  publisher: { '@id': PERSON_ID },
};

export const siteGraph = {
  '@context': 'https://schema.org',
  '@graph': [website, person],
};

// Google's ProfilePage markup for the page that is primarily about the person.
export function profilePage(path) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    url: absoluteUrl(path),
    isPartOf: { '@id': WEBSITE_ID },
    mainEntity: { '@id': PERSON_ID },
  };
}
