'use client';

import { usePathname, useRouter } from 'next/navigation';
import { Home, LogOut, Route, User } from 'lucide-react';
import { PilsaLogo } from './PilsaLogo';
import { SidebarMenuItem } from './SidebarMenuItem';
import { useAuthStore } from '@/store/auth.store';

const navItems = [
  { href: '/inicio', icon: Home, label: 'Inicio' },
  { href: '/mi-recorrido', icon: Route, label: 'Mi Recorrido' },
  { href: '/mi-perfil', icon: User, label: 'Mi Perfil' },
];

export function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const { logout } = useAuthStore();

  const handleLogout = () => {
    logout();
    router.push('/login');
  };

  return (
    <aside className="fixed left-0 top-0 z-30 flex h-screen w-[220px] flex-col border-r border-gray-100 bg-gray-50 shadow-sm">
      <div className="px-6 py-6">
        <PilsaLogo size="sm" />
      </div>

      <nav className="flex-1 px-4">
        <h2 className="mb-3 px-1 text-xs font-bold uppercase tracking-wide text-gray-400">
          Menú
        </h2>
        <div className="space-y-3">
        {navItems.map(({ href, icon, label }) => (
          <SidebarMenuItem
            key={href}
            href={href}
            icon={icon}
            label={label}
            isActive={pathname === href || pathname.startsWith(`${href}/`)}
          />
        ))}
        </div>
      </nav>

      <div className="px-4 pb-6">
        <button
          type="button"
          onClick={handleLogout}
          className="flex w-full items-center gap-3 rounded-2xl border border-red-100 bg-white px-3.5 py-3 text-sm font-semibold text-red-500 shadow-sm transition-all duration-200 hover:bg-red-50"
        >
          <LogOut size={17} />
          <span className="flex-1 text-left">Cerrar Sesión</span>
        </button>
      </div>
    </aside>
  );
}
