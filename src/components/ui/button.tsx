import Link from 'next/link';
import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { cn } from '@/lib/cn';
import type { InternalHref } from '@/lib/links';

type Variant = 'primary' | 'secondary' | 'light';
type Size = 'sm' | 'md';

const base =
  'group inline-flex items-center justify-center gap-3 rounded-control text-[0.6875rem] font-semibold tracking-[0.2em] uppercase transition-colors duration-200 ' +
  'disabled:cursor-not-allowed disabled:opacity-60 motion-reduce:transition-none';
const variants: Record<Variant, string> = {
  primary: 'bg-cocoa-900 text-paper hover:bg-cocoa-700',
  secondary: 'border border-cocoa-300 text-cocoa-900 hover:border-cocoa-900',
  light: 'border border-white/70 text-white hover:bg-white hover:text-cocoa-900',
};
const sizes: Record<Size, string> = {
  sm: 'min-h-9 px-4',
  md: 'min-h-11 px-6',
};

type CommonProps = { variant?: Variant; size?: Size; className?: string; children: ReactNode; arrow?: boolean };
type LinkProps = CommonProps & { href: InternalHref };
type NativeProps = CommonProps & { href?: undefined } & Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'className' | 'children'>;

const Arrow = () => (
  <span aria-hidden="true" className="text-xs transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none">
    &#8599;
  </span>
);

/**
 * Pill button. With `href` it is an in-site navigation link (only internal paths and anchors type-check);
 * without it, a native `<button>` for interface controls. This website has no transactions.
 */
export function Button(props: LinkProps | NativeProps) {
  const { variant = 'primary', size = 'md', className, children, arrow = true } = props;
  const classes = cn(base, variants[variant], sizes[size], className);
  if (props.href !== undefined) {
    return (
      <Link href={props.href} className={classes}>
        {children}
        {arrow ? <Arrow /> : null}
      </Link>
    );
  }
  const { variant: _v, size: _s, className: _c, children: _ch, href: _h, arrow: _a, ...native } = props;
  void [_v, _s, _c, _ch, _h, _a];
  return (
    <button type="button" className={classes} {...native}>
      {children}
    </button>
  );
}
