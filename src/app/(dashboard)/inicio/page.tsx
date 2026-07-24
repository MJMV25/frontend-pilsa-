'use client';

import { useAuthStore } from '@/store/auth.store';
import { useCursos } from '@/features/courses/hooks/useCursos';
import { getAnunciosRecientes } from '@/features/announcements/api/anuncios';
import { useQuery } from '@tanstack/react-query';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { CursoCard } from '@/features/courses/components/CursoCard';
import { AnuncioItem } from '@/features/announcements/components/AnuncioItem';
import { DashboardPageShell } from '@/components/layout/DashboardPageShell';
import { EmptyState } from '@/components/feedback/EmptyState';
import { mockUsuarios } from '@/features/auth/mock/usuarios.mock';
import { Loader2 } from 'lucide-react';

export default function InicioPage() {
  const { usuario } = useAuthStore();
  const activeUser = usuario ?? mockUsuarios[0];
  const userName = activeUser.nombrePreferido || activeUser.nombre;

  const { data: cursos, isLoading: isLoadingCursos } = useCursos();
  const { data: anuncios, isLoading: isLoadingAnuncios } = useQuery({
    queryKey: ['anuncios', 'recientes'],
    queryFn: getAnunciosRecientes,
  });

  const cursosEnProgreso = cursos?.filter((c) => c.progreso < 100) || [];
  const totalAnuncios = anuncios?.length || 0;

  if (isLoadingCursos || isLoadingAnuncios) {
    return (
      <div className="flex h-full min-h-[400px] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-pilsa-purple" />
      </div>
    );
  }

  return (
    <Tabs defaultValue="cursos" className="w-full">
      <DashboardPageShell
        title="Inicio"
        breadcrumbs={['Panel', 'Inicio']}
        headerAfter={
          <div>
            <div className="mb-6">
              <h2 className="mb-2 text-2xl font-bold text-gray-900">
                Â¡Hola de nuevo, {userName}!
              </h2>
              <p className="text-sm text-gray-600">
                Tienes {cursosEnProgreso.length}{' '}
                {cursosEnProgreso.length === 1 ? 'curso' : 'cursos'} en progreso.
                Continuemos aprendiendo.
              </p>
            </div>

            <div className="border-b border-blue-100">
              <TabsList
                variant="line"
                className="h-auto w-full justify-start gap-8 overflow-x-auto bg-transparent p-0"
              >
                <TabsTrigger
                  value="cursos"
                  className="flex-none rounded-none border-x-0 border-t-0 border-b-2 border-transparent bg-transparent px-0 pb-3 pt-2 text-sm font-semibold text-gray-500 shadow-none after:hidden data-active:border-pilsa-blue data-active:bg-transparent data-active:text-gray-900 data-active:shadow-none hover:text-gray-700"
                >
                  Cursos En Progreso ({cursosEnProgreso.length})
                </TabsTrigger>
                <TabsTrigger
                  value="anuncios"
                  className="flex-none rounded-none border-x-0 border-t-0 border-b-2 border-transparent bg-transparent px-0 pb-3 pt-2 text-sm font-semibold text-gray-500 shadow-none after:hidden data-active:border-pilsa-blue data-active:bg-transparent data-active:text-gray-900 data-active:shadow-none hover:text-gray-700"
                >
                  Anuncios ({totalAnuncios})
                </TabsTrigger>
              </TabsList>
            </div>
          </div>
        }
      >
        <TabsContent value="cursos" className="mt-0 outline-none">
          {cursosEnProgreso.length > 0 ? (
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
              {cursosEnProgreso.map((curso) => (
                <CursoCard key={curso.id} curso={curso} />
              ))}
            </div>
          ) : (
            <EmptyState
              title="No tienes cursos en progreso"
              description="Explora el catÃ¡logo y comienza a aprender."
            />
          )}
        </TabsContent>

        <TabsContent value="anuncios" className="mt-0 outline-none">
          {totalAnuncios > 0 ? (
            <div className="max-w-3xl space-y-4">
              {anuncios!.map((anuncio) => (
                <AnuncioItem key={anuncio.id} anuncio={anuncio} />
              ))}
            </div>
          ) : (
            <EmptyState
              title="No hay anuncios nuevos"
              description="Te avisaremos cuando haya novedades en tus cursos."
              className="max-w-3xl"
            />
          )}
        </TabsContent>
      </DashboardPageShell>
    </Tabs>
  );
}
