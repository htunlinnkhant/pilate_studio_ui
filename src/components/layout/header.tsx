import { navigation } from '@/content/site';
import { Button } from '../ui/button';
import { Container } from '../ui/container';
import { MobileNav } from './mobile-nav';
import { NavLink } from './nav-link';
import { Wordmark } from './wordmark';

/** Sticky header: wordmark, centred page links and a "Studio details" pill (a link to the contact page). */
export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-cream/90 backdrop-blur">
      <Container className="relative flex h-header items-center justify-between lg:grid lg:grid-cols-[1fr_auto_1fr]">
        <Wordmark />
        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-9">
            {navigation.map((item) => (
              <li key={item.href}>
                <NavLink
                  href={item.href}
                  className="border-b py-1 text-[0.6875rem] font-semibold tracking-[0.2em] uppercase hover:text-cocoa-900"
                  activeClassName="border-cocoa-900 text-cocoa-900"
                  inactiveClassName="border-transparent text-cocoa-700"
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
        <div className="hidden justify-self-end lg:block">
          <Button href="/contact" size="sm">
            Studio details
          </Button>
        </div>
        <MobileNav items={navigation} />
      </Container>
    </header>
  );
}
