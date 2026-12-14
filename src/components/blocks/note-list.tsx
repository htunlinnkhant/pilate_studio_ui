import type { Copy as CopyValue } from '@/content/types';
import { Copy } from '../ui/copy';

/** Numbered notes (for example "Before your first class" or package terms). */
export function NoteList({ items }: { items: ReadonlyArray<{ topic: string; text: CopyValue }> }) {
  return (
    <ol className="grid gap-px overflow-hidden rounded-card border border-line bg-line sm:grid-cols-2">
      {items.map((item, i) => (
        <li key={item.topic} className="bg-paper p-7 sm:p-9">
          <p className="text-xs text-cocoa-500 tabular-nums">{String(i + 1).padStart(2, '0')}</p>
          <h3 className="mt-4 text-subheading">{item.topic}</h3>
          <p className="mt-3 text-sm">
            <Copy value={item.text} />
          </p>
        </li>
      ))}
    </ol>
  );
}
