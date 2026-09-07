import { Seo } from '@/components/Seo';
import { breadcrumbSchema } from '@/lib/schema';
import { Contact } from '@/sections/Contact';

export default function ContactPage() {
  return (
    <>
      <Seo
        title="Contact — Scalesy"
        description="Book a free strategy call with Scalesy — an AI-powered growth marketing firm in Chennai."
        path="/contact"
        jsonLd={breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Contact', path: '/contact' },
        ])}
      />
      <div className="contact-page">
        <Contact index="—" />
      </div>
    </>
  );
}
