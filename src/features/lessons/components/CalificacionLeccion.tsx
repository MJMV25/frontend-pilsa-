'use client';

import { useState } from 'react';
import { Star } from 'lucide-react';
import { AppCard } from '@/components/ui/AppCard';

interface CalificacionLeccionProps {
  leccionId: string;
}

export function CalificacionLeccion({ leccionId }: CalificacionLeccionProps) {
  const [selectedRating, setSelectedRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const activeRating = hoverRating || selectedRating;

  return (
    <AppCard
      as="section"
      aria-labelledby={`calificacion-leccion-${leccionId}`}
      className="mb-8"
    >
      <div className="flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
        <div>
          <h2
            id={`calificacion-leccion-${leccionId}`}
            className="text-base font-bold text-gray-900"
          >
            ¿Cómo calificas nuestro contenido?
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            Tu opinión nos ayuda a mejorar esta lección.
          </p>
        </div>

        <div className="flex flex-col items-center gap-2">
          <div
            className="flex gap-1.5"
            onMouseLeave={() => setHoverRating(0)}
            aria-label="Selecciona una calificación para la lección"
          >
            {Array.from({ length: 5 }, (_, index) => {
              const rating = index + 1;
              const isActive = rating <= activeRating;

              return (
                <button
                  key={rating}
                  type="button"
                  onClick={() => setSelectedRating(rating)}
                  onMouseEnter={() => setHoverRating(rating)}
                  aria-label={`Calificar con ${rating} estrellas`}
                  className="rounded-full p-1 transition-transform hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pilsa-yellow/60"
                >
                  <Star
                    size={28}
                    fill={isActive ? 'currentColor' : 'none'}
                    className={
                      isActive
                        ? 'text-pilsa-yellow transition-colors'
                        : 'text-gray-300 transition-colors hover:text-pilsa-yellow'
                    }
                  />
                </button>
              );
            })}
          </div>

          <p
            className={`text-sm font-semibold text-pilsa-purple transition-opacity duration-300 ${
              selectedRating ? 'opacity-100' : 'opacity-0'
            }`}
          >
            ¡Gracias por tu calificación!
          </p>
        </div>
      </div>
    </AppCard>
  );
}
