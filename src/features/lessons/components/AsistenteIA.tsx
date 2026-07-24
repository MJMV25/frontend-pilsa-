'use client';

import { useState } from 'react';
import { Send, Sparkles } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';

export function AsistenteIA() {
  const [messages, setMessages] = useState([
    {
      id: '1',
      role: 'user',
      content: '¿Qué pasa si Claude no entiende el formato de mis datos?',
    },
    {
      id: '2',
      role: 'assistant',
      content: 'Si la IA tiene problemas leyendo tus registros, asegúrate de:\n\n1. Incluir encabezados de columna claros en la primera fila (ej. \'Fecha\', \'Monto\', \'Cliente\').\n\n2. Evitar celdas combinadas dentro de la tabla de datos, ya que confunden la estructura de filas.\n\n3. Puedes guiar a Claude indicando el formato exacto en tu prompt, por ejemplo: \'Lee la columna B como fechas en formato DD/MM/AAAA\'.',
    },
  ]);
  const [input, setInput] = useState('');

  const handleSend = () => {
    if (!input.trim()) return;
    
    // Add user message
    const newMsg = { id: Date.now().toString(), role: 'user', content: input };
    setMessages((prev) => [...prev, newMsg]);
    setInput('');
    
    // Mock assistant response
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          role: 'assistant',
          content: 'Esta es una respuesta simulada del Asistente de IA de Pilsa. El sistema conectará con el backend para proveer respuestas reales sobre el contenido del curso.',
        },
      ]);
    }, 1000);
  };

  return (
    <div className="flex flex-col h-full bg-[#4A154B] rounded-2xl overflow-hidden relative shadow-md">
      {/* Header */}
      <div className="p-4 flex items-center gap-3 border-b border-white/10 shrink-0">
        <div className="w-8 h-8 rounded bg-white/10 flex items-center justify-center text-pilsa-yellow">
          <Sparkles size={16} />
        </div>
        <div>
          <h3 className="text-white font-bold text-sm">Asistente de IA</h3>
          <p className="text-white/60 text-xs">Pregúntale a Pilsa AI</p>
        </div>
      </div>

      {/* Messages area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 min-h-[400px]">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={cn(
              "flex w-full",
              msg.role === 'user' ? "justify-end" : "justify-start"
            )}
          >
            <div
              className={cn(
                "max-w-[85%] p-3 text-sm shadow-sm",
                msg.role === 'user' 
                  ? "bg-white/20 text-white rounded-2xl rounded-tr-sm" 
                  : "bg-white text-gray-900 rounded-2xl rounded-tl-sm whitespace-pre-line"
              )}
            >
              {msg.content}
            </div>
          </div>
        ))}
      </div>

      {/* Input area */}
      <div className="p-4 bg-white/5 border-t border-white/10 shrink-0">
        <div className="relative flex items-center">
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Escribe tu pregunta..."
            className="w-full bg-white/10 border-white/20 text-white placeholder:text-white/40 rounded-full pr-12 focus:border-white/40 focus:ring-white/20 focus-visible:ring-offset-0 focus-visible:ring-1"
          />
          <button
            onClick={handleSend}
            className="absolute right-1.5 p-2 bg-white text-[#4A154B] rounded-full hover:bg-gray-100 transition-colors"
          >
            <Send size={14} />
          </button>
        </div>
      </div>
    </div>
  );
}
