import { studio } from '@/content/studio';
import { Container } from '../ui/container';
import { Copy } from '../ui/copy';

/** A row of four key studio facts under the hero. */
export function InfoStrip() {
  return (
    <section aria-label="Studio facts" className="border-y border-line bg-blush-50">
      <Container>
        <dl className="grid grid-cols-2 lg:grid-cols-4">
          {studio.facts.map((fact, i) => (
            <div key={fact.label} className={['flex flex-col-reverse border-line py-7 lg:py-9', i % 2 === 1 ? 'border-l pl-5 sm:pl-8' : 'pr-5', i >= 2 ? 'border-t lg:border-t-0' : '', i === 2 ? 'lg:border-l lg:pl-8' : ''].join(' ')}>
              <dt className="mt-2 text-eyebrow font-semibold text-cocoa-600 uppercase">{fact.label}</dt>
              <dd className="font-display text-xl text-cocoa-900 sm:text-subheading">
                <Copy value={fact.value} />
              </dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
