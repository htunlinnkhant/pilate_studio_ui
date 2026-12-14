import { isPending, type Amount, type Copy as CopyValue } from '@/content/types';
import { cn } from '@/lib/cn';

/**
 * Renders studio content. Approved text renders as-is; a pending value renders as a visible, labelled
 * placeholder ("To be supplied: ...") that screen readers also announce.
 */
export function Copy({ value, onDark = false }: { value: CopyValue; onDark?: boolean }) {
  if (!isPending(value)) return <>{value}</>;
  return (
    <span data-placeholder="text" className={cn(onDark ? 'text-blush-100' : 'text-muted')}>
      To be supplied: {value.pending}
    </span>
  );
}

const numberFormat = new Intl.NumberFormat('en-US');

/** Renders a number with an optional unit ("85,000 MMK", "30 days"), or the placeholder. */
export function AmountText({ value, unit, onDark = false }: { value: Amount; unit?: string; onDark?: boolean }) {
  if (isPending(value)) return <Copy value={value} onDark={onDark} />;
  return (
    <>
      {numberFormat.format(value)}
      {unit ? ` ${unit}` : null}
    </>
  );
}
