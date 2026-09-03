import React, { useState } from 'react';
import { Milestone } from '../../types/timeline';
import { TimelineNode } from './TimelineNode';
import { MilestoneSlidePanel } from './MilestoneSlidePanel';
import { Layers } from 'lucide-react';

interface TimelineContainerProps {
  milestones: Milestone[];
  onOpenDetail: (milestone: Milestone) => void;
}

export const TimelineContainer: React.FC<TimelineContainerProps> = ({ milestones, onOpenDetail }) => {
  const [activeId, setActiveId] = useState<string | null>(null);

  const handleNodeClick = (id: string) => {
    setActiveId((prev) => (prev === id ? null : id));
  };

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
      <div className="absolute left-[126px] lg:left-[166px] top-12 bottom-12 w-[2px] bg-gradient-to-b from-[#3DA9FC] via-[#3DA9FC]/50 to-[#3DA9FC]/10 pointer-events-none hidden sm:block" />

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

            <div className="space-y-5">
              {eraMilestones.map((milestone) => {
                const isActive = activeId === milestone.id;
                return (
                  <div key={milestone.id}>
                    {/* Node row */}
                    <div className="flex flex-col sm:flex-row items-center gap-0 sm:gap-0">
                      <TimelineNode
                        year={milestone.year}
                        categoryTag={milestone.categoryTag}
                        isActive={isActive}
                        onClick={() => handleNodeClick(milestone.id)}
                      />
                      {/* Collapsed hint */}
                      {!isActive && (
                        <div
                          className="flex-1 flex items-center cursor-pointer group"
                          onClick={() => handleNodeClick(milestone.id)}
                        >
                          <div className="glass-panel px-5 py-3.5 rounded-xl border border-white/[0.08] bg-white/[0.02] flex items-center justify-between w-full group-hover:border-[#3DA9FC]/30 group-hover:bg-white/[0.04] transition-all duration-200">
                            <div>
                              <p className="text-sm font-heading font-semibold text-[#B6BDC7] group-hover:text-[#F2F4F7] transition-colors">
                                {milestone.title}
                              </p>
                              <p className="text-xs font-mono text-[#3DA9FC]/70 mt-0.5">
                                {milestone.subtitle}
                              </p>
                            </div>
                            <span className="text-[10px] font-mono text-[#B6BDC7] group-hover:text-[#3DA9FC] transition-colors ml-4 shrink-0">
                              Clic para ver →
                            </span>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Expanded slide panel */}
                    <MilestoneSlidePanel
                      milestone={milestone}
                      isOpen={isActive}
                      onOpenDetail={onOpenDetail}
                      onClose={() => setActiveId(null)}
                    />
                  </div>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
};
