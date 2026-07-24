'use client';

import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface PillButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: 'primary' | 'outline';
}

export function PillButton({
  children,
  className,
  variant = 'primary',
  type = 'button',
  ...props
}: PillButtonProps) {
  return (
    <button
      type={type}
      className={cn(
        'inline-flex items-center justify-center gap-2 rounded-full px-6 py-2.5 text-sm font-semibold shadow-sm transition-colors disabled:pointer-events-none disabled:opacity-50',
        variant === 'primary'
          ? 'bg-gray-900 text-white hover:bg-gray-800'
          : 'border border-gray-200 bg-white text-gray-700 hover:bg-gray-50',
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}
