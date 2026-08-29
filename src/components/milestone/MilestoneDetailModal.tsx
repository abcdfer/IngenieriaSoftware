import React, { useEffect } from 'react';
import { X, Code, Sparkles, Quote as QuoteIcon, CheckCircle2 } from 'lucide-react';
import { Milestone } from '../../types/timeline';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';

interface MilestoneDetailModalProps {
  milestone: Milestone | null;
  onClose: () => void;
  onSelectNext?: () => void;
  onSelectPrev?: () => void;
}

export const MilestoneDetailModal: React.FC<MilestoneDetailModalProps> = ({
  milestone,
  onClose,
  onSelectNext,
  onSelectPrev,
}) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!milestone) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 lg:p-8 bg-black/80 backdrop-blur-md overflow-y-auto animate-in fade-in duration-200">
      <div className="relative w-full max-w-4xl glass-panel rounded-2xl border border-white/20 p-6 lg:p-8 my-8 shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-white/10 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-[#3DA9FC]/15 border border-[#3DA9FC]/40 flex items-center justify-center text-[#3DA9FC] font-heading font-extrabold text-xl shrink-0">
              {milestone.year}
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <Badge variant="cyan">{milestone.era}</Badge>
                <Badge variant="glass">{milestone.categoryTag}</Badge>
              </div>
              <h2 className="text-xl lg:text-2xl font-heading font-bold text-[#F2F4F7]">
                {milestone.title}
              </h2>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-lg bg-white/[0.05] text-[#B6BDC7] hover:text-[#F2F4F7] hover:bg-white/[0.1] border border-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="overflow-y-auto pr-2 py-6 space-y-6 flex-1">
          <div>
            <h3 className="text-xs font-mono text-[#3DA9FC] uppercase tracking-wider font-bold mb-2">
              SUBTÍTULO & CONTEXTO
            </h3>
            <p className="text-base text-[#F2F4F7] font-medium mb-3">
              {milestone.subtitle}
            </p>
            <p className="text-sm text-[#B6BDC7] leading-relaxed">
              {milestone.extendedDescription}
            </p>
          </div>

          <div className="relative rounded-xl overflow-hidden border border-white/10 max-h-72">
            <img
              src={milestone.imageUrl}
              alt={milestone.title}
              className="w-full h-60 lg:h-64 object-cover"
            />
          </div>

          {milestone.quote && (
            <div className="p-4 rounded-xl bg-[#3DA9FC]/10 border border-[#3DA9FC]/30 relative">
              <QuoteIcon className="w-6 h-6 text-[#3DA9FC] opacity-40 absolute top-3 left-3" />
              <div className="pl-6">
                <p className="text-sm text-[#F2F4F7] italic font-medium">
                  "{milestone.quote.text}"
                </p>
                <span className="block text-xs font-mono text-[#3DA9FC] text-right mt-2">
                  — {milestone.quote.author}
                </span>
              </div>
            </div>
          )}

          <div>
            <h3 className="text-xs font-mono text-[#3DA9FC] uppercase tracking-wider font-bold mb-3">
              PUNTOS CLAVE Y APORTES HISTÓRICOS
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {milestone.keyTakeaways.map((takeaway, idx) => (
                <div key={idx} className="p-3 rounded-lg bg-white/[0.04] border border-white/10 text-xs text-[#F2F4F7] flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#3DA9FC] shrink-0 mt-0.5" />
                  <span>{takeaway}</span>
                </div>
              ))}
            </div>
          </div>

          {milestone.codeSnippet && (
            <div>
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-xs font-mono text-[#3DA9FC] uppercase tracking-wider font-bold flex items-center gap-1.5">
                  <Code className="w-4 h-4" />
                  <span>CÓDIGO / CONFIGURACIÓN ILUSTRATIVA</span>
                </h3>
                <span className="text-[10px] font-mono text-[#B6BDC7] uppercase">
                  {milestone.codeSnippet.title}
                </span>
              </div>
              <div className="p-4 rounded-xl bg-[#0B0F19] border border-white/10 font-mono text-xs text-cyan-400 overflow-x-auto">
                <pre>{milestone.codeSnippet.code}</pre>
              </div>
            </div>
          )}
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-white/10 shrink-0">
          <div className="flex items-center gap-2">
            {onSelectPrev && (
              <Button variant="ghost" size="sm" onClick={onSelectPrev}>
                Anterior
              </Button>
            )}
            {onSelectNext && (
              <Button variant="ghost" size="sm" onClick={onSelectNext}>
                Siguiente
              </Button>
            )}
          </div>
          <Button variant="primary" size="md" onClick={onClose}>
            Cerrar Detalles
          </Button>
        </div>
      </div>
    </div>
  );
};
