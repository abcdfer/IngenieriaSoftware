import React, { useEffect } from 'react';
import { ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';
import { Milestone } from '../../types/timeline';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';

interface SlideViewerProps {
  milestone: Milestone;
  currentIndex: number;
  totalSlides: number;
  onNext: () => void;
  onPrev: () => void;
  onOpenDetail: (milestone: Milestone) => void;
}

export const SlideViewer: React.FC<SlideViewerProps> = ({
  milestone,
  currentIndex,
  totalSlides,
  onNext,
  onPrev,
  onOpenDetail,
}) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') onNext();
      if (e.key === 'ArrowLeft') onPrev();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onNext, onPrev]);

  return (
    <div className="w-full max-w-6xl mx-auto py-8 px-4">
      <div className="glass-panel p-6 lg:p-12 rounded-3xl border border-white/10 relative shadow-2xl overflow-hidden min-h-[600px] flex flex-col justify-between">
        <div className="flex items-center justify-between border-b border-white/10 pb-6 mb-8">
          <div className="flex items-center gap-3">
            <span className="text-3xl lg:text-4xl font-heading font-extrabold text-[#3DA9FC]">
              {milestone.year}
            </span>
            <div className="h-6 w-[1px] bg-white/20" />
            <Badge variant="cyan">{milestone.era}</Badge>
            <Badge variant="glass">{milestone.categoryTag}</Badge>
          </div>

          <div className="flex items-center gap-4">
            <span className="text-xs font-mono text-[#B6BDC7]">
              DIAPOSITIVA {String(currentIndex + 1).padStart(2, '0')} / {String(totalSlides).padStart(2, '0')}
            </span>
            <Button variant="ghost" size="sm" onClick={() => onOpenDetail(milestone)}>
              <Maximize2 className="w-4 h-4 text-[#3DA9FC]" />
              <span className="hidden sm:inline">Pantalla Completa</span>
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center my-auto">
          <div>
            <span className="text-xs font-mono tracking-widest text-[#3DA9FC] uppercase font-bold block mb-2">
              HITO HISTÓRICO #{currentIndex + 1}
            </span>

            <h2 className="text-3xl lg:text-4xl font-heading font-bold text-[#F2F4F7] tracking-tight mb-3">
              {milestone.title}
            </h2>

            <p className="text-base text-[#3DA9FC] font-medium mb-4">
              {milestone.subtitle}
            </p>

            <p className="text-sm text-[#B6BDC7] leading-relaxed mb-6">
              {milestone.description}
            </p>

            <div className="space-y-2 mb-6">
              {milestone.keyTakeaways.map((takeaway, idx) => (
                <div key={idx} className="flex items-center gap-2 text-xs text-[#F2F4F7]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#3DA9FC]" />
                  <span>{takeaway}</span>
                </div>
              ))}
            </div>

            {milestone.quote && (
              <div className="p-4 rounded-xl bg-white/[0.04] border border-white/10 text-xs italic text-[#F2F4F7]">
                "{milestone.quote.text}"
                <span className="block text-[10px] text-[#B6BDC7] not-italic text-right mt-1">
                  — {milestone.quote.author}
                </span>
              </div>
            )}
          </div>

          <div className="relative rounded-2xl overflow-hidden border border-white/10 group">
            <img
              src={milestone.imageUrl}
              alt={milestone.title}
              className="w-full h-80 lg:h-96 object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F19] via-transparent to-transparent opacity-60" />
          </div>
        </div>

        <div className="flex items-center justify-between pt-8 border-t border-white/10 mt-8">
          <div className="flex items-center gap-2">
            <Button variant="secondary" size="md" onClick={onPrev} disabled={currentIndex === 0}>
              <ChevronLeft className="w-5 h-5" />
              <span>Anterior</span>
            </Button>
            <Button variant="primary" size="md" onClick={onNext} disabled={currentIndex === totalSlides - 1}>
              <span>Siguiente</span>
              <ChevronRight className="w-5 h-5" />
            </Button>
          </div>

          <div className="w-48 bg-white/10 h-1.5 rounded-full overflow-hidden hidden sm:block">
            <div
              className="bg-[#3DA9FC] h-full transition-all duration-300"
              style={{ width: `${((currentIndex + 1) / totalSlides) * 100}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};
