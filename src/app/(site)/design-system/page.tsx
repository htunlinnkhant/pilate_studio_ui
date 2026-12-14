import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Container } from '@/components/ui/container';
import { Eyebrow } from '@/components/ui/eyebrow';
import { Photo } from '@/components/ui/photo';
import { Select } from '@/components/ui/select';
import { images } from '@/lib/images';

export const metadata: Metadata = { title: 'Design system', robots: { index: false, follow: false } };

const swatches: Array<[string, string]> = [
  ['cream (page)', 'bg-cream border border-line'],
  ['paper (white)', 'bg-paper border border-line'],
  ['blush-50', 'bg-blush-50'],
  ['blush-100', 'bg-blush-100'],
  ['blush-200', 'bg-blush-200'],
  ['blush-300', 'bg-blush-300'],
  ['blush-400', 'bg-blush-400'],
  ['cocoa-300', 'bg-cocoa-300'],
  ['cocoa-500 (italic accent)', 'bg-cocoa-500'],
  ['cocoa-600', 'bg-cocoa-600'],
  ['cocoa-700', 'bg-cocoa-700'],
  ['cocoa-900 (text)', 'bg-cocoa-900'],
];

/** Visual reference for the design tokens and components. Development only: 404 in production. */
export default function DesignSystemPage() {
  if (process.env.NODE_ENV === 'production') notFound();
  return (
    <>
      <Container className="space-y-16 py-section">
        <header>
          <Eyebrow className="mb-5">Development reference</Eyebrow>
          <h1 className="text-display">Design system</h1>
        </header>

        <section aria-labelledby="ds-colour">
          <h2 id="ds-colour" className="text-subheading">Colour</h2>
          <ul className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-4 lg:grid-cols-6">
            {swatches.map(([name, cls]) => (
              <li key={name}>
                <div className={`h-20 rounded-tile ${cls}`} />
                <p className="mt-2 text-sm text-muted">{name}</p>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="ds-type">
          <h2 id="ds-type" className="text-subheading">Typography: Playfair Display and Inter</h2>
          <div className="mt-6 space-y-5">
            <p className="font-display text-display">Display <em className="text-cocoa-500">italic</em></p>
            <p className="font-display text-heading">Heading</p>
            <p className="font-display text-subheading">Subheading</p>
            <Eyebrow index="01">Eyebrow</Eyebrow>
            <p className="text-lead">Lead text. The quick brown fox jumps over the lazy dog.</p>
            <p>Body text. The quick brown fox jumps over the lazy dog.</p>
            <p className="text-sm text-muted">Small, muted text.</p>
          </div>
        </section>

        <section aria-labelledby="ds-buttons">
          <h2 id="ds-buttons" className="text-subheading">Buttons (navigation links only)</h2>
          <div className="mt-6 flex flex-wrap items-center gap-4">
            <Button href="/">Primary</Button>
            <Button href="/" variant="secondary">Secondary</Button>
                        <span className="bg-cocoa-900 p-3"><Button href="/" variant="light">Light</Button></span>
            <Button href="/" size="sm">Small</Button>
            <Button disabled arrow={false}>Disabled control</Button>
          </div>
        </section>

        <section aria-labelledby="ds-select">
          <h2 id="ds-select" className="text-subheading">Select (custom list)</h2>
          <div className="mt-6 grid max-w-xl gap-6 sm:grid-cols-2">
            <div>
              <label htmlFor="ds-select-a" className="text-xs font-medium text-cocoa-700">Default</label>
              <Select
                id="ds-select-a"
                name="example"
                className="mt-1"
                options={[
                  { value: '', label: 'All' },
                  { value: 'one', label: 'Option one', hint: 'With a second line' },
                  { value: 'two', label: 'Option two' },
                  { value: 'off', label: 'Unavailable option', disabled: true },
                ]}
              />
            </div>
            <div>
              <label htmlFor="ds-select-b" className="text-xs font-medium text-cocoa-700">Invalid</label>
              <Select id="ds-select-b" name="example2" className="mt-1" invalid placeholder="Choose one" defaultValue="none" options={[{ value: 'a', label: 'A' }, { value: 'b', label: 'B' }]} />
            </div>
          </div>
        </section>

        <section aria-labelledby="ds-surfaces">
          <h2 id="ds-surfaces" className="text-subheading">Card and photo</h2>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            <Card><p>Card content</p></Card>
            <Photo image={images.hero} sizes="50vw" className="aspect-4/3 rounded-t-[10rem] rounded-b-photo" />
          </div>
        </section>

        <section aria-labelledby="ds-breakpoints">
          <h2 id="ds-breakpoints" className="text-subheading">Breakpoints</h2>
          <p className="mt-4 text-muted">
            Current: <span className="md:hidden">mobile (below 768px)</span>
            <span className="hidden md:inline lg:hidden">tablet (768px to 1023px)</span>
            <span className="hidden lg:inline">desktop (1024px and above)</span>
          </p>
        </section>
      </Container>
    </>
  );
}
