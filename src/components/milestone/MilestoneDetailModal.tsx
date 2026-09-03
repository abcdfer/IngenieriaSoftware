import React, { useEffect, useState } from 'react';
import { X, Code, Sparkles, Quote as QuoteIcon, CheckCircle2, TrendingUp, Building2, Zap, ArrowRight, BookOpen, Layers } from 'lucide-react';
import { Milestone } from '../../types/timeline';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { ImageLightbox } from '../ui/ImageLightbox';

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
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!milestone) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 lg:p-8 bg-black/90 backdrop-blur-xl overflow-y-auto animate-in fade-in duration-300">
      <div className="relative w-full max-w-6xl glass-panel rounded-2xl border border-[#3DA9FC]/30 shadow-2xl overflow-hidden max-h-[95vh] flex flex-col bg-[#070B14]">
        
        {/* Decorative glows */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#3DA9FC]/[0.05] rounded-bl-full pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-[#3DA9FC]/[0.03] rounded-tr-full pointer-events-none" />

        {/* --- Sticky Header --- */}
        <div className="flex items-start justify-between gap-4 p-6 lg:px-10 lg:py-8 border-b border-white/10 shrink-0 bg-[#0B101E]/80 backdrop-blur-md z-10">
          <div className="flex items-center gap-5">
            <div className="w-16 h-16 rounded-2xl bg-[#3DA9FC]/15 border border-[#3DA9FC]/40 flex items-center justify-center text-[#3DA9FC] font-heading font-extrabold text-2xl shrink-0 shadow-[0_0_20px_rgba(61,169,252,0.15)]">
              {milestone.year}
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <Badge variant="cyan">{milestone.era}</Badge>
                <Badge variant="glass">{milestone.categoryTag}</Badge>
                <div className="flex items-center gap-1.5 ml-2 text-xs font-mono text-[#3DA9FC]">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Impacto {milestone.impactScore}/100</span>
                </div>
              </div>
              <h2 className="text-2xl lg:text-3xl font-heading font-bold text-[#F2F4F7] tracking-tight leading-tight">
                {milestone.title}
              </h2>
              <p className="text-base text-[#3DA9FC] font-medium mt-1">
                {milestone.subtitle}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2.5 rounded-xl bg-white/[0.05] text-[#B6BDC7] hover:text-white hover:bg-white/[0.1] border border-white/10 transition-all hover:scale-105 shrink-0"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* --- Scrollable Content --- */}
        <div className="overflow-y-auto flex-1 p-6 lg:p-10 custom-scrollbar">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_400px] gap-10 items-start">
            
            {/* LEFT COLUMN: Main Narrative */}
            <div className="space-y-10">
              
              {/* Intro / Extended Description */}
              <section>
                <p className="text-lg text-[#F2F4F7] leading-relaxed font-medium">
                  {milestone.extendedDescription}
                </p>
              </section>

              {/* Quote */}
              {milestone.quote && (
                <div className="relative p-6 rounded-2xl bg-[#3DA9FC]/[0.05] border border-[#3DA9FC]/20">
                  <QuoteIcon className="w-8 h-8 text-[#3DA9FC] opacity-20 absolute top-4 left-4" />
                  <div className="pl-8 relative z-10">
                    <p className="text-lg text-[#F2F4F7] italic leading-relaxed">
                      "{milestone.quote.text}"
                    </p>
                    <span className="block text-sm font-mono text-[#3DA9FC] mt-3">
                      — {milestone.quote.author}
                    </span>
                  </div>
                </div>
              )}

              {/* Deep Dive */}
              {milestone.technicalDeepDive && (
                <section>
                  <h3 className="flex items-center gap-2 text-sm font-mono text-[#3DA9FC] uppercase font-bold tracking-widest mb-4">
                    <BookOpen className="w-4 h-4" /> Arquitectura y Fundamentos Técnicos
                  </h3>
                  <div className="prose prose-invert max-w-none">
                    <p className="text-base text-[#B6BDC7] leading-relaxed whitespace-pre-line">
                      {milestone.technicalDeepDive}
                    </p>
                  </div>
                </section>
              )}

              {/* Before / After */}
              {milestone.beforeAfter && (
                <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-5 rounded-xl bg-white/[0.02] border border-white/5">
                    <h4 className="text-xs font-mono text-[#B6BDC7] uppercase font-bold mb-3 flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-red-400/50" /> El Problema Antes
                    </h4>
                    <p className="text-sm text-[#94A3B8] leading-relaxed">
                      {milestone.beforeAfter.before}
                    </p>
                  </div>
                  <div className="p-5 rounded-xl bg-[#3DA9FC]/[0.05] border border-[#3DA9FC]/20">
                    <h4 className="text-xs font-mono text-[#3DA9FC] uppercase font-bold mb-3 flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-[#3DA9FC]" /> El Paradigma Después
                    </h4>
                    <p className="text-sm text-[#E2E8F0] leading-relaxed">
                      {milestone.beforeAfter.after}
                    </p>
                  </div>
                </section>
              )}

              {/* Legacy */}
              {milestone.legacy && (
                <section>
                  <h3 className="flex items-center gap-2 text-sm font-mono text-[#3DA9FC] uppercase font-bold tracking-widest mb-4">
                    <Layers className="w-4 h-4" /> Legado y Evolución
                  </h3>
                  <div className="p-5 rounded-xl bg-gradient-to-r from-white/[0.03] to-transparent border-l-2 border-[#3DA9FC]">
                    <p className="text-base text-[#B6BDC7] leading-relaxed">
                      {milestone.legacy}
                    </p>
                  </div>
                </section>
              )}
            </div>

            {/* RIGHT COLUMN: Sidebar Data */}
            <div className="space-y-8">
              
              {/* Image */}
              <div 
                className="relative rounded-2xl overflow-hidden border border-white/10 aspect-[4/3] shadow-lg bg-black/40 flex items-center justify-center p-2 cursor-zoom-in group"
                onClick={() => setIsLightboxOpen(true)}
              >
                <img
                  src={milestone.imageUrl}
                  alt={milestone.title}
                  className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-[1.02]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#070B14] via-transparent to-transparent opacity-80 pointer-events-none" />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-white/5 transition-colors pointer-events-none" />
              </div>

              {/* Metrics */}
              {milestone.metrics && milestone.metrics.length > 0 && (
                <section>
                  <h3 className="flex items-center gap-2 text-xs font-mono text-[#3DA9FC] uppercase font-bold tracking-widest mb-4">
                    <TrendingUp className="w-3.5 h-3.5" /> Métricas Clave
                  </h3>
                  <div className="grid grid-cols-2 gap-3">
                    {milestone.metrics.map((metric, idx) => (
                      <div key={idx} className="p-4 rounded-xl bg-white/[0.03] border border-white/5 flex flex-col justify-center">
                        <span className="text-lg font-heading font-bold text-[#F2F4F7] mb-1 leading-none">{metric.value}</span>
                        <span className="text-xs text-[#94A3B8] leading-tight">{metric.label}</span>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {/* Industry Impact */}
              {milestone.industryImpact && (
                <section>
                  <h3 className="flex items-center gap-2 text-xs font-mono text-[#3DA9FC] uppercase font-bold tracking-widest mb-3">
                    <Zap className="w-3.5 h-3.5" /> Impacto Industrial
                  </h3>
                  <p className="text-sm text-[#B6BDC7] leading-relaxed">
                    {milestone.industryImpact}
                  </p>
                </section>
              )}

              {/* Real World Cases */}
              {milestone.realWorldCases && milestone.realWorldCases.length > 0 && (
                <section>
                  <h3 className="flex items-center gap-2 text-xs font-mono text-[#3DA9FC] uppercase font-bold tracking-widest mb-3">
                    <Building2 className="w-3.5 h-3.5" /> Casos de Estudio Reales
                  </h3>
                  <ul className="space-y-3">
                    {milestone.realWorldCases.map((caseStudy, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-sm text-[#B6BDC7]">
                        <ArrowRight className="w-4 h-4 text-[#3DA9FC] shrink-0 mt-0.5" />
                        <span className="leading-relaxed">{caseStudy}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              {/* Related Tech */}
              {milestone.relatedTech && milestone.relatedTech.length > 0 && (
                <section>
                  <h3 className="text-xs font-mono text-[#3DA9FC] uppercase font-bold tracking-widest mb-3">
                    Ecosistema Relacionado
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {milestone.relatedTech.map((tech, idx) => (
                      <span key={idx} className="px-2.5 py-1 rounded-md bg-white/[0.05] border border-white/10 text-xs font-mono text-[#94A3B8]">
                        {tech}
                      </span>
                    ))}
                  </div>
                </section>
              )}

              {/* Code Snippet */}
              {milestone.codeSnippet && (
                <section>
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="flex items-center gap-2 text-xs font-mono text-[#3DA9FC] uppercase font-bold tracking-widest">
                      <Code className="w-3.5 h-3.5" /> Código Ilustrativo
                    </h3>
                  </div>
                  <div className="p-4 rounded-xl bg-[#030509] border border-white/10 font-mono text-xs text-cyan-400 overflow-x-auto shadow-inner">
                    <div className="mb-3 pb-2 border-b border-white/10 text-[10px] text-[#94A3B8] select-none">
                      {milestone.codeSnippet.title}
                    </div>
                    <pre className="whitespace-pre-wrap leading-relaxed">{milestone.codeSnippet.code}</pre>
                  </div>
                </section>
              )}

            </div>
          </div>
        </div>

        {/* --- Footer Controls --- */}
        <div className="flex flex-wrap items-center justify-between p-6 bg-[#0B101E] border-t border-white/10 shrink-0 gap-4">
          <div className="flex items-center gap-3">
            <Button 
              variant="outline" 
              size="sm" 
              onClick={onSelectPrev} 
              disabled={!onSelectPrev}
              className="bg-transparent"
            >
              ← Anterior
            </Button>
            <Button 
              variant="outline" 
              size="sm" 
              onClick={onSelectNext} 
              disabled={!onSelectNext}
              className="bg-transparent"
            >
              Siguiente →
            </Button>
          </div>
          <Button variant="primary" size="lg" onClick={onClose} className="w-full sm:w-auto px-8">
            Cerrar Informe
          </Button>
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
