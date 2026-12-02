import Hero from '@/components/Hero';
import ExploreSection from '@/components/ExploreSection';
import { pageMetadata } from '@/lib/site';

export const metadata = pageMetadata('/');

export default function HomePage() {
  return (
    <>
      <Hero />
      <ExploreSection />
    </>
  );
}
