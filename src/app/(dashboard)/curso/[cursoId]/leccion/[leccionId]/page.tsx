'use client';

import { use, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useCurso } from '@/features/courses/hooks/useCursos';
import { useLeccion } from '@/features/lessons/hooks/useLeccion';
import { VideoPlayer } from '@/features/lessons/components/VideoPlayer';
import { ArchivosAdjuntos } from '@/features/lessons/components/ArchivosAdjuntos';
import { PanelLateral } from '@/features/lessons/components/PanelLateral';
import { LeccionTabs } from '@/features/lessons/components/LeccionTabs';
import { CalificacionLeccion } from '@/features/lessons/components/CalificacionLeccion';
import { Loader2, ArrowLeft, ArrowRight, Users, Clock, Globe, Award } from 'lucide-react';
import { mockCalificaciones } from '@/features/reviews/mock/calificaciones.mock';

export default function LeccionPage({ params }: { params: Promise<{ cursoId: string; leccionId: string }> }) {
  const router = useRouter();
  const { cursoId, leccionId } = use(params);
  const [videoProgress, setVideoProgress] = useState({ leccionId, seconds: 0 });
  
  const { data: curso, isLoading: isLoadingCurso } = useCurso(cursoId);
  const { data: leccion, isLoading: isLoadingLeccion } = useLeccion(cursoId, leccionId);

  useEffect(() => {
    // Scroll to top when lesson changes
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [leccionId]);

  if (isLoadingCurso || isLoadingLeccion) {
    return (
      <div className="flex h-[calc(100vh-100px)] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-pilsa-purple" />
      </div>
    );
  }

  if (!curso || !leccion) {
    return <div className="text-center py-20 text-gray-500">Contenido no encontrado</div>;
  }

  // Find previous and next lessons
  const currentIndex = curso.lecciones.findIndex(l => l.id === leccion.id);
  const prevLeccion = currentIndex > 0 ? curso.lecciones[currentIndex - 1] : null;
  const nextLeccion = currentIndex < curso.lecciones.length - 1 ? curso.lecciones[currentIndex + 1] : null;
  const currentVideoTimeSeconds = videoProgress.leccionId === leccionId ? videoProgress.seconds : 0;

  const handlePrev = () => {
    if (prevLeccion) router.push(`/curso/${cursoId}/leccion/${prevLeccion.id}`);
  };

  const handleNext = () => {
    if (nextLeccion) router.push(`/curso/${cursoId}/leccion/${nextLeccion.id}`);
  };

  // Use mock ratings for the example
  const calificacionResumen = mockCalificaciones[cursoId as keyof typeof mockCalificaciones] || {
    cursoId,
    promedio: 4.5,
    total: 100,
    desglose: [
      { estrellas: 5, porcentaje: 60, cantidad: 60 },
      { estrellas: 4, porcentaje: 20, cantidad: 20 },
      { estrellas: 3, porcentaje: 10, cantidad: 10 },
      { estrellas: 2, porcentaje: 5, cantidad: 5 },
      { estrellas: 1, porcentaje: 5, cantidad: 5 },
    ],
  };

  return (
    <div className="flex flex-col lg:flex-row gap-6 max-w-[1400px] mx-auto pb-12">
      {/* Left Column: Video, Tabs, Info */}
      <div className="flex-1 min-w-0">
        
        {/* Video Player */}
        <div className="mb-4">
          <VideoPlayer 
            url={leccion.videoUrl} 
            poster={curso.imagen}
            onTimeChange={(seconds) => setVideoProgress({ leccionId, seconds })}
            onEnded={() => {
              // Optionally mark as completed and go to next
            }}
          />
        </div>

        {/* Video Controls Footer */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <ArchivosAdjuntos archivos={leccion.archivosAdjuntos} />
          </div>
          
          <div className="flex items-center gap-3">
            <button 
              onClick={handlePrev}
              disabled={!prevLeccion}
              className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#1e3a5f] text-white text-sm font-semibold hover:bg-[#152c4a] disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <ArrowLeft size={16} /> Anterior
            </button>
            <button 
              onClick={handleNext}
              disabled={!nextLeccion}
              className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#1e3a5f] text-white text-sm font-semibold hover:bg-[#152c4a] disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              Siguiente <ArrowRight size={16} />
            </button>
          </div>
        </div>

        <CalificacionLeccion key={leccionId} leccionId={leccionId} />

        {/* Lesson Title & Description */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 mb-8">
          <h1 className="text-xl font-bold text-gray-900 mb-3 leading-tight">
            {leccion.titulo}
          </h1>
          <p className="text-gray-600 leading-relaxed text-sm">
            {leccion.descripcion || "En esta lecciÃƒÆ’Ã‚Â³n aprenderÃƒÆ’Ã‚Â¡s los conceptos fundamentales para dominar esta herramienta."}
          </p>
        </div>

        {/* Course Info Block */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 mb-8 grid grid-cols-2 md:grid-cols-4 gap-6 divide-x divide-gray-100">
          <div className="flex flex-col gap-1 px-4 text-center items-center">
            <Users size={20} className="text-gray-400 mb-1" />
            <span className="text-xs text-gray-500 font-medium">Estudiantes</span>
            <span className="text-sm font-bold text-gray-900">{curso.totalEstudiantes.toLocaleString()}</span>
          </div>
          <div className="flex flex-col gap-1 px-4 text-center items-center">
            <Award size={20} className="text-gray-400 mb-1" />
            <span className="text-xs text-gray-500 font-medium">Nivel</span>
            <span className="text-sm font-bold text-gray-900">{curso.nivel}</span>
          </div>
          <div className="flex flex-col gap-1 px-4 text-center items-center">
            <Clock size={20} className="text-gray-400 mb-1" />
            <span className="text-xs text-gray-500 font-medium">DuraciÃƒÆ’Ã‚Â³n Total</span>
            <span className="text-sm font-bold text-gray-900">{curso.duracionTotal}</span>
          </div>
          <div className="flex flex-col gap-1 px-4 text-center items-center">
            <Globe size={20} className="text-gray-400 mb-1" />
            <span className="text-xs text-gray-500 font-medium">Idioma</span>
            <span className="text-sm font-bold text-gray-900">{curso.idioma}</span>
          </div>
        </div>

        {/* Tabs: Q&A, Notes, Announcements, Reviews */}
        <div className="mb-12">
          <LeccionTabs
            cursoId={cursoId}
            leccionId={leccionId}
            currentTimeSeconds={currentVideoTimeSeconds}
            calificacionResumen={calificacionResumen}
          />
        </div>
        
      </div>

      {/* Right Column: Sidebar (Course Content / AI Assistant) */}
      <div className="w-full lg:w-[350px] shrink-0 sticky top-20 h-[calc(100vh-100px)]">
        <PanelLateral 
          cursoId={curso.id} 
          lecciones={curso.lecciones} 
          leccionActivaId={leccion.id} 
        />
      </div>
    </div>
  );
}
