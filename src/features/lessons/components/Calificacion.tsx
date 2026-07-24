'use client';

import { AppCard } from '@/components/ui/AppCard';
import { RatingStars } from '@/components/data-display/RatingStars';
import type { CalificacionResumen } from '@/lib/types';

interface CalificacionProps {
  resumen: CalificacionResumen;
}

export function Calificacion({ resumen }: CalificacionProps) {
  return (
    <AppCard padding="lg">
      <div className="flex flex-col items-center justify-center text-center">
        <h3 className="mb-4 text-lg font-bold text-gray-900">Calificación del curso</h3>
        <div className="mb-2 text-5xl font-bold text-gray-900">
          {resumen.promedio.toFixed(1)}
        </div>
        <div className="mb-2">
          <RatingStars value={resumen.promedio} size={20} />
        </div>
        <a href="#calificaciones" className="text-sm font-medium text-pilsa-blue">
          Reseñas del curso
        </a>
      </div>
    </AppCard>
  );
}
