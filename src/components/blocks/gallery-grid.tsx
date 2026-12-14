import { gallery } from '@/content/gallery';
import { Photo } from '../ui/photo';

// Mosaic for up to 7 photos: one large, four small (two full rows), then two wide. Layout only.
const spans = ['md:col-span-2 md:row-span-2', '', '', '', '', 'md:col-span-2', 'md:col-span-2'];

/** Gallery mosaic. Photos beyond the seventh continue in the regular grid. */
export function GalleryGrid({ count = 5 }: { count?: number }) {
  return (
    <ul className="grid auto-rows-[13rem] grid-cols-2 gap-3 sm:auto-rows-[14rem] md:grid-cols-4 md:gap-4 lg:auto-rows-[16rem]">
      {gallery.slice(0, count).map(({ image }, i) => (
        <li key={i} className={i === 0 ? 'col-span-2 row-span-2 md:col-span-2' : (spans[i] ?? '')}>
          <figure className="group relative size-full overflow-hidden rounded-card">
            <Photo image={image} sizes="(min-width: 768px) 50vw, 100vw" className="absolute inset-0 transition-transform duration-700 group-hover:scale-105 motion-reduce:transition-none" />
          </figure>
        </li>
      ))}
    </ul>
  );
}
