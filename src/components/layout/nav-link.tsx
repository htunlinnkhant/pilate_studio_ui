'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';
import type { InternalHref } from '@/lib/links';

/** A navigation link that marks the current page (`aria-current="page"` plus a visible style). */
export function NavLink({
  href,
  className,
  activeClassName,
  inactiveClassName,
  exact = false,
  onClick,
  children,
}: {
  href: InternalHref;
  className?: string;
  /** Classes for the current page only. Put colour classes here and in `inactiveClassName`, never in both lists. */
  activeClassName?: string;
  inactiveClassName?: string;
  /** Match the path exactly (for section roots). `/` is always exact. */
  exact?: boolean;
  onClick?: () => void;
  children: ReactNode;
}) {
  const pathname = usePathname();
  const active = href === '/' || exact ? pathname === href : pathname === href || pathname.startsWith(`${href}/`);
  return (
    <Link href={href} onClick={onClick} aria-current={active ? 'page' : undefined} className={cn(className, active ? activeClassName : inactiveClassName)}>
      {children}
    </Link>
  );
}
