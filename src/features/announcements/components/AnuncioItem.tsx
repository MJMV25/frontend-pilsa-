'use client';

import { formatDistanceToNow } from 'date-fns';
import { es } from 'date-fns/locale';
import { Bell } from 'lucide-react';
import type { Anuncio } from '@/lib/types';
import { cn } from '@/lib/utils';

interface AnuncioItemProps {
  anuncio: Anuncio;
}

export function AnuncioItem({ anuncio }: AnuncioItemProps) {
  const isNuevo = anuncio.estado === 'nuevo';

  return (
    <div
      className={cn(
        'p-5 rounded-2xl border transition-all duration-200',
        isNuevo
          ? 'bg-blue-50/50 border-blue-100 shadow-sm'
          : 'bg-white border-gray-100 hover:border-gray-200'
      )}
    >
      <div className="flex gap-4">
        <div className="mt-1 flex-shrink-0">
          <div
            className={cn(
              'w-10 h-10 rounded-full flex items-center justify-center',
              isNuevo ? 'bg-blue-100 text-blue-600' : 'bg-gray-100 text-gray-500'
            )}
          >
            <Bell size={18} />
          </div>
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-4 mb-1">
            <h4
              className={cn(
                'font-semibold text-sm line-clamp-1',
                isNuevo ? 'text-gray-900' : 'text-gray-700'
              )}
            >
              {anuncio.titulo}
            </h4>
            <span className="text-xs text-gray-400 whitespace-nowrap">
              {formatDistanceToNow(new Date(anuncio.fecha), {
                addSuffix: true,
                locale: es,
              })}
            </span>
          </div>
          <p className="text-sm text-gray-600 line-clamp-2 leading-relaxed">
            {anuncio.contenido}
          </p>
        </div>
      </div>
    </div>
  );
}
