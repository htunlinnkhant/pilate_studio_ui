import { cn } from '@/lib/cn';

interface EyebrowProps {
  children: string;
  /** Section number shown before the label, for example "01". */
  index?: string;
  onDark?: boolean;
  className?: string;
}

/** Small spaced-out uppercase label above headings, optionally numbered ("01  The studio story"). */
export function Eyebrow({ children, index, onDark = false, className }: EyebrowProps) {
  return (
    <p className={cn('flex items-center gap-4 text-eyebrow font-semibold uppercase', onDark ? 'text-blush-200' : 'text-cocoa-700', className)}>
      {index ? <span className="tabular-nums">{index}</span> : null}
      <span>{children}</span>
    </p>
  );
}
