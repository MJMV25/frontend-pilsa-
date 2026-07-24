'use client';

import { useState } from 'react';
import { cn } from '@/lib/utils';
import { ListaLecciones } from './ListaLecciones';
import { AsistenteIA } from './AsistenteIA';
import type { Leccion } from '@/lib/types';

interface PanelLateralProps {
  cursoId: string;
  lecciones: Leccion[];
  leccionActivaId?: string;
}

export function PanelLateral({ cursoId, lecciones, leccionActivaId }: PanelLateralProps) {
  const [activeTab, setActiveTab] = useState<'content' | 'ai'>('content');

  return (
    <div className="flex flex-col h-[600px] w-full max-w-sm ml-auto">
      {/* Toggle selector */}
      <div className="flex p-1 bg-white border border-gray-100 rounded-full shadow-sm mb-4 shrink-0">
        <button
          onClick={() => setActiveTab('content')}
          className={cn(
            'flex-1 py-2 px-4 rounded-full text-sm font-semibold transition-all duration-200',
            activeTab === 'content'
              ? 'bg-white text-gray-900 border border-gray-100 shadow-sm'
              : 'text-gray-500 hover:text-gray-900'
          )}
        >
          Course Content
        </button>
        <button
          onClick={() => setActiveTab('ai')}
          className={cn(
            'flex-1 py-2 px-4 rounded-full text-sm font-semibold transition-all duration-200',
            activeTab === 'ai'
              ? 'bg-white text-gray-900 border border-gray-100 shadow-sm'
              : 'text-gray-500 hover:text-gray-900'
          )}
        >
          Asistente de IA
        </button>
      </div>

      {/* Content Area */}
      <div className="flex-1 overflow-hidden min-h-0 relative">
        <div 
          className={cn(
            "absolute inset-0 transition-opacity duration-300",
            activeTab === 'content' ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none"
          )}
        >
          <div className="h-full overflow-y-auto bg-white rounded-2xl border border-gray-100 shadow-sm">
            <ListaLecciones 
              cursoId={cursoId} 
              lecciones={lecciones} 
              leccionActivaId={leccionActivaId} 
            />
          </div>
        </div>

        <div 
          className={cn(
            "absolute inset-0 transition-opacity duration-300",
            activeTab === 'ai' ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none"
          )}
        >
          <AsistenteIA />
        </div>
      </div>
    </div>
  );
}
