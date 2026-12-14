import type { Metadata } from 'next';
import { NextPage } from '@/components/blocks/next-page';
import { NoteList } from '@/components/blocks/note-list';
import { PackagesGrid } from '@/components/blocks/packages-grid';
import { Copy } from '@/components/ui/copy';
import { PageHero } from '@/components/ui/page-hero';
import { Section } from '@/components/ui/section';
import { packagesIntro, packageTerms } from '@/content/packages';
import { pages } from '@/content/pages';

export const metadata: Metadata = { title: 'Packages and pricing', description: 'Ellebarre Pilates Studio packages: names, prices, credits and validity.' };

/** Package information only (PRD WEB-03): no purchase buttons, checkout or enquiry links. */
export default function PackagesPage() {
  return (
    <>
      <PageHero {...pages.packages} />
      <Section id="all-packages" index="01" eyebrow="Packages & pricing" title="All packages" intro={<Copy value={packagesIntro} />}>
        <PackagesGrid />
      </Section>
      <Section id="terms" index="02" eyebrow="Good to know" title="Package terms" tone="white">
        <NoteList items={packageTerms} />
      </Section>
      <NextPage title="Visit the studio" label="Contact details" href="/contact" />
    </>
  );
}
