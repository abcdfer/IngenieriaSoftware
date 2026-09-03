import React, { useRef, useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Code,
  Quote as QuoteIcon,
  CheckCircle2,
  Sparkles,
  ChevronUp,
  Calendar,
} from 'lucide-react';
import { Milestone } from '../../types/timeline';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { ImageLightbox } from '../ui/ImageLightbox';

interface MilestoneSlidePanelProps {
  milestone: Milestone;
  isOpen: boolean;
  onOpenDetail: (milestone: Milestone) => void;
  onClose: () => void;
}

export const MilestoneSlidePanel: React.FC<MilestoneSlidePanelProps> = ({
  milestone,
  isOpen,
  onOpenDetail,
  onClose,
}) => {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  // Measure inner height whenever milestone or open state changes
  useEffect(() => {
    if (innerRef.current) {
      setHeight(isOpen ? innerRef.current.scrollHeight : 0);
    }
  }, [isOpen, milestone]);

  // Auto-scroll panel into view when it opens
  useEffect(() => {
    if (isOpen && wrapperRef.current) {
      setTimeout(() => {
        wrapperRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 80); // small delay to let animation start first
    }
  }, [isOpen, milestone.id]);

  return (
    <div
      ref={wrapperRef}
      className="overflow-hidden transition-all duration-500 ease-in-out"
      style={{
        maxHeight: isOpen ? `${height + 64}px` : '0px',
        opacity: isOpen ? 1 : 0,
        transform: isOpen ? 'translateY(0)' : 'translateY(-8px)',
      }}
    >
      <div ref={innerRef} className="pt-5 pb-2 pl-0 sm:pl-[154px] lg:pl-[194px]">
        <div className="glass-panel rounded-2xl border border-[#3DA9FC]/20 overflow-hidden relative shadow-2xl bg-[#0D1220]">
          {/* Top accent line */}
          <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#3DA9FC] via-[#53b4fe] to-transparent" />
          {/* Corner glow */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-[#3DA9FC]/[0.04] rounded-bl-full pointer-events-none" />

          <div className="p-6 lg:p-8">
            {/* ── Header ── */}
            <div className="flex items-start justify-between gap-4 mb-6 pb-5 border-b border-white/[0.08]">
              <div className="flex items-center gap-4 min-w-0">
                {/* Year badge */}
                <div className="shrink-0 w-14 h-14 rounded-xl bg-[#3DA9FC]/10 border border-[#3DA9FC]/30 flex flex-col items-center justify-center">
                  <Calendar className="w-3.5 h-3.5 text-[#3DA9FC] mb-0.5" />
                  <span className="text-base font-heading font-extrabold text-[#3DA9FC] leading-none">
                    {milestone.year}
                  </span>
                </div>

                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2 mb-1.5">
                    <Badge variant="cyan">{milestone.era}</Badge>
                    <Badge variant="glass">{milestone.categoryTag}</Badge>
                  </div>
                  <h2 className="text-xl lg:text-2xl font-heading font-bold text-[#F2F4F7] tracking-tight leading-tight">
                    {milestone.title}
                  </h2>
                  <p className="text-sm text-[#3DA9FC] font-medium mt-1 leading-snug">
                    {milestone.subtitle}
                  </p>
                </div>
              </div>

              {/* Impact + close */}
              <div className="shrink-0 flex flex-col items-end gap-2">
                <button
                  onClick={onClose}
                  className="p-2 rounded-lg bg-white/[0.05] text-[#B6BDC7] hover:text-[#F2F4F7] hover:bg-white/[0.1] border border-white/10 transition-colors"
                  title="Colapsar"
                >
                  <ChevronUp className="w-4 h-4" />
                </button>
                <div className="flex items-center gap-1.5 text-[10px] font-mono text-[#3DA9FC]">
                  <Sparkles className="w-3 h-3" />
                  <span>Impacto {milestone.impactScore}/100</span>
                </div>
                {/* Impact bar */}
                <div className="w-20 h-1 rounded-full bg-white/10 overflow-hidden">
                  <div
                    className="h-full bg-[#3DA9FC] rounded-full transition-all duration-700"
                    style={{ width: `${milestone.impactScore}%` }}
                  />
                </div>
              </div>
            </div>

            {/* ── Body: two columns ── */}
            <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-8 items-stretch">

              {/* LEFT column */}
              <div className="space-y-5">
                {/* Description */}
                <p className="text-sm text-[#B6BDC7] leading-relaxed">
                  {milestone.description}
                </p>

                {/* Key takeaways */}
                <div>
                  <h3 className="text-[10px] font-mono tracking-widest text-[#3DA9FC] uppercase font-bold mb-3">
                    PUNTOS CLAVE
                  </h3>
                  <div className="space-y-2">
                    {milestone.keyTakeaways.map((t, i) => (
                      <div key={i} className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#3DA9FC] shrink-0 mt-0.5" />
                        <span className="text-xs text-[#F2F4F7] leading-relaxed">{t}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Quote */}
                {milestone.quote && (
                  <div className="relative p-4 rounded-xl bg-[#3DA9FC]/[0.07] border border-[#3DA9FC]/20">
                    <QuoteIcon className="w-4 h-4 text-[#3DA9FC] opacity-40 absolute top-3 left-3" />
                    <div className="pl-5">
                      <p className="text-xs text-[#F2F4F7] italic leading-relaxed">
                        "{milestone.quote.text}"
                      </p>
                      <span className="block text-[10px] font-mono text-[#3DA9FC]/80 text-right mt-2">
                        — {milestone.quote.author}
                      </span>
                    </div>
                  </div>
                )}

                {/* Code snippet */}
                {milestone.codeSnippet && (
                  <div>
                    <div className="flex items-center gap-1.5 text-[10px] font-mono text-[#3DA9FC] mb-2 uppercase tracking-wider">
                      <Code className="w-3 h-3" />
                      <span>{milestone.codeSnippet.title}</span>
                    </div>
                    <div className="p-4 rounded-xl bg-[#070B14] border border-white/[0.07] font-mono text-xs text-cyan-400 overflow-x-auto">
                      <pre className="whitespace-pre">{milestone.codeSnippet.code}</pre>
                    </div>
                  </div>
                )}
              </div>

              {/* RIGHT column: image — stretches to match left content height */}
              <div 
                className="hidden lg:block relative min-h-[220px] self-stretch border-l border-white/5 bg-black/40 rounded-xl overflow-hidden cursor-zoom-in group"
                onClick={(e) => {
                  e.stopPropagation();
                  setIsLightboxOpen(true);
                }}
              >
                <img
                  src={milestone.imageUrl}
                  alt={milestone.title}
                  className="absolute inset-0 w-full h-full object-contain p-4 transition-transform duration-300 group-hover:scale-[1.03]"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0D1220]/80 via-transparent to-transparent pointer-events-none" />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-white/5 transition-colors pointer-events-none" />
                {/* year overlay on image */}
                <div className="absolute bottom-3 left-3 px-2.5 py-1 rounded-lg bg-[#0D1220]/80 backdrop-blur-sm border border-white/10">
                  <span className="text-xs font-mono font-bold text-[#3DA9FC]">{milestone.year}</span>
                </div>
              </div>
            </div>

            {/* ── Footer ── */}
            <div className="flex items-center justify-end pt-5 mt-5 border-t border-white/[0.08]">
              <Button variant="secondary" size="sm" onClick={() => onOpenDetail(milestone)}>
                <span>Ver Análisis Técnico Completo</span>
                <ArrowUpRight className="w-4 h-4 text-[#3DA9FC]" />
              </Button>
            </div>
          </div>
        </div>
      </div>

      {isLightboxOpen && (
        <ImageLightbox 
          imageUrl={milestone.imageUrl} 
          altText={milestone.title} 
          onClose={() => setIsLightboxOpen(false)} 
        />
      )}
    </div>
  );
};

