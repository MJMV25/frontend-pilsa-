'use client';

import { cn } from '@/lib/utils';

interface AppProgressProps {
  value: number;
  className?: string;
  indicatorClassName?: string;
  showLabel?: boolean;
  label?: string;
}

export function AppProgress({
  value,
  className,
  indicatorClassName,
  showLabel = false,
  label = 'Progreso',
}: AppProgressProps) {
  const normalizedValue = Math.min(Math.max(value, 0), 100);

  return (
    <div className={className}>
      {showLabel && (
        <div className="mb-2 flex items-center justify-between">
          <span className="text-xs font-medium text-gray-500">{label}</span>
          <span className="text-xs font-bold text-gray-700">
            {normalizedValue.toFixed(2)}%
          </span>
        </div>
      )}
      <div className="h-2 w-full overflow-hidden rounded-full bg-gray-100">
        <div
          className={cn(
            'h-full rounded-full transition-all duration-500',
            indicatorClassName
          )}
          style={{
            width: `${normalizedValue}%`,
            background: indicatorClassName
              ? undefined
              : 'linear-gradient(90deg, #E91E8C, #4A154B)',
          }}
        />
      </div>
    </div>
  );
}
