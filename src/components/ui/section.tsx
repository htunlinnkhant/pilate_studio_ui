import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';
import { Container } from './container';
import { Eyebrow } from './eyebrow';

type Tone = 'cream' | 'white' | 'blush';

const tones: Record<Tone, string> = {
  cream: 'bg-cream',
  white: 'bg-paper',
  blush: 'bg-blush-50',
};

interface BandProps {
  id?: string;
  'aria-labelledby'?: string;
  'aria-label'?: string;
  tone?: Tone;
  className?: string;
  children: ReactNode;
}

/** A full-width band with the site's vertical rhythm and content width, separated by a hairline. */
export function Band({ tone = 'cream', className, children, ...rest }: BandProps) {
  return (
    <section className={cn('border-t border-line py-section', tones[tone], className)} {...rest}>
      <Container>{children}</Container>
    </section>
  );
}

interface SectionProps {
  id: string;
  index?: string;
  eyebrow: string;
  title: string;
  intro?: ReactNode;
  tone?: Tone;
  children?: ReactNode;
}

/**
 * The editorial section header used on every page: numbered label on the left, heading and intro on the
 * right (stacked on phones), content below. The heading labels the region.
 */
export function Section({ id, index, eyebrow, title, intro, tone = 'cream', children }: SectionProps) {
  const headingId = `${id}-title`;
  return (
    <Band id={id} aria-labelledby={headingId} tone={tone}>
      <header className="grid gap-6 lg:grid-cols-12 lg:gap-10">
        <Eyebrow index={index} className="lg:col-span-4 lg:pt-4">
          {eyebrow}
        </Eyebrow>
        <div className="lg:col-span-8">
          <h2 id={headingId} className="text-heading">
            {title}
          </h2>
          {intro ? <div className="mt-6 max-w-prose text-lead text-muted">{intro}</div> : null}
        </div>
      </header>
      {children ? <div className="mt-14 md:mt-16">{children}</div> : null}
    </Band>
  );
}
