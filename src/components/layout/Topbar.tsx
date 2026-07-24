'use client';

import { useRouter } from 'next/navigation';
import { Bell, ChevronDown, ArrowLeft } from 'lucide-react';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useAuthStore } from '@/store/auth.store';

interface TopbarProps {
  showBack?: boolean;
  backHref?: string;
  breadcrumbs?: { label: string; href?: string }[];
}

export function Topbar({ showBack, backHref, breadcrumbs }: TopbarProps) {
  const router = useRouter();
  const { usuario, logout } = useAuthStore();

  const initials = usuario
    ? `${usuario.nombre[0]}${usuario.apellido[0]}`.toUpperCase()
    : 'MA';

  const handleLogout = () => {
    logout();
    router.push('/login');
  };

  return (
    <header className="h-14 flex items-center justify-between px-6 bg-white border-b border-gray-100 sticky top-0 z-20">
      {/* Left: back button or breadcrumbs */}
      <div className="flex items-center gap-3 text-sm text-gray-500">
        {showBack && backHref && (
          <button
            onClick={() => router.push(backHref)}
            className="flex items-center gap-1 hover:text-gray-900 transition-colors"
          >
            <ArrowLeft size={16} />
          </button>
        )}
        {breadcrumbs && (
          <nav className="flex items-center gap-1">
            {breadcrumbs.map((crumb, i) => (
              <span key={i} className="flex items-center gap-1">
                {i > 0 && <span className="text-gray-300">/</span>}
                {crumb.href ? (
                  <button
                    onClick={() => router.push(crumb.href!)}
                    className="hover:text-gray-900 transition-colors"
                  >
                    {crumb.label}
                  </button>
                ) : (
                  <span className="text-gray-900 font-medium">{crumb.label}</span>
                )}
              </span>
            ))}
          </nav>
        )}
      </div>

      {/* Right: notifications + avatar */}
      <div className="flex items-center gap-3">
        <button className="relative p-2 rounded-full hover:bg-gray-50 transition-colors">
          <Bell size={18} className="text-gray-600" />
          <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
        </button>

        <DropdownMenu>
          <DropdownMenuTrigger className="flex items-center gap-2 hover:opacity-80 transition-opacity cursor-pointer outline-none border-none bg-transparent">
            <Avatar className="w-8 h-8">
              <AvatarFallback className="bg-gray-800 text-white text-xs font-bold">
                {initials}
              </AvatarFallback>
            </Avatar>
            <ChevronDown size={14} className="text-gray-500" />
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-48">
            <DropdownMenuItem onClick={() => router.push('/mi-perfil')}>
              Mi Perfil
            </DropdownMenuItem>
            <DropdownMenuItem onClick={handleLogout} className="text-red-500">
              Cerrar Sesión
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
