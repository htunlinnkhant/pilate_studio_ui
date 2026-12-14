import type { InternalHref } from '@/lib/links';

/**
 * Site-wide settings. Only facts the client has given are stated as facts (the studio name). Page content
 * lives in the other files in this folder; anything not yet supplied is a `pending(...)` placeholder.
 */
export const site = {
  name: 'Ellebarre Pilates Studio',
  shortName: 'Ellebarre',
  description: 'Ellebarre Pilates Studio: information about the studio, classes, packages and contact details.',
} as const;

export interface NavItem {
  label: string;
  href: InternalHref;
}

/** Main navigation. One page each (PRD WEB-01 to WEB-04). */
export const navigation: readonly NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Classes', href: '/classes' },
  { label: 'Packages', href: '/packages' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'Contact', href: '/contact' },
];
