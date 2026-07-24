'use client';

import { cn } from '@/lib/utils';

interface DataRowProps {
  label: string;
  value: string;
  className?: string;
}

export function DataRow({ label, value, className }: DataRowProps) {
  return (
    <div
      className={cn(
        'grid grid-cols-1 gap-1 border-b border-gray-100 py-4 last:border-b-0 sm:grid-cols-[180px_1fr] sm:items-center',
        className
      )}
    >
      <span className="text-sm font-semibold text-gray-500">{label}</span>
      <span className="text-sm font-bold text-gray-900">{value}</span>
    </div>
  );
}
