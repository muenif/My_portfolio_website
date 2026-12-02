import Breadcrumbs from '@/components/Breadcrumbs';
import ContactContent from '@/components/contact/ContactContent';
import { pageMetadata } from '@/lib/site';

export const metadata = pageMetadata('/contact');

export default function ContactPage() {
  return (
    <div style={{ backgroundColor: '#E8F3EA' }} className="min-h-screen">
      <Breadcrumbs path="/contact" items={[{ label: 'Contact' }]} />
      <ContactContent />
    </div>
  );
}
