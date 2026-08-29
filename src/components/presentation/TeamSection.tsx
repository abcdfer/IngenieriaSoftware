import React from 'react';
import { Shield, Users } from 'lucide-react';
import { PRESENTERS } from '../../data/team';

export const TeamSection: React.FC = () => {
  return (
    <section className="w-full max-w-7xl mx-auto py-16 px-4 lg:px-8">
      <div className="glass-panel p-8 lg:p-12 rounded-3xl border border-white/10 relative overflow-hidden">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-lg bg-[#3DA9FC]/20 border border-[#3DA9FC]/40 flex items-center justify-center text-[#3DA9FC]">
            <Users className="w-5 h-5" />
          </div>
          <div>
            <span className="text-xs font-mono tracking-widest text-[#3DA9FC] uppercase font-bold">
              GRUPO EXPOSITOR
            </span>
            <h2 className="text-2xl lg:text-3xl font-heading font-bold text-[#F2F4F7]">
              Equipo de Presentación
            </h2>
          </div>
        </div>

        <p className="text-sm text-[#B6BDC7] max-w-3xl leading-relaxed mb-8">
          Continuación del proyecto de historia e ingeniería de software, enfocado en los avances de la década de 2010 a 2020.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PRESENTERS.map((presenter) => (
            <div
              key={presenter.name}
              className="p-6 rounded-2xl bg-white/[0.03] border border-white/10 glass-card-hover flex flex-col justify-between"
            >
              <div>
                <div className="w-12 h-12 rounded-xl bg-[#3DA9FC]/15 border border-[#3DA9FC]/40 text-[#3DA9FC] font-heading font-bold text-lg flex items-center justify-center mb-4">
                  {presenter.initials}
                </div>
                <h3 className="text-lg font-heading font-bold text-[#F2F4F7] mb-1">
                  {presenter.name}
                </h3>
                <p className="text-xs font-mono text-[#3DA9FC] mb-3">
                  {presenter.role}
                </p>
                <p className="text-xs text-[#B6BDC7] leading-relaxed">
                  Exposición sobre la transición a la nube, contenedores, inteligencia artificial y aceleración digital.
                </p>
              </div>

              <div className="pt-4 border-t border-white/10 mt-6 flex items-center justify-between text-[10px] font-mono text-[#B6BDC7]">
                <span className="flex items-center gap-1">
                  <Shield className="w-3 h-3 text-[#3DA9FC]" /> Verified Presenter
                </span>
                <span>2010s Timeline</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
