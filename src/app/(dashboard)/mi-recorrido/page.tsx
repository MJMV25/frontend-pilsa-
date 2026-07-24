'use client';

import Link from 'next/link';
import { Loader2, Route } from 'lucide-react';
import { CursoCard } from '@/features/courses/components/CursoCard';
import { DashboardPageShell } from '@/components/layout/DashboardPageShell';
import { EmptyState } from '@/components/feedback/EmptyState';
import { useCursosCompletados } from '@/features/courses/hooks/useCursos';

export default function MiRecorridoPage() {
  const { data: cursos, isLoading } = useCursosCompletados();

  if (isLoading) {
    return (
      <div className="flex h-full min-h-[400px] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-pilsa-purple" />
      </div>
    );
  }

  const completados = cursos || [];

  return (
    <DashboardPageShell
      title="Mi Recorrido"
      breadcrumbs={['Panel', 'Mi Recorrido']}
      description="Historial de todos los cursos que has completado en la plataforma."
    >
      {completados.length > 0 ? (
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {completados.map((curso) => (
            <CursoCard key={curso.id} curso={curso} />
          ))}
        </div>
      ) : (
        <EmptyState
          title="AÃºn no has completado ningÃºn curso"
          description="Cuando termines todas las lecciones de un curso, aparecerÃ¡ aquÃ­ como parte de tu historial de aprendizaje."
          icon={<Route className="h-8 w-8" />}
          className="mx-auto max-w-3xl py-16"
          action={
            <Link
              href="/inicio"
              className="rounded-full bg-gray-900 px-6 py-2.5 font-semibold text-white shadow-sm transition-colors hover:bg-gray-800"
            >
              Ir a mis cursos en progreso
            </Link>
          }
        />
      )}
    </DashboardPageShell>
  );
}
