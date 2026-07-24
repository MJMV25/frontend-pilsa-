'use client';

import { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { AnnouncementsPanel } from '@/features/lessons/components/AnnouncementsPanel';
import { NotesPanel } from '@/features/lessons/components/NotesPanel';
import { QAPanel } from '@/features/lessons/components/QAPanel';
import { ReviewsPanel } from '@/features/lessons/components/ReviewsPanel';
import type { CalificacionResumen } from '@/lib/types';

interface LeccionTabsProps {
  cursoId: string;
  leccionId: string;
  currentTimeSeconds: number;
  calificacionResumen: CalificacionResumen;
}

type LessonTab = 'qa' | 'notes' | 'announcements' | 'reviews';

export function LeccionTabs({
  cursoId,
  leccionId,
  currentTimeSeconds,
  calificacionResumen,
}: LeccionTabsProps) {
  const [activeTab, setActiveTab] = useState<LessonTab>('qa');

  return (
    <div className="w-full">
      <Tabs
        value={activeTab}
        onValueChange={(value) => setActiveTab(value as LessonTab)}
        className="w-full"
      >
        <div className="border-b border-gray-200">
          <TabsList className="bg-transparent h-auto p-0 space-x-8 w-full justify-start overflow-x-auto overflow-y-hidden pb-px">
            <TabsTrigger
              value="qa"
              className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-pilsa-purple data-[state=active]:text-gray-900 rounded-none px-1 pb-3 pt-2 text-sm font-semibold text-gray-500 hover:text-gray-700 transition-colors whitespace-nowrap"
            >
              Q&A
            </TabsTrigger>
            <TabsTrigger
              value="notes"
              className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-pilsa-purple data-[state=active]:text-gray-900 rounded-none px-1 pb-3 pt-2 text-sm font-semibold text-gray-500 hover:text-gray-700 transition-colors whitespace-nowrap"
            >
              Notes
            </TabsTrigger>
            <TabsTrigger
              value="announcements"
              className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-pilsa-purple data-[state=active]:text-gray-900 rounded-none px-1 pb-3 pt-2 text-sm font-semibold text-gray-500 hover:text-gray-700 transition-colors whitespace-nowrap"
            >
              Announcements
            </TabsTrigger>
            <TabsTrigger
              value="reviews"
              className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-pilsa-purple data-[state=active]:text-gray-900 rounded-none px-1 pb-3 pt-2 text-sm font-semibold text-gray-500 hover:text-gray-700 transition-colors whitespace-nowrap"
            >
              Reviews
            </TabsTrigger>
          </TabsList>
        </div>

        <div className="py-6">
          <TabsContent value="qa" className="mt-0 outline-none animate-in fade-in-50">
            {activeTab === 'qa' && <QAPanel key={leccionId} leccionId={leccionId} />}
          </TabsContent>
          <TabsContent value="notes" className="mt-0 outline-none animate-in fade-in-50">
            {activeTab === 'notes' && (
              <NotesPanel
                key={leccionId}
                leccionId={leccionId}
                currentTimeSeconds={currentTimeSeconds}
              />
            )}
          </TabsContent>
          <TabsContent value="announcements" className="mt-0 outline-none animate-in fade-in-50">
            {activeTab === 'announcements' && (
              <AnnouncementsPanel key={leccionId} cursoId={cursoId} leccionId={leccionId} />
            )}
          </TabsContent>
          <TabsContent value="reviews" className="mt-0 outline-none animate-in fade-in-50">
            {activeTab === 'reviews' && (
              <ReviewsPanel
                key={leccionId}
                cursoId={cursoId}
                leccionId={leccionId}
                resumen={calificacionResumen}
              />
            )}
          </TabsContent>
        </div>
      </Tabs>
    </div>
  );
}
