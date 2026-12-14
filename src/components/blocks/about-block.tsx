import { studio } from '@/content/studio';
import { images } from '@/lib/images';
import { Copy } from '../ui/copy';
import { Photo } from '../ui/photo';

/**
 * The studio story and brand identity: a photo with a rounded corner and an offset outline frame, the
 * founder quote with the story, then three numbered principles.
 */
export function AboutBlock({ showPrinciples = true }: { showPrinciples?: boolean }) {
  return (
    <>
      <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
        <figure className="relative lg:col-span-6">
          <div aria-hidden="true" className="absolute -bottom-6 -left-6 hidden h-2/5 w-1/4 border border-cocoa-300 sm:block" />
          <Photo image={images.aboutMain} sizes="(min-width: 1024px) 45vw, 95vw" focus="55% 50%" className="relative aspect-6/5 w-full rounded-tl-photo rounded-tr-[5rem] rounded-b-photo" />
        </figure>
        <div className="lg:col-span-5 lg:col-start-8">
          <blockquote className="font-display text-subheading text-cocoa-900">
            <Copy value={studio.founder.quote} />
          </blockquote>
          {studio.story.paragraphs.map((paragraph, i) => (
            <p key={i} className="mt-6">
              <Copy value={paragraph} />
            </p>
          ))}
          <p className="mt-6 flex flex-wrap items-center gap-4">
            <span className="font-display text-lg text-cocoa-900 italic">
              <Copy value={studio.founder.name} />
            </span>
            <span aria-hidden="true" className="h-px w-10 bg-cocoa-300" />
            <span className="text-eyebrow font-semibold text-cocoa-600 uppercase">
              <Copy value={studio.founder.role} />
            </span>
          </p>
        </div>
      </div>

      {showPrinciples ? (
        <ul className="mt-20 grid border-y border-line md:grid-cols-3">
          {studio.principles.map((principle, i) => (
            <li key={i} className={i === 0 ? 'py-9 md:pr-8' : 'border-t border-line py-9 md:border-t-0 md:border-l md:px-8'}>
              <p className="text-xs text-cocoa-500 tabular-nums">{String(i + 1).padStart(2, '0')}</p>
              <h3 className="mt-5 text-subheading">
                <Copy value={principle.title} />
              </h3>
              <p className="mt-3 text-sm">
                <Copy value={principle.text} />
              </p>
            </li>
          ))}
        </ul>
      ) : null}
    </>
  );
}
