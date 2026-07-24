'use client';

import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { AppCard } from '@/components/ui/AppCard';

interface EmptyStateProps {
  title: string;
  description?: string;
  icon?: ReactNode;
  action?: ReactNode;
  className?: string;
}

export function EmptyState({ title, description, icon, action, className }: EmptyStateProps) {
  return (
    <AppCard
      className={cn(
        'flex flex-col items-center justify-center py-12 text-center',
        className
      )}
    >
      {icon && (
        <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-gray-50 text-gray-400">
          {icon}
        </div>
      )}
      <h3 className="mb-2 text-lg font-medium text-gray-900">{title}</h3>
      {description && <p className="max-w-md text-gray-500">{description}</p>}
      {action && <div className="mt-6">{action}</div>}
    </AppCard>
  );
}
