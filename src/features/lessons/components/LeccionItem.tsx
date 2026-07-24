'use client';

import { useRouter } from 'next/navigation';
import { Play, Monitor, Database, Sparkles, BarChart, FileSpreadsheet } from 'lucide-react';
import type { Leccion } from '@/lib/types';
import { cn } from '@/lib/utils';
import Image from 'next/image';

interface LeccionItemProps {
  leccion: Leccion;
  cursoId: string;
  isNextPending?: boolean;
}

export function LeccionItem({ leccion, cursoId, isNextPending = false }: LeccionItemProps) {
  const router = useRouter();

  // Fallback icon based on order
  const getIcon = (orden: number) => {
    const icons = [Monitor, Sparkles, Database, FileSpreadsheet, BarChart];
    const Icon = icons[orden % icons.length];
    return <Icon className="mb-2 opacity-60" size={28} />;
  };

  const getBgColor = (orden: number) => {
    const bgs = ['bg-blue-50 text-blue-600', 'bg-purple-50 text-purple-600', 'bg-pink-50 text-pink-600', 'bg-emerald-50 text-emerald-600', 'bg-yellow-50 text-yellow-600'];
    return bgs[orden % bgs.length];
  };

  return (
    <div
      className={cn(
        'flex flex-col sm:flex-row items-center gap-6 p-4 rounded-xl border border-gray-100 bg-white hover:border-gray-200 hover:shadow-sm transition-all duration-200 cursor-pointer group'
      )}
      onClick={() => router.push(`/curso/${cursoId}/leccion/${leccion.id}`)}
    >
      {/* Thumbnail */}
      <div className="w-full sm:w-48 h-32 shrink-0 relative rounded-lg overflow-hidden border border-gray-100">
        {leccion.thumbnail ? (
          <Image
            src={leccion.thumbnail}
            alt={leccion.titulo}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className={cn("w-full h-full flex flex-col items-center justify-center p-4", getBgColor(leccion.orden))}>
             {getIcon(leccion.orden)}
             <span className="text-[10px] font-bold uppercase opacity-60">Lección {leccion.orden}</span>
          </div>
        )}
        <div className="absolute inset-0 bg-black/5 group-hover:bg-transparent transition-colors" />
        
        {/* Play Icon overlay */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
          <div className="w-10 h-10 bg-white/90 rounded-full flex items-center justify-center pl-1 shadow-sm text-pilsa-blue">
            <Play size={18} />
          </div>
        </div>
        
        {/* Duration badge */}
        <div className="absolute bottom-2 right-2 bg-black/70 text-white text-[10px] font-bold px-1.5 py-0.5 rounded">
          {leccion.duracion}
        </div>
      </div>

      {/* Lesson info */}
      <div className="flex-1 min-w-0 py-1">
        <h3 className="text-base font-bold text-gray-900 mb-1.5">
          {leccion.titulo}
        </h3>
        <p className="text-sm text-gray-500 line-clamp-2 mb-4 leading-relaxed">
          {leccion.descripcion || "Aprende los conceptos fundamentales de este módulo con ejercicios prácticos guiados paso a paso."}
        </p>
        
        <button
          className={cn(
            "inline-flex items-center gap-2 px-5 py-2 rounded-full text-sm font-semibold transition-colors shadow-sm",
            isNextPending 
              ? "bg-[#007AFF] text-white hover:bg-blue-600" 
              : "bg-[#D9F0FF] text-[#007AFF] hover:bg-[#cbe8ff]"
          )}
          onClick={(e) => { 
            e.stopPropagation(); 
            router.push(`/curso/${cursoId}/leccion/${leccion.id}`);
          }}
        >
          <Play size={14} fill="currentColor" />
          Ver Ahora
        </button>
      </div>
    </div>
  );
}
