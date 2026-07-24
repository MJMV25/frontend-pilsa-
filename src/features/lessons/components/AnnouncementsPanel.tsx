'use client';

import { Megaphone } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { mockAnuncios } from '@/features/announcements/mock/anuncios.mock';

interface AnnouncementsPanelProps {
  cursoId: string;
  leccionId: string;
}

function formatDateTime(date: string) {
  return new Intl.DateTimeFormat('es-CO', {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(new Date(date));
}

function getStatusLabel(status?: 'PUBLICACION' | 'REPROGRAMADO') {
  if (status === 'REPROGRAMADO') return 'REPROGRAMADO';

  return 'PUBLICACIÃ“N';
}

export function AnnouncementsPanel({ cursoId, leccionId }: AnnouncementsPanelProps) {
  const announcements = mockAnuncios
    .filter((announcement) => announcement.cursoId === cursoId && announcement.leccionId === leccionId)
    .sort((first, second) => new Date(second.fecha).getTime() - new Date(first.fecha).getTime());

  if (announcements.length === 0) {
    return (
      <div className="text-center py-10 bg-gray-50 rounded-2xl border border-gray-100">
        <Megaphone className="mx-auto mb-3 text-gray-300" size={32} />
        <p className="text-sm text-gray-500">No hay anuncios para esta lecciÃ³n.</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {announcements.map((announcement) => (
        <article
          key={announcement.id}
          className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6"
        >
          <div className="mb-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
            <Badge className="rounded-full bg-gray-900 text-white hover:bg-gray-900">
              {getStatusLabel(announcement.etiqueta)}
            </Badge>
            <span className="text-xs font-medium text-gray-400">
              {formatDateTime(announcement.fecha)}
            </span>
          </div>

          <h3 className="text-base font-bold text-gray-900">{announcement.titulo}</h3>
          <p className="mt-3 text-sm leading-relaxed text-gray-600">
            {announcement.contenido}
          </p>
        </article>
      ))}
    </div>
  );
}
