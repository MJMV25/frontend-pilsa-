'use client';

import { CheckSquare, Square, ChevronDown } from 'lucide-react';
import type { Leccion } from '@/lib/types';
import { cn } from '@/lib/utils';
import { useRouter } from 'next/navigation';

interface ListaLeccionesProps {
  cursoId: string;
  lecciones: Leccion[];
  leccionActivaId?: string;
}

export function ListaLecciones({ cursoId, lecciones, leccionActivaId }: ListaLeccionesProps) {
  const router = useRouter();

  return (
    <div className="space-y-1 p-2">
      {lecciones.map((leccion) => {
        const isActive = leccion.id === leccionActivaId;
        const hasResources = leccion.archivosAdjuntos && leccion.archivosAdjuntos.length > 0;

        return (
          <div
            key={leccion.id}
            onClick={() => router.push(`/curso/${cursoId}/leccion/${leccion.id}`)}
            className={cn(
              'flex items-center gap-3 p-3 rounded-lg border cursor-pointer transition-all',
              isActive
                ? 'border-pilsa-blue bg-blue-50/50 shadow-sm'
                : 'border-transparent hover:bg-gray-50'
            )}
          >
            <div className="flex-shrink-0">
              {leccion.completada ? (
                <CheckSquare size={16} className="text-gray-500" />
              ) : (
                <Square size={16} className="text-gray-300" />
              )}
            </div>

            <div className="flex-1 min-w-0">
              <p className={cn(
                'text-sm leading-tight line-clamp-1',
                isActive ? 'font-semibold text-gray-900' : 'text-gray-700'
              )}>
                {leccion.orden}. {leccion.titulo}
              </p>
            </div>

            <span className="text-xs text-gray-400 whitespace-nowrap flex-shrink-0">
              {leccion.duracion}
            </span>

            {hasResources && (
              <button 
                onClick={(e) => e.stopPropagation()}
                className="flex items-center gap-1 text-[10px] uppercase tracking-wider font-semibold text-gray-500 hover:text-gray-900 border border-gray-200 rounded px-1.5 py-0.5 ml-1 flex-shrink-0"
              >
                Recursos
                <ChevronDown size={10} />
              </button>
            )}
          </div>
        );
      })}
    </div>
  );
}
