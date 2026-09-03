import React from 'react';

interface TimelineNodeProps {
  year: number;
  categoryTag: string;
  isActive?: boolean;
  onClick?: () => void;
}

export const TimelineNode: React.FC<TimelineNodeProps> = ({
  year,
  categoryTag,
  isActive = false,
  onClick,
}) => {
  return (
    <button
      onClick={onClick}
      className={`flex flex-col items-start w-[154px] lg:w-[194px] shrink-0 pt-1 group cursor-pointer select-none focus:outline-none transition-opacity duration-200 ${
        isActive ? 'opacity-100' : 'opacity-70 hover:opacity-100'
      }`}
    >
      <span
        className={`text-[10px] font-mono tracking-widest uppercase font-bold mb-0.5 transition-colors duration-200 ${
          isActive ? 'text-[#3DA9FC]' : 'text-[#B6BDC7] group-hover:text-[#3DA9FC]'
        }`}
      >
        {categoryTag}
      </span>
      <div className="flex items-center gap-3">
        <span
          className={`text-2xl lg:text-3xl font-heading font-extrabold tracking-tight transition-colors duration-200 ${
            isActive ? 'text-[#3DA9FC]' : 'text-[#B6BDC7] group-hover:text-[#3DA9FC]'
          }`}
        >
          {year}
        </span>
        <div className="relative flex items-center justify-center">
          <div
            className={`w-3.5 h-3.5 rounded-full border-2 transition-all duration-300 ${
              isActive
                ? 'bg-[#3DA9FC] border-white shadow-[0_0_12px_#3DA9FC]'
                : 'bg-[#0B0F19] border-[#3DA9FC] group-hover:bg-[#3DA9FC]/40'
            }`}
          />
          {isActive && (
            <div className="absolute w-6 h-6 rounded-full bg-[#3DA9FC]/30 animate-ping" />
          )}
        </div>
      </div>
    </button>
  );
};
