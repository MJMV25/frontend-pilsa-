'use client';

import Link from 'next/link';
import { ChevronRight, type LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

interface SidebarMenuItemProps {
  href: string;
  icon: LucideIcon;
  label: string;
  isActive: boolean;
}

export function SidebarMenuItem({ href, icon: Icon, label, isActive }: SidebarMenuItemProps) {
  return (
    <Link
      href={href}
      className={cn(
        'flex items-center gap-3 rounded-2xl border px-3.5 py-3 text-sm font-semibold shadow-sm transition-all duration-200',
        isActive
          ? 'border-pilsa-blue/20 bg-blue-50 text-pilsa-blue shadow-blue-100/70'
          : 'border-gray-100 bg-white text-gray-600 hover:border-gray-200 hover:bg-gray-50 hover:text-gray-900'
      )}
    >
      <Icon size={17} className="shrink-0" />
      <span className="min-w-0 flex-1 truncate">{label}</span>
      <ChevronRight
        size={16}
        className={cn('shrink-0', isActive ? 'text-pilsa-blue' : 'text-gray-300')}
      />
    </Link>
  );
}
