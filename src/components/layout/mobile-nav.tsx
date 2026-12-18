'use client';

import Link from 'next/link';
import { useEffect, useId, useRef, useState } from 'react';
import type { NavItem } from '@/content/site';
import { NavLink } from './nav-link';

/** Menu below the desktop size. Escape closes it and returns focus to the toggle. */
export function MobileNav({ items }: { items: readonly NavItem[] }) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        toggle.current?.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <div className="lg:hidden">
      <button
        ref={toggle}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((v) => !v)}
        className="inline-flex min-h-10 items-center gap-3 rounded-control border border-black/15 bg-paper/70 px-4 text-[0.6875rem] font-semibold tracking-[0.2em] text-cocoa-900 uppercase"
      >
        <span aria-hidden="true" className="flex w-4 flex-col gap-1">
          <span className="h-px bg-current" />
          <span className="h-px bg-current" />
        </span>
        {open ? 'Close' : 'Menu'}
        <span className="sr-only"> navigation</span>
      </button>
      <nav id={panelId} aria-label="Main" hidden={!open} className="absolute inset-x-0 top-full border-b border-black/10 bg-blush-300 px-gutter pt-2 pb-8 shadow-soft">
        <ul>
          {items.map((item, i) => (
            <li key={item.href} className="border-b border-black/10">
              <NavLink href={item.href} onClick={() => setOpen(false)} className="flex items-baseline gap-4 py-4 font-display text-3xl" activeClassName="italic text-cocoa-500" inactiveClassName="text-cocoa-900">
                <span aria-hidden="true" className="font-sans text-xs text-cocoa-500 tabular-nums">
                  {String(i + 1).padStart(2, '0')}
                </span>
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>
        <Link href="/contact" onClick={() => setOpen(false)} className="mt-6 inline-flex min-h-11 items-center rounded-control bg-cocoa-900 px-6 text-[0.6875rem] font-semibold tracking-[0.2em] text-paper uppercase">
          Studio details
        </Link>
      </nav>
    </div>
  );
}
