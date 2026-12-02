import { pages, absoluteUrl } from '@/lib/site';

// Generated from the page registry in src/lib/site.js so it can never list a page that
// doesn't exist. `priority`, `changeFrequency`, and a build-time `lastModified` are left out:
// Google ignores the first two and only trusts lastmod when it reflects real content edits.
export default function sitemap() {
  return pages.map(({ path }) => ({ url: absoluteUrl(path) }));
}
