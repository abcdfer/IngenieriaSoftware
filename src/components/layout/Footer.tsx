import React from 'react';
import { Cpu, Shield } from 'lucide-react';
import { PRESENTERS } from '../../data/team';

export const Footer: React.FC = () => {
  return (
    <footer className="w-full border-t border-white/10 bg-[#0B0F19] text-[#B6BDC7] py-12 px-4 lg:px-8 mt-24">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded bg-[#3DA9FC]/20 border border-[#3DA9FC]/40 flex items-center justify-center text-[#3DA9FC]">
            <Cpu className="w-4 h-4" />
          </div>
          <div>
            <p className="font-heading font-semibold text-sm text-[#F2F4F7]">Software Evolution Timeline</p>
            <p className="text-xs text-[#B6BDC7]">Cronología de la Evolución del Software 2010s</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4 text-xs">
          <div className="flex items-center gap-1.5 text-[#F2F4F7] font-medium">
            <Shield className="w-3.5 h-3.5 text-[#3DA9FC]" />
            <span>Presentado por:</span>
          </div>
          {PRESENTERS.map((p) => (
            <span key={p.name} className="px-2.5 py-1 rounded bg-white/[0.04] border border-white/10 text-xs text-[#F2F4F7]">
              {p.name}
            </span>
          ))}
        </div>

        <p className="text-xs text-[#B6BDC7]/60">
          Built with React, Vite & Tailwind CSS.
        </p>
      </div>
    </footer>
  );
};
