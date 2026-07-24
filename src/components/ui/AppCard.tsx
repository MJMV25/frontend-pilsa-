'use client';

import type { ComponentPropsWithoutRef, ElementType, ReactNode } from 'react';
import { cn } from '@/lib/utils';

type AppCardProps<T extends ElementType = 'section'> = {
  as?: T;
  children: ReactNode;
  className?: string;
  padding?: 'sm' | 'md' | 'lg';
  hover?: boolean;
} & Omit<ComponentPropsWithoutRef<T>, 'as' | 'children' | 'className'>;

const paddingClasses = {
  sm: 'p-5',
  md: 'p-6',
  lg: 'p-8',
};

export function AppCard<T extends ElementType = 'section'>({
  as,
  children,
  className,
  padding = 'md',
  hover = false,
  ...props
}: AppCardProps<T>) {
  const Component = as ?? 'section';

  return (
    <Component
      className={cn(
        'rounded-2xl border border-gray-100 bg-white shadow-sm',
        paddingClasses[padding],
        hover && 'transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md',
        className
      )}
      {...props}
    >
      {children}
    </Component>
  );
}
