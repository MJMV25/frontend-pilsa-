'use client';

import { AppCard } from '@/components/ui/AppCard';
import { EmptyState } from '@/components/feedback/EmptyState';
import { RatingStars } from '@/components/data-display/RatingStars';
import { mockResenas } from '@/features/reviews/mock/resenas.mock';
import type { CalificacionResumen } from '@/lib/types';

interface ReviewsPanelProps {
  cursoId: string;
  leccionId: string;
  resumen: CalificacionResumen;
}

function formatDate(date: string) {
  return new Intl.DateTimeFormat('es-CO', {
    dateStyle: 'medium',
  }).format(new Date(date));
}

function CourseRatingSummary({ resumen }: { resumen: CalificacionResumen }) {
  return (
    <AppCard padding="lg">
      <div className="flex flex-col items-center justify-center text-center">
        <h3 className="mb-4 text-lg font-bold text-gray-900">CalificaciÃ³n del curso</h3>
        <div className="mb-2 text-5xl font-bold text-gray-900">
          {resumen.promedio.toFixed(1)}
        </div>
        <div className="mb-2">
          <RatingStars value={resumen.promedio} size={20} />
        </div>
        <a href="#calificaciones" className="text-sm font-medium text-pilsa-blue">
          ReseÃ±as del curso
        </a>
      </div>
    </AppCard>
  );
}

export function ReviewsPanel({ cursoId, leccionId, resumen }: ReviewsPanelProps) {
  const reviews = mockResenas
    .filter((review) => review.cursoId === cursoId && review.leccionId === leccionId)
    .sort((first, second) => new Date(second.fecha).getTime() - new Date(first.fecha).getTime());

  return (
    <div id="calificaciones" className="space-y-4 scroll-mt-24">
      <CourseRatingSummary resumen={resumen} />

      {reviews.length === 0 ? (
        <EmptyState title="TodavÃ­a no hay reseÃ±as para esta lecciÃ³n." />
      ) : (
        reviews.map((review) => (
          <AppCard key={review.id} as="article">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <h3 className="text-sm font-bold text-gray-900">{review.autor}</h3>
                <div className="mt-1">
                  <RatingStars value={review.calificacion} />
                </div>
              </div>
              <span className="text-xs font-medium text-gray-400">
                {formatDate(review.fecha)}
              </span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-gray-600">
              {review.comentario}
            </p>
          </AppCard>
        ))
      )}
    </div>
  );
}
