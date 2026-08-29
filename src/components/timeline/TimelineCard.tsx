import React from 'react';
import { ArrowUpRight, Code, Sparkles, Quote as QuoteIcon } from 'lucide-react';
import { Milestone } from '../../types/timeline';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';

interface TimelineCardProps {
  milestone: Milestone;
  onOpenDetail: (milestone: Milestone) => void;
}

export const TimelineCard: React.FC<TimelineCardProps> = ({ milestone, onOpenDetail }) => {
  return (
    <div className="w-full group">
      <div className="glass-panel p-6 lg:p-8 rounded-2xl border border-white/10 glass-card-hover relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-[#3DA9FC]/[0.03] rounded-bl-full pointer-events-none group-hover:bg-[#3DA9FC]/[0.08] transition-colors" />

        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-2">
            <Badge variant="cyan">{milestone.era}</Badge>
            <Badge variant="glass">{milestone.categoryTag}</Badge>
          </div>
          <div className="flex items-center gap-1 text-xs font-mono text-[#3DA9FC]">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Impacto: {milestone.impactScore}/100</span>
          </div>
        </div>

        <h2 className="text-2xl lg:text-3xl font-heading font-bold text-[#F2F4F7] tracking-tight mb-2 group-hover:text-white transition-colors">
          {milestone.title}
        </h2>

        <p className="text-sm font-body font-medium text-[#3DA9FC] mb-4">
          {milestone.subtitle}
        </p>

        <p className="text-sm lg:text-base text-[#B6BDC7] leading-relaxed mb-6">
          {milestone.description}
        </p>

        <div className="relative rounded-xl overflow-hidden border border-white/10 mb-6 max-h-80 group/img">
          <img
            src={milestone.imageUrl}
            alt={milestone.title}
            className="w-full h-64 lg:h-72 object-cover object-center group-hover/img:scale-105 transition-transform duration-500"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F19] via-transparent to-transparent opacity-80" />
          
          {milestone.quote && (
            <div className="absolute bottom-3 left-3 right-3 p-3 rounded-lg bg-[#0B0F19]/85 backdrop-blur-md border border-white/10 text-xs">
              <div className="flex gap-2 items-start text-[#F2F4F7] italic">
                <QuoteIcon className="w-4 h-4 text-[#3DA9FC] shrink-0 mt-0.5" />
                <p>"{milestone.quote.text}"</p>
              </div>
              <span className="block text-[10px] font-mono text-[#B6BDC7] text-right mt-1 font-normal">
                — {milestone.quote.author}
              </span>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-2 mb-6">
          {milestone.keyTakeaways.map((takeaway, idx) => (
            <div key={idx} className="p-3 rounded-lg bg-white/[0.03] border border-white/5 text-xs text-[#B6BDC7] flex items-start gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#3DA9FC] mt-1.5 shrink-0" />
              <span>{takeaway}</span>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-white/10">
          {milestone.codeSnippet ? (
            <div className="flex items-center gap-1.5 text-xs font-mono text-[#3DA9FC]">
              <Code className="w-4 h-4" />
              <span>{milestone.codeSnippet.title}</span>
            </div>
          ) : (
            <div />
          )}

          <Button variant="secondary" size="sm" onClick={() => onOpenDetail(milestone)}>
            <span>Ver Análisis Técnico</span>
            <ArrowUpRight className="w-4 h-4 text-[#3DA9FC]" />
          </Button>
        </div>
      </div>
    </div>
  );
};
