import { faq, faqIntro } from '@/content/faq';
import { Container } from '../ui/container';
import { Copy } from '../ui/copy';
import { Eyebrow } from '../ui/eyebrow';

/**
 * "Good to know": first-visit questions as an accordion. Native <details>/<summary>, so it works without
 * JavaScript and with keyboards and screen readers. Reading only: no form or action.
 */
export function Faq() {
  return (
    <section aria-labelledby="faq-title" className="border-t border-line bg-cream py-section">
      <Container className="grid gap-12 lg:grid-cols-12 lg:gap-10">
        <header className="lg:col-span-4">
          <Eyebrow>Good to know</Eyebrow>
          <h2 id="faq-title" className="mt-5 text-heading">
            The little details
          </h2>
          <p className="mt-5 text-sm">
            <Copy value={faqIntro} />
          </p>
        </header>
        <ul className="border-t border-line lg:col-span-7 lg:col-start-6">
          {faq.map((item, i) => (
            <li key={i} className="border-b border-line">
              <details className="group">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 font-display text-lg text-cocoa-900 [&::-webkit-details-marker]:hidden">
                  <span>
                    <Copy value={item.question} />
                  </span>
                  <span
                    aria-hidden="true"
                    className="flex size-7 shrink-0 items-center justify-center rounded-full border border-line bg-paper font-sans text-sm text-cocoa-700 transition-transform duration-200 group-open:rotate-45 motion-reduce:transition-none"
                  >
                    +
                  </span>
                </summary>
                <p className="max-w-prose pb-6 text-sm">
                  <Copy value={item.answer} />
                </p>
              </details>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
