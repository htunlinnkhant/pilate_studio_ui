import Link from 'next/link';
import type { PageHeading } from '@/content/pages';
import { Copy } from './copy';
import { Container } from './container';
import { Eyebrow } from './eyebrow';
import { Photo } from './photo';

/** Title banner for inner pages: breadcrumb, label, serif title, intro, and a wide photo with rounded corners. */
export function PageHero({ eyebrow, title, accent, intro, image }: PageHeading) {
  return (
    <section aria-labelledby="page-title" className="bg-blush-300">
      <Container className="pt-8">
        <nav aria-label="Breadcrumb">
          <ol className="flex items-center gap-2 text-xs text-cocoa-700">
            <li>
              <Link href="/" className="hover:text-cocoa-900 hover:underline">
                Home
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-cocoa-900">
              {eyebrow}
            </li>
          </ol>
        </nav>
      </Container>
      <Container className="grid gap-10 pt-12 pb-14 md:pt-16 lg:grid-cols-12 lg:items-end lg:gap-10">
        <div className="lg:col-span-7">
          <Eyebrow>{eyebrow}</Eyebrow>
          <h1 id="page-title" className="mt-7 text-display">
            {title} {accent ? <em className="text-cocoa-500">{accent}</em> : null}
          </h1>
        </div>
        <p className="text-lead text-muted lg:col-span-5 lg:pb-3">
          <Copy value={intro} />
        </p>
      </Container>
      <Container>
        <Photo image={image} sizes="(min-width: 1344px) 1300px, 100vw" priority className="aspect-4/3 w-full sm:aspect-16/9 lg:aspect-21/9 rounded-tr-photo rounded-bl-photo" />
      </Container>
    </section>
  );
}
