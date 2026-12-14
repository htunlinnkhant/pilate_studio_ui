import type { InternalHref } from '@/lib/links';
import { Button } from '../ui/button';
import { Container } from '../ui/container';
import { Eyebrow } from '../ui/eyebrow';

/** Closing band on inner pages: points the visitor to the next page so the site reads as one journey. */
export function NextPage({ label, title, href }: { label: string; title: string; href: InternalHref }) {
  return (
    <section aria-labelledby="next-page-title" className="border-t border-line bg-blush-100 py-section">
      <Container className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <div>
          <Eyebrow>Next</Eyebrow>
          <h2 id="next-page-title" className="mt-5 text-heading">
            {title}
          </h2>
        </div>
        <Button href={href}>{label}</Button>
      </Container>
    </section>
  );
}
