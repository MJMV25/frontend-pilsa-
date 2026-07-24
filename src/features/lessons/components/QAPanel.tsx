'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { Loader2, Search, Send, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { mockPreguntas } from '@/features/lessons/mock/preguntas.mock';
import type { Pregunta } from '@/lib/types';

interface QAPanelProps {
  leccionId: string;
}

function sortNewestFirst(questions: Pregunta[]) {
  return [...questions].sort(
    (first, second) => new Date(second.creadaEn).getTime() - new Date(first.creadaEn).getTime()
  );
}

export function QAPanel({ leccionId }: QAPanelProps) {
  const [questions, setQuestions] = useState<Pregunta[]>(() =>
    sortNewestFirst(mockPreguntas.filter((question) => question.leccionId === leccionId))
  );
  const [query, setQuery] = useState('');
  const [newQuestion, setNewQuestion] = useState('');
  const [assistantState, setAssistantState] = useState<'idle' | 'loading' | 'answered'>('idle');
  const assistantTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (assistantTimerRef.current) {
        clearTimeout(assistantTimerRef.current);
      }
    };
  }, []);

  const filteredQuestions = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    if (!normalizedQuery) return questions;

    return questions.filter((question) =>
      `${question.texto} ${question.autor}`.toLowerCase().includes(normalizedQuery)
    );
  }, [questions, query]);

  const handleAskAssistant = () => {
    if (assistantTimerRef.current) {
      clearTimeout(assistantTimerRef.current);
    }

    setAssistantState('loading');
    assistantTimerRef.current = setTimeout(() => {
      setAssistantState('answered');
    }, 900);
  };

  const handlePublish = () => {
    const trimmedQuestion = newQuestion.trim();

    if (!trimmedQuestion) return;

    const nextQuestion: Pregunta = {
      id: `pregunta-${Date.now()}`,
      leccionId,
      autor: 'TÃº',
      texto: trimmedQuestion,
      respuestas: [],
      esPublica: true,
      creadaEn: new Date().toISOString(),
    };

    setQuestions((currentQuestions) => [nextQuestion, ...currentQuestions]);
    setNewQuestion('');
  };

  return (
    <div className="space-y-6">
      <div className="relative">
        <Search
          size={18}
          className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
        />
        <Input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Buscar preguntas de este curso..."
          className="h-11 rounded-full border-gray-200 bg-white pl-11 pr-4"
        />
      </div>

      <section className="rounded-2xl bg-pilsa-purple-dark p-6 text-white shadow-sm">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">
          <div className="flex items-start gap-4">
            <div className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/10">
              <Sparkles size={20} />
            </div>
            <div>
              <h3 className="text-lg font-bold">
                ObtÃ©n una respuesta instantÃ¡nea del asistente
              </h3>
              <p className="mt-1 text-sm text-white/75">
                Usa nuestra inteligencia artificial para resolver tus dudas de inmediato
              </p>
            </div>
          </div>
          <Button
            type="button"
            onClick={handleAskAssistant}
            disabled={assistantState === 'loading'}
            className="rounded-full bg-white text-pilsa-purple-dark hover:bg-gray-100 font-semibold h-10 px-5"
          >
            {assistantState === 'loading' ? (
              <>
                <Loader2 className="animate-spin" size={16} />
                Consultando...
              </>
            ) : (
              'Obtener respuesta instantÃ¡nea'
            )}
          </Button>
        </div>

        {assistantState === 'answered' && (
          <div className="mt-5 rounded-2xl border border-white/15 bg-white/10 p-4">
            <p className="text-sm leading-relaxed text-white/90">
              Respuesta de ejemplo: revisa que tu archivo tenga encabezados claros, evita
              celdas combinadas y menciona el rango exacto que quieres analizar. Con esos
              tres datos, el asistente podrÃ¡ interpretar mejor la hoja.
            </p>
          </div>
        )}
      </section>

      <div className="space-y-3">
        {filteredQuestions.length === 0 ? (
          <div className="text-center py-10 bg-gray-50 rounded-2xl border border-gray-100">
            <p className="text-sm text-gray-500">
              No encontramos preguntas que coincidan con tu bÃºsqueda.
            </p>
          </div>
        ) : (
          filteredQuestions.map((question) => (
            <article
              key={question.id}
              className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5"
            >
              <h4 className="text-sm font-bold leading-relaxed text-gray-900">
                {question.texto}
              </h4>
              <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-gray-500">
                <span>Preguntado por {question.autor}</span>
                <span>{question.respuestas.length} respuestas</span>
              </div>
            </article>
          ))
        )}
      </div>

      <section className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
        <h3 className="text-base font-bold text-gray-900 mb-3">Haz una nueva pregunta</h3>
        <Textarea
          value={newQuestion}
          onChange={(event) => setNewQuestion(event.target.value)}
          placeholder="Escribe tu pregunta para la comunidad..."
          className="min-h-24 rounded-2xl border-gray-200 bg-gray-50/60"
        />
        <div className="mt-4 flex justify-end">
          <Button
            type="button"
            onClick={handlePublish}
            disabled={!newQuestion.trim()}
            className="rounded-full bg-gray-900 hover:bg-gray-800 text-white font-semibold h-10 px-6"
          >
            <Send size={16} />
            Publicar pregunta
          </Button>
        </div>
      </section>
    </div>
  );
}
