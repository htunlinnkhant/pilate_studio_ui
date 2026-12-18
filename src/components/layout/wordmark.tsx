import Link from 'next/link';
import { site } from '@/content/site';
import { cn } from '@/lib/cn';

/** The studio logo file (transparent PNG, 1080×355). */
export const LOGO_SRC = '/images/logo/logo.png';
const LOGO_RATIO = 1080 / 355;

/**
 * The Ellebarre logo, drawn in a brand colour. The PNG is used as a mask, so the same file shows in deep
 * brown on light backgrounds and in cream on dark ones. Announced as the studio name to screen readers.
 */
export function Logo({
  height = 40,
  onDark = false,
  fluid = false,
  colorClass,
  className,
}: {
  height?: number;
  onDark?: boolean;
  /** Fill the width of the parent instead of a fixed height (for the large footer mark). */
  fluid?: boolean;
  /** Override the colour (a Tailwind bg-* class). */
  colorClass?: string;
  className?: string;
}) {
  return (
    <span
      role="img"
      aria-label={site.name}
      className={cn('block shrink-0', colorClass ?? (onDark ? 'bg-blush-300' : 'bg-cocoa-900'), className)}
      style={{
        ...(fluid ? { width: '100%', aspectRatio: `${LOGO_RATIO}` } : { width: Math.round(height * LOGO_RATIO), height }),
        WebkitMaskImage: `url(${LOGO_SRC})`,
        maskImage: `url(${LOGO_SRC})`,
        WebkitMaskSize: 'contain',
        maskSize: 'contain',
        WebkitMaskRepeat: 'no-repeat',
        maskRepeat: 'no-repeat',
        WebkitMaskPosition: 'center',
        maskPosition: 'center',
      }}
    />
  );
}

/** The logo as a link to the home page. */
export function Wordmark({ onDark = false, height = 46 }: { onDark?: boolean; height?: number }) {
  return (
    <Link href="/" aria-label={`${site.name}, home`} className="inline-flex items-center">
      <Logo height={height} onDark={onDark} />
    </Link>
  );
}
