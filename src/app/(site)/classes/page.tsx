import type { Metadata } from 'next';
import { ClassesGrid } from '@/components/blocks/classes-grid';
import { Faq } from '@/components/blocks/faq';
import { NextPage } from '@/components/blocks/next-page';
import { NoteList } from '@/components/blocks/note-list';
import { Copy } from '@/components/ui/copy';
import { PageHero } from '@/components/ui/page-hero';
import { Section } from '@/components/ui/section';
import { classesIntro, firstVisit } from '@/content/classes';
import { pages } from '@/content/pages';

export const metadata: Metadata = { title: 'Classes', description: 'Class types and services at Ellebarre Pilates Studio.' };

export default function ClassesPage() {
  return (
    <>
      <PageHero {...pages.classes} />
      <Section id="all-classes" index="01" eyebrow="Classes & services" title="All classes" intro={<Copy value={classesIntro} />}>
        <ClassesGrid />
      </Section>
      <Section id="first-visit" index="02" eyebrow="First visit" title="Before your first class" tone="white">
        <NoteList items={firstVisit} />
      </Section>
      <Faq />
      <NextPage title="See the packages" label="View packages" href="/packages" />
    </>
  );
}
