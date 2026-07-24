'use client';

import { Sidebar } from '@/components/layout/Sidebar';
import { Topbar } from '@/components/layout/Topbar';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { usePathname } from 'next/navigation';
import { useMemo } from 'react';

function getBreadcrumbs(pathname: string): { label: string; href?: string }[] {
  const segments = pathname.split('/').filter(Boolean);
  const crumbs: { label: string; href?: string }[] = [{ label: 'Inicio', href: '/inicio' }];

  const labels: Record<string, string> = {
    'mi-recorrido': 'Mi Recorrido',
    'mi-perfil': 'Mi Perfil',
    curso: 'Curso',
    leccion: 'Lección',
  };

  segments.forEach((seg) => {
    if (seg !== 'inicio' && labels[seg]) {
      crumbs.push({
        label: labels[seg],
      });
    }
  });

  return crumbs;
}

function DashboardContent({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const breadcrumbs = useMemo(() => getBreadcrumbs(pathname), [pathname]);
  const isLeccionPage = pathname.includes('/leccion/');

  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar />
      <div className="ml-[220px] flex min-h-screen flex-col">
        <Topbar
          showBack={isLeccionPage}
          backHref={isLeccionPage ? pathname.split('/leccion/')[0] : undefined}
          breadcrumbs={breadcrumbs}
        />
        <main className="flex-1 p-6">{children}</main>
      </div>
    </div>
  );
}

const queryClient = new QueryClient({
  defaultOptions: {
    queries: { staleTime: 1000 * 60 * 5, retry: 1 },
  },
});

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <QueryClientProvider client={queryClient}>
      <DashboardContent>{children}</DashboardContent>
    </QueryClientProvider>
  );
}
