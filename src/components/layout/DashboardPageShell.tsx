'use client';

import type { ReactNode } from 'react';
import { DashboardBreadcrumb } from '@/components/layout/DashboardBreadcrumb';
import { cn } from '@/lib/utils';

interface DashboardPageShellProps {
  title: string;
  description?: string;
  breadcrumbs?: string[];
  headerAfter?: ReactNode;
  children: ReactNode;
  maxWidth?: string;
  contentClassName?: string;
}

export function DashboardPageShell({
  title,
  description,
  breadcrumbs,
  headerAfter,
  children,
  maxWidth = 'max-w-5xl',
  contentClassName,
}: DashboardPageShellProps) {
  return (
    <div className="-m-6 min-h-[calc(100vh-3.5rem)] bg-gray-50">
      <section className="bg-blue-50 px-6 pb-16 pt-8">
        <div className={cn('mx-auto', maxWidth)}>
          <div className="mb-7">
            <h1 className="mb-2 text-2xl font-bold text-gray-900">{title}</h1>
            {breadcrumbs && <DashboardBreadcrumb items={breadcrumbs} />}
            {description && (
              <p className={cn('text-sm text-gray-600', breadcrumbs && 'mt-2')}>
                {description}
              </p>
            )}
          </div>
          {headerAfter}
        </div>
      </section>

      <section className={cn('mx-auto -mt-10 px-6 pb-8', maxWidth, contentClassName)}>
        {children}
      </section>
    </div>
  );
}
