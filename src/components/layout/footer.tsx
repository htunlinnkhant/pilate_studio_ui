import Link from 'next/link';
import { navigation, site } from '@/content/site';
import { usingStockPhotos } from '@/lib/images';
import { Container } from '../ui/container';
import { studio } from '@/content/studio';
import { Copy } from '../ui/copy';

const small = 'text-[0.625rem] font-semibold tracking-[0.22em] uppercase';

/**
 * Footer: a two-line closing statement (second line italic pink) with the page links, the studio name set
 * very large, and the legal line. No external, phone, email or messaging links (PRD).
 */
export function Footer() {
  return (
    <footer className="bg-cocoa-900 text-blush-100">
      <Container className="pt-16 md:pt-20">
        <div className="flex flex-col gap-10 border-b border-white/10 pb-12 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={small + ' text-blush-200'}>{site.name}</p>
            <p className="mt-5 font-display text-3xl leading-tight text-paper md:text-4xl">
              <Copy value={studio.footer.line1} onDark />
              <em className="block text-blush-300">
                <Copy value={studio.footer.line2} onDark />
              </em>
            </p>
          </div>
          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-8 gap-y-3">
              {navigation.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={small + ' text-blush-100 hover:text-paper'}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <p aria-hidden="true" className="overflow-hidden pt-10 text-center font-display text-[clamp(4rem,17vw,16.5rem)] leading-[0.82] tracking-[-0.02em] whitespace-nowrap text-cocoa-700 uppercase">
          {site.shortName}
        </p>

        <div className={'flex flex-col gap-3 py-8 text-blush-200 md:flex-row md:items-center md:justify-between ' + small}>
          <p>
            &copy; {new Date().getFullYear()} {site.name}
          </p>
          {usingStockPhotos ? <p className="normal-case tracking-normal font-normal">Temporary stock photos: Wikimedia Commons (credits in /images/stock/CREDITS.md)</p> : null}
          <p>
            <Copy value={studio.footer.brandLine} onDark />
          </p>
        </div>
      </Container>
    </footer>
  );
}
