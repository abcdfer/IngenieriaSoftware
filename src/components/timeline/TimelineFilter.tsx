import React from 'react';
import { Search, Filter, Cpu, Cloud, Globe, BookOpen, Sparkles } from 'lucide-react';
import { CategoryGroup } from '../../types/timeline';

interface TimelineFilterProps {
  selectedGroup: CategoryGroup;
  onSelectGroup: (group: CategoryGroup) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  activeCount: number;
  totalCount: number;
}

export const TimelineFilter: React.FC<TimelineFilterProps> = ({
  selectedGroup,
  onSelectGroup,
  searchQuery,
  onSearchChange,
  activeCount,
  totalCount,
}) => {
  const categories: { id: CategoryGroup; label: string; icon: React.ElementType }[] = [
    { id: 'all', label: 'Todos los Hitos', icon: Sparkles },
    { id: 'cloud-devops', label: 'Nube & DevOps', icon: Cloud },
    { id: 'ai-ml', label: 'Inteligencia Artificial', icon: Cpu },
    { id: 'web-frontend', label: 'Web & Frontend', icon: Globe },
    { id: 'engineering-standards', label: 'Estándares & Arquitectura', icon: BookOpen },
  ];

  return (
    <div className="w-full glass-panel p-4 rounded-xl mb-12 border border-white/10">
      <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
        <div className="relative w-full lg:w-72">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#B6BDC7]" />
          <input
            type="text"
            placeholder="Buscar hito, tecnología o año..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full pl-9 pr-4 py-2 text-xs bg-white/[0.05] border border-white/10 rounded-lg text-[#F2F4F7] placeholder-[#B6BDC7] focus:outline-none focus:border-[#3DA9FC]/60 transition-colors"
          />
        </div>

        <div className="flex flex-wrap gap-2 items-center w-full lg:w-auto">
          {categories.map((cat) => {
            const Icon = cat.icon;
            const isSelected = selectedGroup === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => onSelectGroup(cat.id)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                  isSelected
                    ? 'bg-[#3DA9FC] text-white shadow-md shadow-[#3DA9FC]/20'
                    : 'bg-white/[0.04] text-[#B6BDC7] hover:text-[#F2F4F7] hover:bg-white/[0.08] border border-white/10'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>

        <div className="text-xs font-mono text-[#B6BDC7] flex items-center gap-1.5 self-end lg:self-center">
          <Filter className="w-3.5 h-3.5 text-[#3DA9FC]" />
          <span>Mostrando {activeCount} de {totalCount} hitos</span>
        </div>
      </div>
    </div>
  );
};
