'use client';

import { Paperclip, FileText, Download } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import type { ArchivoAdjunto } from '@/lib/types';

interface ArchivosAdjuntosProps {
  archivos: ArchivoAdjunto[];
}

export function ArchivosAdjuntos({ archivos }: ArchivosAdjuntosProps) {
  if (!archivos || archivos.length === 0) return null;

  return (
    <Dialog>
      <DialogTrigger className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-full text-sm font-semibold text-gray-700 hover:bg-gray-50 transition-colors shadow-sm outline-none cursor-pointer">
        <Paperclip size={16} />
        Archivos Adjuntos
        <span className="bg-gray-900 text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center font-bold">
          {archivos.length}
        </span>
      </DialogTrigger>
      
      <DialogContent className="sm:max-w-md rounded-2xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-xl font-bold">
            <Paperclip size={20} />
            Archivos Adjuntos
          </DialogTitle>
        </DialogHeader>
        
        <div className="space-y-3 mt-4">
          {archivos.map((archivo) => (
            <div
              key={archivo.id}
              className="flex items-center justify-between p-4 rounded-xl border border-gray-100 bg-gray-50 hover:bg-gray-100/50 transition-colors group"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-sm text-pilsa-blue">
                  <FileText size={20} />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 text-sm">
                    {archivo.nombre}
                  </h4>
                  <p className="text-xs text-gray-500 uppercase font-medium">
                    {archivo.tipo}
                  </p>
                </div>
              </div>
              
              <a
                href={archivo.url}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-gray-400 hover:text-gray-900 shadow-sm transition-colors opacity-0 group-hover:opacity-100"
              >
                <Download size={14} />
              </a>
            </div>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  );
}
