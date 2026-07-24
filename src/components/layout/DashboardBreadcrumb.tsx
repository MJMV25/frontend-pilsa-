'use client';

interface DashboardBreadcrumbProps {
  items: string[];
}

export function DashboardBreadcrumb({ items }: DashboardBreadcrumbProps) {
  if (items.length === 0) return null;

  return (
    <div className="mt-1 flex flex-wrap items-center gap-1 text-xs font-medium text-gray-500">
      {items.map((item, index) => (
        <span key={`${item}-${index}`} className="flex items-center gap-1">
          {index > 0 && <span className="text-gray-400">/</span>}
          <span className={index === items.length - 1 ? 'text-gray-600' : undefined}>
            {item}
          </span>
        </span>
      ))}
    </div>
  );
}
