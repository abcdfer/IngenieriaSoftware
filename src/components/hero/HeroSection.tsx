import React from 'react';
import { ArrowRight, Terminal, Cpu, Cloud, Sparkles } from 'lucide-react';
import { Button } from '../ui/button';
import { PRESENTATION_INTRO, PRESENTERS } from '../../data/team';

interface HeroSectionProps {
  onStartExploring: () => void;
  onOpenTeam: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onStartExploring, onOpenTeam }) => {
  return (
    <section className="relative h-screen flex flex-col justify-between pt-20 lg:pt-24 pb-6 px-4 lg:px-8 overflow-hidden w-full">
      <div className="absolute inset-0 pointer-events-none -z-10 overflow-hidden w-full h-full">
        <img
          src="/images/hero-bg.jpg"
          alt="Cybernetic Globe Network Background"
          className="w-full h-full object-cover object-center opacity-45 mix-blend-screen scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B0F19]/80 via-[#0B0F19]/40 to-[#0B0F19]/65" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0B0F19]/25 via-transparent to-[#0B0F19]" />
      </div>

      <div className="max-w-7xl mx-auto w-full flex-1 flex flex-col justify-between">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center my-auto py-8 z-10">
          
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            
            <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/[0.06] border border-white/10 text-xs sm:text-sm font-mono mb-6 backdrop-blur-md">
              <span className="w-2.5 h-2.5 rounded-full bg-[#3DA9FC] animate-ping" />
              <span className="text-[#3DA9FC] font-bold uppercase tracking-wider">
                DÉCADA DE 2010 — 2020
              </span>
            </div>

            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-heading font-extrabold text-[#F2F4F7] tracking-tight leading-[1.05] mb-6">
              EL SOFTWARE <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#3DA9FC] via-[#53b4fe] to-[#3DA9FC] uppercase">
                DEVORÓ EL MUNDO
              </span>
            </h1>

            <p className="text-lg sm:text-xl lg:text-2xl text-[#B6BDC7] font-body leading-relaxed max-w-xl mb-8 font-normal">
              {PRESENTATION_INTRO.subheadline} El momento exacto en que el software abandonó los límites de una sola máquina para convertirse en la infraestructura crítica global.
            </p>

            <div className="flex flex-wrap gap-4 items-center mb-10">
              <Button variant="cyan" size="lg" onClick={onStartExploring} className="rounded-full px-8 py-3.5 text-base font-semibold shadow-lg shadow-[#3DA9FC]/25">
                <span>Explorar Cronología</span>
                <ArrowRight className="w-5 h-5" />
              </Button>
              <Button variant="secondary" size="lg" onClick={onOpenTeam} className="rounded-full px-7 py-3.5 text-base font-medium backdrop-blur-md">
                <span>Ver Presentadores</span>
              </Button>
            </div>

            <div className="flex flex-wrap items-center gap-4 sm:gap-8 pt-6 border-t border-white/10 text-xs sm:text-sm font-mono text-[#B6BDC7]">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#3DA9FC]" />
                <span>Nube & DevOps</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#3DA9FC]" />
                <span>AI & Transformers</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#3DA9FC]" />
                <span>WebAssembly</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#3DA9FC]" />
                <span>Serverless</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 relative">
            <div className="absolute -inset-1 bg-gradient-to-r from-[#3DA9FC]/40 to-blue-600/30 rounded-3xl blur-2xl opacity-60 pointer-events-none" />

            <div className="relative glass-panel rounded-3xl border border-white/15 p-6 lg:p-8 shadow-2xl overflow-hidden backdrop-blur-xl">
              
              <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-6">
                <div className="flex items-center gap-2.5">
                  <Terminal className="w-5 h-5 text-[#3DA9FC]" />
                  <span className="text-sm font-mono font-bold text-[#F2F4F7]">
                    &gt;_ SYSTEM_EVOLUTION_2010s
                  </span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                  <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
                  <span className="w-2.5 h-2.5 rounded-full bg-green-500/80" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 mb-6">
                <div className="p-4 rounded-xl bg-white/[0.04] border border-white/10">
                  <div className="flex items-center gap-1.5 text-xs sm:text-sm text-[#3DA9FC] font-mono mb-1">
                    <Cloud className="w-4 h-4" />
                    <span>Cloud Azure</span>
                  </div>
                  <span className="text-2xl font-heading font-extrabold text-[#F2F4F7]">99.9%</span>
                  <span className="block text-xs text-[#B6BDC7]">SLA en 21 Países</span>
                </div>

                <div className="p-4 rounded-xl bg-white/[0.04] border border-white/10">
                  <div className="flex items-center gap-1.5 text-xs sm:text-sm text-[#3DA9FC] font-mono mb-1">
                    <Cpu className="w-4 h-4" />
                    <span>GPT-3 & LLM</span>
                  </div>
                  <span className="text-2xl font-heading font-extrabold text-[#F2F4F7]">175B</span>
                  <span className="block text-xs text-[#B6BDC7]">Parámetros Few-Shot</span>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-[#0B0F19]/90 border border-white/10 font-mono text-xs sm:text-sm text-[#3DA9FC] mb-6 space-y-2 overflow-x-auto">
                <div className="text-[#B6BDC7]">$ init software-decade --era 2010-2020</div>
                <div className="text-green-400">[SUCCESS] Cloud Elasticity Online</div>
                <div className="text-[#3DA9FC]">[2013] Docker Containerization Loaded</div>
                <div className="text-[#3DA9FC]">[2017] Attention Mechanism Transformer Active</div>
                <div className="text-white font-bold">[READY] All Systems Operational</div>
              </div>

              <div className="p-4 rounded-xl bg-white/[0.03] border border-white/10">
                <div className="flex items-center justify-between mb-2.5">
                  <span className="text-xs sm:text-sm font-mono font-semibold text-[#B6BDC7]">EQUIPO EXPOSITOR</span>
                  <Sparkles className="w-4 h-4 text-[#3DA9FC]" />
                </div>
                <div className="flex flex-wrap gap-2">
                  {PRESENTERS.map((p) => (
                    <span key={p.name} className="px-3 py-1.5 rounded-lg bg-[#3DA9FC]/15 border border-[#3DA9FC]/30 text-xs sm:text-sm font-mono font-semibold text-[#F2F4F7]">
                      {p.name}
                    </span>
                  ))}
                </div>
              </div>

            </div>
          </div>

        </div>

        <div className="flex justify-center items-center pt-4 z-10">
          <div className="w-6 h-10 rounded-full border-2 border-white/20 p-1 flex justify-center items-start backdrop-blur-sm">
            <div className="w-1.5 h-3 rounded-full bg-[#3DA9FC] animate-bounce" />
          </div>
        </div>
      </div>
    </section>
  );
};
