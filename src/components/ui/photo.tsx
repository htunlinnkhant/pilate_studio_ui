import Image from 'next/image';
import { cn } from '@/lib/cn';
import type { Img } from '@/lib/images';

interface PhotoProps {
  image: Img;
  /** Responsive `sizes` hint so phones do not download desktop-sized files. */
  sizes: string;
  /** Frame classes: aspect ratio, width, position. */
  className?: string;
  /** Above-the-fold (LCP) image: load eagerly with high fetch priority (Next 16 replaces `priority`). */
  priority?: boolean;
  /** Focal point, as CSS object-position (e.g. "70% 40%"). */
  focus?: string;
}

/** A cropped photo filling its frame. */
export function Photo({ image, sizes, className, priority, focus }: PhotoProps) {
  // The frame must be positioned for `fill`; keep the caller's `absolute` instead of overriding it.
  const positioned = /(^|\s)(absolute|fixed|sticky)(\s|$)/.test(className ?? '');
  return (
    <div className={cn(!positioned && 'relative', 'overflow-hidden bg-blush-100', className)}>
      <Image src={image.src} alt={image.alt} fill sizes={sizes} {...(priority ? { loading: 'eager' as const, fetchPriority: 'high' as const } : {})} className="object-cover" style={focus ? { objectPosition: focus } : undefined} />
    </div>
  );
}
