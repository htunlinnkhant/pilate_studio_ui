import type { ElementType, ReactNode } from 'react';
import { cn } from '@/lib/cn';

interface CardProps {
  as?: ElementType;
  className?: string;
  children: ReactNode;
}

/** A white panel with a pink hairline border. */
export function Card({ as: Tag = 'div', className, children }: CardProps) {
  return <Tag className={cn('rounded-card border border-line bg-paper p-7 sm:p-9', className)}>{children}</Tag>;
}
