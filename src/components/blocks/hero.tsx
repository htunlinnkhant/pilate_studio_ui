import { site } from '@/content/site';
import { studio } from '@/content/studio';
import { images } from '@/lib/images';
import { Button } from '../ui/button';
import { Container } from '../ui/container';
import { Copy } from '../ui/copy';
import { Eyebrow } from '../ui/eyebrow';
import { Photo } from '../ui/photo';

/**
 * Home hero: serif headline with an italic accent word, introduction, two links; on the right an arched
 * photo in a white frame with a soft pink circle behind it.
 */
export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="overflow-hidden bg-blush-300">
      <Container className="grid items-center gap-14 pt-14 pb-20 md:pt-20 lg:grid-cols-12 lg:gap-10 lg:pb-24">
        <div className="lg:col-span-6">
          <Eyebrow>Pilates studio</Eyebrow>
          <h1 id="hero-title" className="mt-7 text-display">
            {site.shortName}
            <em className="block text-cocoa-500">Pilates</em>
            Studio
          </h1>
          <p className="mt-7 max-w-md text-lead">
            <Copy value={studio.intro} />
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Button href="/classes">Explore classes</Button>
            <Button href="/packages" variant="secondary">
              View packages
            </Button>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-md lg:col-span-5 lg:col-start-8 lg:max-w-none">
          <div aria-hidden="true" className="absolute -top-8 -right-8 size-40 rounded-full bg-paper/60 sm:size-48" />
          <div className="relative rounded-t-[12rem] rounded-b-photo bg-paper p-2.5 shadow-soft">
            <Photo image={images.hero} sizes="(min-width: 1024px) 40vw, 90vw" priority focus="60% 40%" className="aspect-4/5 w-full rounded-t-[11.5rem] rounded-b-[1.4rem]" />
          </div>
        </div>
      </Container>
    </section>
  );
}
