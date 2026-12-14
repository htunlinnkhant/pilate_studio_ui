import { CURRENCY, packages, packagesNotice } from '@/content/packages';
import { isPending } from '@/content/types';
import { cn } from '@/lib/cn';
import { AmountText, Copy } from '../ui/copy';

/**
 * Package information cards: name, price, credits, validity (PRD WEB-03). Information only: there is no
 * purchase, checkout or enquiry action on the website.
 */
export function PackagesGrid({ headingAs: H = 'h3' }: { headingAs?: 'h2' | 'h3' }) {
  return (
    <>
      <ul className={cn('grid gap-4', packages.length >= 3 ? 'md:grid-cols-2 lg:grid-cols-3' : 'md:grid-cols-2')}>
        {packages.map((pkg, i) => (
          <li key={i}>
            <article className={cn('flex h-full flex-col rounded-card border border-line p-7 sm:p-9', i % 3 === 1 ? 'bg-blush-50' : 'bg-paper')}>
              <p className="text-eyebrow font-semibold text-cocoa-600 uppercase">Package {String(i + 1).padStart(2, '0')}</p>
              <H className="mt-8 text-subheading">
                <Copy value={pkg.name} />
              </H>
              <p className={cn('mt-6 font-display text-cocoa-900', isPending(pkg.price) ? 'text-xl' : 'text-3xl sm:text-4xl')}>
                <span className="sr-only">Price: </span>
                <AmountText value={pkg.price} unit={CURRENCY} />
              </p>
              <div className="mt-8 border-t border-line pt-6">
                <p className="text-eyebrow font-semibold text-cocoa-600 uppercase">Includes</p>
                <dl className="mt-4 space-y-2.5 text-sm">
                  <div className="flex items-start gap-3">
                    <span aria-hidden="true" className="text-cocoa-500">
                      &#10003;
                    </span>
                    <dt>Credits:</dt>
                    <dd>
                      <AmountText value={pkg.credits} />
                    </dd>
                  </div>
                  <div className="flex items-start gap-3">
                    <span aria-hidden="true" className="text-cocoa-500">
                      &#10003;
                    </span>
                    <dt>Validity:</dt>
                    <dd>
                      <AmountText value={pkg.validityDays} unit="days" />
                    </dd>
                  </div>
                </dl>
              </div>
            </article>
          </li>
        ))}
      </ul>
      <p className="mt-6 border-l-2 border-blush-400 pl-4 text-xs text-muted">{packagesNotice}</p>
    </>
  );
}
