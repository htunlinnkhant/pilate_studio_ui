import Link from 'next/link';
import { site } from '@/content/site';
import { cn } from '@/lib/cn';

/**
 * Monogram and wordmark. The client's logo is not supplied yet; swap this component's body for the logo
 * image (with the studio name as its alt text) when it arrives.
 */
export function Wordmark({ onDark = false }: { onDark?: boolean }) {
  return (
    <Link href="/" aria-label={`${site.name}, home`} className={cn('inline-flex items-center gap-3', onDark ? 'text-paper' : 'text-cocoa-900')}>
      <span aria-hidden="true" className={cn('flex size-9 items-center justify-center rounded-full border font-display text-lg italic', onDark ? 'border-white/40' : 'border-line bg-paper')}>
        e
      </span>
      <span className="text-xs font-semibold tracking-[0.3em] uppercase">{site.shortName}</span>
    </Link>
  );
}
