'use client';

import { use } from 'react';
import { useCurso } from '@/features/courses/hooks/useCursos';
import { getAnunciosByCurso } from '@/features/announcements/api/anuncios';
import { useQuery } from '@tanstack/react-query';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { LeccionItem } from '@/features/lessons/components/LeccionItem';
import { AnuncioItem } from '@/features/announcements/components/AnuncioItem';
import { Loader2, Award } from 'lucide-react';

export default function CursoDetallePage({ params }: { params: Promise<{ cursoId: string }> }) {
  const { cursoId } = use(params);
  const { data: curso, isLoading: isLoadingCurso } = useCurso(cursoId);
  const { data: anuncios, isLoading: isLoadingAnuncios } = useQuery({
    queryKey: ['anuncios', cursoId],
    queryFn: () => getAnunciosByCurso(cursoId),
    enabled: !!cursoId,
  });

  const pendientes = curso?.lecciones.filter((l) => !l.completada) || [];
  const completadas = curso?.lecciones.filter((l) => l.completada) || [];

  if (isLoadingCurso || isLoadingAnuncios) {
    return (
      <div className="flex h-full items-center justify-center min-h-[400px]">
        <Loader2 className="h-8 w-8 animate-spin text-pilsa-purple" />
      </div>
    );
  }

  if (!curso) {
    return <div className="text-center py-20">Curso no encontrado</div>;
  }

  return (
    <div className="max-w-5xl mx-auto">
      {/* Course Code and Ver Certificado */}
      <div className="flex items-center justify-between mb-2">
        <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
          CD: {curso.codigo || curso.id}
        </p>
        <button className="flex items-center gap-2 bg-[#D9F0FF] text-[#007AFF] hover:bg-[#cbe8ff] px-4 py-2 rounded-full text-sm font-bold transition-colors">
          <Award size={16} />
          Ver Certificado
        </button>
      </div>

      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">{curso.titulo}</h1>
        <p className="text-gray-500 max-w-3xl leading-relaxed">{curso.descripcion}</p>
      </div>

      {/* Progress Bar */}
      <div className="mb-8">
        <div className="flex items-center gap-2 mb-2">
          <span className="text-xs font-bold text-gray-900">Progreso {curso.progreso.toFixed(2)}%</span>
        </div>
        <div className="w-full h-2.5 bg-gray-100 rounded-full overflow-hidden">
          <div
            className="h-full rounded-full transition-all duration-500"
            style={{
              width: `${curso.progreso}%`,
              background: 'linear-gradient(90deg, #E91E8C, #4A154B)',
            }}
          />
        </div>
      </div>

      {/* Page internal breadcrumb title */}
      <h2 className="text-lg font-bold text-gray-900 mb-4">Panel / Contenido de Curso</h2>


      <Tabs defaultValue="pendientes" className="w-full">
        <div className="border-b border-gray-200 mb-6">
          <TabsList className="bg-transparent h-auto p-0 space-x-6">
            <TabsTrigger
              value="pendientes"
              className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-pilsa-purple data-[state=active]:text-gray-900 rounded-none px-0 pb-3 pt-2 text-sm font-medium text-gray-500 hover:text-gray-700 transition-colors"
            >
              Pendientes ({pendientes.length})
            </TabsTrigger>
            <TabsTrigger
              value="completadas"
              className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-pilsa-purple data-[state=active]:text-gray-900 rounded-none px-0 pb-3 pt-2 text-sm font-medium text-gray-500 hover:text-gray-700 transition-colors"
            >
              Completadas ({completadas.length})
            </TabsTrigger>
            <TabsTrigger
              value="anuncios"
              className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-pilsa-purple data-[state=active]:text-gray-900 rounded-none px-0 pb-3 pt-2 text-sm font-medium text-gray-500 hover:text-gray-700 transition-colors"
            >
              Anuncios ({anuncios?.length || 0})
            </TabsTrigger>
          </TabsList>
        </div>

        <TabsContent value="pendientes" className="mt-0 outline-none">
          <div className="bg-transparent">
            <div className="space-y-4">
              {pendientes.length > 0 ? (
                pendientes.map((leccion, index) => (
                  <LeccionItem key={leccion.id} leccion={leccion} cursoId={curso.id} isNextPending={index === 0} />
                ))
              ) : (
                <p className="text-center py-8 text-gray-500">No hay lecciones pendientes.</p>
              )}
            </div>
          </div>
        </TabsContent>

        <TabsContent value="completadas" className="mt-0 outline-none">
          <div className="bg-transparent">
            <div className="space-y-4">
              {completadas.length > 0 ? (
                completadas.map((leccion) => (
                  <LeccionItem key={leccion.id} leccion={leccion} cursoId={curso.id} />
                ))
              ) : (
                <p className="text-center py-8 text-gray-500">AÃƒÂºn no has completado ninguna lecciÃƒÂ³n.</p>
              )}
            </div>
          </div>
        </TabsContent>

        <TabsContent value="anuncios" className="mt-0 outline-none">
          <div className="space-y-4 max-w-3xl">
            {anuncios && anuncios.length > 0 ? (
              anuncios.map((anuncio) => (
                <AnuncioItem key={anuncio.id} anuncio={anuncio} />
              ))
            ) : (
              <div className="text-center py-12 bg-white rounded-2xl border border-gray-100 shadow-sm max-w-3xl">
                <p className="text-gray-500">No hay anuncios para este curso.</p>
              </div>
            )}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
