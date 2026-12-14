import { contact } from '@/content/contact';
import { Copy } from '../ui/copy';

const label = 'text-[0.625rem] font-semibold tracking-[0.22em] text-cocoa-600 uppercase';

/**
 * Contact section body. Left: address, phone and email, opening hours. Right: a pink panel with a drawn
 * street grid (decorative, not a map) and the street label. Everything is plain text (PRD): no form, no
 * click-to-call, no email, messaging or map links.
 */
export function ContactDetails() {
  return (
    <div className="grid overflow-hidden rounded-card border border-line lg:grid-cols-2">
      <div className="bg-paper p-7 sm:p-10">
        <div className="grid gap-10 sm:grid-cols-2">
          <div>
            <h3 className={label + ' font-sans'}>Studio address</h3>
            <address className="mt-4 font-display text-xl leading-snug text-cocoa-900 not-italic sm:text-2xl">
              {contact.addressLines.map((line, i) => (
                <span key={i} className="block">
                  <Copy value={line} />
                </span>
              ))}
            </address>
          </div>
          <div>
            <h3 className={label + ' font-sans'}>Phone and email</h3>
            <p className="mt-4 font-display text-xl text-cocoa-900">
              <Copy value={contact.phone} />
            </p>
            <p className="mt-2 text-sm break-words">
              <Copy value={contact.email} />
            </p>
          </div>
        </div>

        <div className="mt-10 border-t border-line pt-8">
          <h3 className={label + ' font-sans'}>Studio hours</h3>
          <dl className="mt-5 grid gap-x-10 sm:grid-cols-2">
            {contact.hours.map((row) => (
              <div key={row.days} className="border-b border-line py-3">
                <dt className="text-sm font-medium text-cocoa-900">{row.days}</dt>
                <dd className="mt-0.5 text-sm">
                  <Copy value={row.hours} />
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <div className="relative isolate flex min-h-80 flex-col justify-between overflow-hidden bg-blush-300 p-7 sm:p-10">
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 opacity-60 [background-image:linear-gradient(to_right,var(--color-cocoa-300)_1px,transparent_1px),linear-gradient(to_bottom,var(--color-cocoa-300)_1px,transparent_1px)] [background-size:2.75rem_2.75rem]"
        />
        <span aria-hidden="true" className="absolute top-[38%] right-[12%] -z-10 h-px w-40 rotate-[35deg] bg-cocoa-500/70" />
        <span aria-hidden="true" className="absolute top-[45%] left-[20%] -z-10 h-px w-28 -rotate-[40deg] bg-cocoa-500/70" />

        <div>
          <p className={label}>The studio, in the city</p>
          <p className="mt-4 max-w-xs font-display text-2xl leading-snug text-cocoa-900 sm:text-3xl">
            <Copy value={contact.locationLine} />
          </p>
        </div>
        <p className="mt-12 flex items-center gap-4">
          <span aria-hidden="true" className="flex size-10 shrink-0 items-center justify-center rounded-full bg-cocoa-900">
            <span className="size-2.5 rounded-full bg-paper" />
          </span>
          <span className={label + ' text-cocoa-900'}>
            <Copy value={contact.street} />
          </span>
        </p>
      </div>
    </div>
  );
}
