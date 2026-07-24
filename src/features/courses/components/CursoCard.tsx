'use client';

import { useRouter } from 'next/navigation';
import type { Curso } from '@/lib/types';
import { AppCard } from '@/components/ui/AppCard';
import { AppProgress } from '@/components/data-display/AppProgress';
import { PillButton } from '@/components/ui/PillButton';

interface CursoCardProps {
  curso: Curso;
}

export function CursoCard({ curso }: CursoCardProps) {
  const router = useRouter();

  return (
    <AppCard
      as="article"
      hover
      className="flex min-h-[230px] flex-col shadow-md shadow-gray-200/60 hover:shadow-lg hover:shadow-gray-200/70"
    >
      <p className="mb-2 font-mono text-[11px] font-medium uppercase tracking-wide text-gray-400">
        CD: {curso.codigo}
      </p>

      <h3 className="mb-5 line-clamp-2 text-base font-bold leading-snug text-gray-900">
        {curso.titulo}
      </h3>

      <AppProgress value={curso.progreso} showLabel className="mb-6 mt-auto" />

      <PillButton
        onClick={() => router.push(`/curso/${curso.id}`)}
        className="w-fit"
      >
        Ver Contenido
      </PillButton>
    </AppCard>
  );
}
