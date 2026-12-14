import type { Metadata } from 'next';
import { ContactDetails } from '@/components/blocks/contact-details';
import { Faq } from '@/components/blocks/faq';
import { Copy } from '@/components/ui/copy';
import { PageHero } from '@/components/ui/page-hero';
import { Section } from '@/components/ui/section';
import { contact } from '@/content/contact';
import { pages } from '@/content/pages';

export const metadata: Metadata = { title: 'Contact', description: 'Ellebarre Pilates Studio address, contact details and opening hours.' };

/** Contact information as plain text only (PRD WEB-04): no form, phone, email, messaging or map links. */
export default function ContactPage() {
  return (
    <>
      <PageHero {...pages.contact} />
      <Section id="details" index="01" eyebrow="Find your way here" title="Studio details" tone="blush" intro={<Copy value={contact.intro} />}>
        <ContactDetails />
      </Section>
      <Faq />
    </>
  );
}
