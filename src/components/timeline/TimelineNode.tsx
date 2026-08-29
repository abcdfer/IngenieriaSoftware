import React from 'react';

interface TimelineNodeProps {
  year: number;
  categoryTag: string;
  isActive?: boolean;
}

export const TimelineNode: React.FC<TimelineNodeProps> = ({ year, categoryTag, isActive = false }) => {
  return (
    <div className="flex flex-col items-start pr-6 lg:pr-10 min-w-[110px] lg:min-w-[140px] pt-1">
      <span className="text-[10px] font-mono tracking-widest text-[#3DA9FC] uppercase font-bold mb-0.5">
        {categoryTag}
      </span>
      <div className="flex items-center gap-3">
        <span className="text-2xl lg:text-3xl font-heading font-extrabold text-[#3DA9FC] tracking-tight">
          {year}
        </span>
        <div className="relative flex items-center justify-center">
          <div
            className={`w-3.5 h-3.5 rounded-full border-2 transition-all ${
              isActive
                ? 'bg-[#3DA9FC] border-white shadow-[0_0_12px_#3DA9FC]'
                : 'bg-[#0B0F19] border-[#3DA9FC]'
            }`}
          />
          {isActive && (
            <div className="absolute w-6 h-6 rounded-full bg-[#3DA9FC]/30 animate-ping" />
          )}
        </div>
      </div>
    </div>
  );
};
