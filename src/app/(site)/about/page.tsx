import type { Metadata } from 'next';
import { AboutBlock } from '@/components/blocks/about-block';
import { GalleryGrid } from '@/components/blocks/gallery-grid';
import { NextPage } from '@/components/blocks/next-page';
import { Copy } from '@/components/ui/copy';
import { PageHero } from '@/components/ui/page-hero';
import { Section } from '@/components/ui/section';
import { pages } from '@/content/pages';
import { studio } from '@/content/studio';

export const metadata: Metadata = { title: 'About', description: 'About Ellebarre Pilates Studio: the studio story, principles and space.' };

export default function AboutPage() {
  return (
    <>
      <PageHero {...pages.about} />
      <Section id="story" index="01" eyebrow="The studio story" title="Our story" intro={<Copy value={studio.story.intro} />}>
        <AboutBlock />
      </Section>
      <Section id="space" index="02" eyebrow="The space" title="The studio" tone="white" intro={<Copy value={studio.space} />}>
        <GalleryGrid />
      </Section>
      <NextPage title="Find your class" label="View classes" href="/classes" />
    </>
  );
}
