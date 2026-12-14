import type { Metadata } from 'next';
import { GalleryGrid } from '@/components/blocks/gallery-grid';
import { NextPage } from '@/components/blocks/next-page';
import { Copy } from '@/components/ui/copy';
import { PageHero } from '@/components/ui/page-hero';
import { Section } from '@/components/ui/section';
import { gallery, galleryIntro } from '@/content/gallery';
import { pages } from '@/content/pages';

export const metadata: Metadata = { title: 'Gallery', description: 'Photos of Ellebarre Pilates Studio.' };

export default function GalleryPage() {
  return (
    <>
      <PageHero {...pages.gallery} />
      <Section id="photos" index="01" eyebrow="Gallery" title="The studio in photos" intro={<Copy value={galleryIntro} />}>
        <GalleryGrid count={gallery.length} />
      </Section>
      <NextPage title="Come and see it" label="Contact details" href="/contact" />
    </>
  );
}
