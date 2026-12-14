import { AboutBlock } from '@/components/blocks/about-block';
import { ClassesGrid } from '@/components/blocks/classes-grid';
import { ContactDetails } from '@/components/blocks/contact-details';
import { GalleryGrid } from '@/components/blocks/gallery-grid';
import { Hero } from '@/components/blocks/hero';
import { InfoStrip } from '@/components/blocks/info-strip';
import { PackagesGrid } from '@/components/blocks/packages-grid';
import { Button } from '@/components/ui/button';
import { Copy } from '@/components/ui/copy';
import { Section } from '@/components/ui/section';
import { classesIntro } from '@/content/classes';
import { contact } from '@/content/contact';
import { galleryIntro } from '@/content/gallery';
import { packagesIntro } from '@/content/packages';
import { studio } from '@/content/studio';
import type { InternalHref } from '@/lib/links';

const more = (href: InternalHref, label: string) => (
  <div className="mt-12">
    <Button href={href} variant="secondary">
      {label}
    </Button>
  </div>
);

/** Home: an overview of the studio, each section linking to its full page. */
export default function HomePage() {
  return (
    <>
      <Hero />
      <InfoStrip />

      <Section id="about" index="01" eyebrow="The studio story" title="About Ellebarre" intro={<Copy value={studio.aboutIntro} />}>
        <AboutBlock showPrinciples={false} />
        {more('/about', 'More about the studio')}
      </Section>

      <Section id="classes" index="02" eyebrow="Classes & services" title="Our classes" tone="white" intro={<Copy value={classesIntro} />}>
        <ClassesGrid limit={4} />
        {more('/classes', 'All classes')}
      </Section>

      <Section id="packages" index="03" eyebrow="Packages & pricing" title="Packages" intro={<Copy value={packagesIntro} />}>
        <PackagesGrid />
        {more('/packages', 'Package details')}
      </Section>

      <Section id="gallery" index="04" eyebrow="The studio" title="Inside the studio" tone="white" intro={<Copy value={galleryIntro} />}>
        <GalleryGrid />
        {more('/gallery', 'Full gallery')}
      </Section>

      <Section id="contact" index="05" eyebrow="Find your way here" title="Visit the studio" tone="blush" intro={<Copy value={contact.intro} />}>
        <ContactDetails />
      </Section>
    </>
  );
}
