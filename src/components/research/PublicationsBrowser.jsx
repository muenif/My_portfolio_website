'use client';

import { useState } from 'react';
import { ExternalLink } from 'lucide-react';
import { publications, publicationCategories, atAGlance, scholarMetrics } from '@/data/researchData';
import { PROFILE_LINKS } from '@/lib/site';

const tabs = ['All', ...publicationCategories];
const countFor = (tab) =>
  tab === 'All' ? publications.length : publications.filter((p) => p.category === tab).length;

// Interactive part of the Publications page: category filter, list, and sidebar.
export default function PublicationsBrowser() {
  const [activeTab, setActiveTab] = useState('All');

  const filtered = activeTab === 'All'
    ? publications
    : publications.filter((p) => p.category === activeTab);

  return (
    <>
      {/* Filter Tabs */}
      <div className="flex flex-wrap gap-2 mb-6" role="group" aria-label="Filter publications by type">
        {tabs.map((tab) => (
          <button key={tab} type="button" aria-pressed={activeTab === tab} onClick={() => setActiveTab(tab)}
            style={{
              backgroundColor: activeTab === tab ? '#12355B' : '#ffffff',
              color: activeTab === tab ? '#ffffff' : '#1b2a38',
              fontFamily: 'var(--font-lora)',
              border: '1px solid #12355B22',
            }}
            className="text-xs px-4 py-2 rounded transition-all duration-200">
            {tab} <span className="opacity-70">({countFor(tab)})</span>
          </button>
        ))}
      </div>

      <div className="flex flex-col lg:flex-row gap-6">

        {/* Publications List */}
        <div className="flex-1 space-y-3">
          {filtered.length === 0 ? (
            <p className="text-sm" style={{ fontFamily: 'var(--font-lora)', color: '#1b2a38' }}>
              No publications found in this category.
            </p>
          ) : (
            filtered.map((pub) => {
              const hasLink = Boolean(pub.link);
              const CardTag = hasLink ? 'a' : 'div';
              const cardProps = hasLink
                ? {
                    href: pub.link,
                    target: '_blank',
                    rel: 'noopener noreferrer',
                  }
                : {};

              return (
                <CardTag
                  key={pub.id}
                  {...cardProps}
                  className={`p-4 rounded-lg block transition-all duration-200 ${
                    hasLink ? 'hover:shadow-md hover:-translate-y-0.5 cursor-pointer' : ''
                  }`}
                  style={{ backgroundColor: '#ffffff' }}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-sm font-semibold mb-1"
                        style={{ fontFamily: 'var(--font-lora)', color: '#12355B' }}>
                        {pub.title}
                      </p>
                      <p className="text-xs mb-0.5"
                        style={{ fontFamily: 'var(--font-lora)', color: '#1b2a38' }}>
                        {pub.authors}
                      </p>
                      <p className="text-xs"
                        style={{ fontFamily: 'var(--font-lora)', color: '#1a7266' }}>
                        {pub.venue} · {pub.year}
                      </p>
                    </div>
                    {hasLink && (
                      <>
                        <span className="sr-only">(opens in a new tab)</span>
                        <ExternalLink
                          size={15}
                          style={{ color: '#2a9d8f' }}
                          className="flex-shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                      </>
                    )}
                  </div>
                </CardTag>
              );
            })
          )}
        </div>

        {/* At a Glance Sidebar */}
        <div className="lg:w-56 flex-shrink-0">
          <div className="rounded-lg p-5 sticky top-20" style={{ backgroundColor: '#ffffff' }}>
            <h2 className="text-sm font-semibold mb-4"
              style={{ fontFamily: 'var(--font-lora)', color: '#12355B' }}>
              At a Glance
            </h2>
            <div className="space-y-3 mb-3">
              {atAGlance.map((item) => (
                <div key={item.label} className="flex justify-between items-center">
                  <span className="text-xs"
                    style={{ fontFamily: 'var(--font-lora)', color: '#1b2a38' }}>
                    {item.label}
                  </span>
                  <span className="text-sm font-bold"
                    style={{ fontFamily: 'var(--font-lora)', color: '#12355B' }}>
                    {item.value}
                  </span>
                </div>
              ))}
            </div>
            <p className="text-[11px] leading-snug mb-4"
              style={{ fontFamily: 'var(--font-lora)', color: '#1b2a38' }}>
              Citation metrics from Google Scholar, as at {scholarMetrics.asOf}.
            </p>
            <a href={PROFILE_LINKS.googleScholar}
              target="_blank" rel="noopener noreferrer"
              className="block text-center text-xs py-2 rounded w-full hover:opacity-90 mb-2"
              style={{ backgroundColor: '#12355B', color: '#ffffff', fontFamily: 'var(--font-lora)' }}>
              Google Scholar
            </a>
            <a href={PROFILE_LINKS.orcid}
              target="_blank" rel="noopener noreferrer"
              className="block text-center text-xs py-2 rounded w-full hover:opacity-90"
              style={{ backgroundColor: '#1a7266', color: '#ffffff', fontFamily: 'var(--font-lora)' }}>
              ORCID Profile
            </a>
          </div>
        </div>

      </div>
    </>
  );
}
