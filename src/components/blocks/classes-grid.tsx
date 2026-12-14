import { classes } from '@/content/classes';
import { cn } from '@/lib/cn';
import { Copy } from '../ui/copy';

// Tints step from light to deeper pink across the cards, repeating for longer lists.
const tints = ['bg-blush-50', 'bg-blush-100', 'bg-blush-100', 'bg-blush-200'];

/** Class types and services as tinted cards: index and category, name, description, details. */
export function ClassesGrid({ headingAs: H = 'h3', limit }: { headingAs?: 'h2' | 'h3'; limit?: number }) {
  const list = limit ? classes.slice(0, limit) : classes;
  return (
    <ul className="grid gap-4 md:grid-cols-2">
      {list.map((item, i) => (
        <li key={i}>
          <article className={cn('flex h-full flex-col rounded-card border border-line p-7 sm:p-9', tints[i % tints.length])}>
            <p className="text-xs text-cocoa-500 tabular-nums">
              {String(i + 1).padStart(2, '0')} / <Copy value={item.category} />
            </p>
            <H className="mt-10 text-subheading">
              <Copy value={item.name} />
            </H>
            <p className="mt-3 max-w-md text-sm">
              <Copy value={item.description} />
            </p>
            <div aria-hidden="true" className="flex-1" />
            <dl className="mt-10 grid gap-4 border-t border-cocoa-300/40 pt-5 sm:grid-cols-3">
              {(
                [
                  ['Duration', item.duration],
                  ['Level', item.level],
                  ['Focus', item.focus],
                ] as const
              ).map(([term, value]) => (
                <div key={term}>
                  <dt className="text-[0.625rem] font-semibold tracking-[0.2em] text-cocoa-600 uppercase">{term}</dt>
                  <dd className="mt-1 text-sm">
                    <Copy value={value} />
                  </dd>
                </div>
              ))}
            </dl>
          </article>
        </li>
      ))}
    </ul>
  );
}
