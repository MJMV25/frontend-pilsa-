'use client';

import { useMemo, useState } from 'react';
import { Clock, StickyNote } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { mockNotas } from '@/features/lessons/mock/notas.mock';
import type { Nota } from '@/lib/types';

interface NotesPanelProps {
  leccionId: string;
  currentTimeSeconds: number;
}

function formatTimestamp(seconds: number) {
  const safeSeconds = Math.max(0, Math.floor(seconds));
  const minutes = Math.floor(safeSeconds / 60);
  const remainingSeconds = safeSeconds % 60;

  return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
}

function formatDate(date: string) {
  return new Intl.DateTimeFormat('es-CO', {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(new Date(date));
}

export function NotesPanel({ leccionId, currentTimeSeconds }: NotesPanelProps) {
  const [notes, setNotes] = useState<Nota[]>(() =>
    mockNotas.filter((nota) => nota.leccionId === leccionId)
  );
  const [draft, setDraft] = useState('');
  const [capturedTime, setCapturedTime] = useState(0);
  const [lessonFilter, setLessonFilter] = useState('all');

  const currentTimestamp = useMemo(
    () => formatTimestamp(currentTimeSeconds),
    [currentTimeSeconds]
  );
  const capturedTimestamp = useMemo(() => formatTimestamp(capturedTime), [capturedTime]);

  const handleCaptureTime = () => {
    setCapturedTime(Math.max(0, Math.floor(currentTimeSeconds)));
  };

  const handleSave = () => {
    const trimmedDraft = draft.trim();

    if (!trimmedDraft) return;

    const nextNote: Nota = {
      id: `nota-${Date.now()}`,
      leccionId,
      minuto: Math.floor(capturedTime / 60),
      tiempoSegundos: capturedTime,
      texto: trimmedDraft,
      creadaEn: new Date().toISOString(),
    };

    setNotes((currentNotes) => [nextNote, ...currentNotes]);
    setDraft('');
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
        <div className="flex flex-col gap-4">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <Button
              type="button"
              onClick={handleCaptureTime}
              className="rounded-full bg-gray-900 hover:bg-gray-800 text-white font-semibold h-10 px-5 w-fit"
            >
              <Clock size={16} />
              Crear nota en {currentTimestamp}
            </Button>
            <span className="text-xs font-semibold text-gray-500">
              Tiempo seleccionado: {capturedTimestamp}
            </span>
          </div>

          <Textarea
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            placeholder="Escribe tu nota aquÃ­..."
            className="min-h-28 rounded-2xl border-gray-200 bg-gray-50/60"
          />

          <div className="flex justify-end">
            <Button
              type="button"
              onClick={handleSave}
              disabled={!draft.trim()}
              className="rounded-full bg-gray-900 hover:bg-gray-800 text-white font-semibold h-10 px-6"
            >
              Guardar Nota
            </Button>
          </div>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <h3 className="text-base font-bold text-gray-900">
          Notas creadas ({notes.length})
        </h3>
        <Select value={lessonFilter} onValueChange={(value) => setLessonFilter(value ?? 'all')}>
          <SelectTrigger className="rounded-full border-gray-200 bg-white px-4">
            <SelectValue placeholder="Todas las lecciones" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Todas las lecciones</SelectItem>
            <SelectItem value="current">Esta lecciÃ³n</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {notes.length === 0 ? (
        <div className="text-center py-10 bg-gray-50 rounded-2xl border border-gray-100">
          <StickyNote className="mx-auto mb-3 text-gray-300" size={32} />
          <p className="text-sm text-gray-500">
            Haz clic en el botÃ³n de arriba para crear tu primera nota en esta lecciÃ³n.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {notes.map((note) => (
            <article
              key={note.id}
              className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5"
            >
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-3">
                <span className="inline-flex w-fit items-center gap-2 rounded-full bg-gray-100 px-3 py-1 text-xs font-bold text-gray-800">
                  <Clock size={14} />
                  {formatTimestamp(note.tiempoSegundos ?? note.minuto * 60)}
                </span>
                <span className="text-xs text-gray-400">{formatDate(note.creadaEn)}</span>
              </div>
              <p className="text-sm leading-relaxed text-gray-700 whitespace-pre-wrap">
                {note.texto}
              </p>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
