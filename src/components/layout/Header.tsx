import React from 'react';
import { Terminal, Users } from 'lucide-react';
import { Button } from '../ui/button';

interface HeaderProps {
  onOpenTeamModal: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenTeamModal }) => {
  const handleScrollToHome = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleScrollToTimeline = () => {
    const el = document.getElementById('timeline-content');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className="absolute top-0 left-0 right-0 w-full bg-transparent max-w-7xl mx-auto px-4 lg:px-8 py-6 z-50">
      <div className="flex items-center justify-between gap-6">
        <div className="flex items-center gap-3.5 cursor-pointer" onClick={handleScrollToHome}>
          <div className="w-10 h-10 rounded-full bg-[#3DA9FC]/15 border border-[#3DA9FC]/35 flex items-center justify-center text-[#3DA9FC] shadow-md shadow-[#3DA9FC]/10">
            <Terminal className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-lg lg:text-xl font-heading font-extrabold text-[#F2F4F7] tracking-tight">
              Software<span className="text-[#3DA9FC]">2010s</span>
            </h1>
          </div>
        </div>

        <nav className="hidden md:flex items-center gap-10 text-sm lg:text-base font-body font-medium text-[#B6BDC7]">
          <button
            onClick={handleScrollToHome}
            className="hover:text-[#F2F4F7] transition-colors"
          >
            Inicio
          </button>
          <button
            onClick={handleScrollToTimeline}
            className="hover:text-[#F2F4F7] transition-colors text-[#3DA9FC] font-semibold"
          >
            Cronología
          </button>
          <button
            onClick={onOpenTeamModal}
            className="hover:text-[#F2F4F7] transition-colors"
          >
            Expositores
          </button>
        </nav>

        <div className="flex items-center gap-4">
          <Button variant="cyan" size="md" onClick={onOpenTeamModal} className="rounded-full px-6 py-2.5 text-sm font-semibold">
            <Users className="w-4 h-4" />
            <span>Equipo</span>
          </Button>
        </div>
      </div>
    </header>
  );
};
