import React from 'react';
import { Milestone } from '../../types/timeline';
import { TimelineNode } from './TimelineNode';
import { TimelineCard } from './TimelineCard';
import { Layers } from 'lucide-react';

interface TimelineContainerProps {
  milestones: Milestone[];
  onOpenDetail: (milestone: Milestone) => void;
}

export const TimelineContainer: React.FC<TimelineContainerProps> = ({ milestones, onOpenDetail }) => {
  const eras = [
    {
      id: '2010-2012',
      title: 'ETAPA 1: 2010 — 2012',
      subtitle: 'La Nube, la Mentalidad Empresarial y el Renderizado Client-Side',
    },
    {
      id: '2013-2016',
      title: 'ETAPA 2: 2013 — 2016',
      subtitle: 'Contenedores, Serverless y la Masificación de IA',
    },
    {
      id: '2017-2020',
      title: 'ETAPA 3: 2017 — 2020',
      subtitle: 'Rendimiento Nativo Web, Transformers y la Revolución Generativa',
    },
  ];

  return (
    <div className="relative w-full py-8">
      <div className="absolute left-[130px] lg:left-[170px] top-12 bottom-12 w-[2px] bg-gradient-to-b from-[#3DA9FC] via-[#3DA9FC]/50 to-[#3DA9FC]/10 pointer-events-none hidden sm:block" />

      {eras.map((era) => {
        const eraMilestones = milestones.filter((m) => m.era === era.id);
        if (eraMilestones.length === 0) return null;

        return (
          <div key={era.id} className="mb-20">
            <div className="glass-panel p-4 lg:p-6 rounded-xl border border-white/10 mb-10 flex items-center gap-4 bg-white/[0.03]">
              <div className="w-10 h-10 rounded-lg bg-[#3DA9FC]/15 border border-[#3DA9FC]/40 flex items-center justify-center text-[#3DA9FC] font-mono font-bold text-sm shrink-0">
                <Layers className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-lg lg:text-xl font-heading font-bold text-[#F2F4F7]">
                  {era.title}
                </h3>
                <p className="text-xs lg:text-sm text-[#B6BDC7]">
                  {era.subtitle}
                </p>
              </div>
            </div>

            <div className="space-y-12">
              {eraMilestones.map((milestone) => (
                <div key={milestone.id} className="flex flex-col sm:flex-row items-start gap-4 sm:gap-6">
                  <TimelineNode year={milestone.year} categoryTag={milestone.categoryTag} isActive />
                  <div className="flex-1 w-full">
                    <TimelineCard milestone={milestone} onOpenDetail={onOpenDetail} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
};
