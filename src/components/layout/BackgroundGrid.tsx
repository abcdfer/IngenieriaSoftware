import React from 'react';

export const BackgroundGrid: React.FC = () => {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      <div className="absolute inset-0 bg-tech-grid opacity-30" />
      <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-[#3DA9FC]/[0.05] rounded-full blur-[140px]" />
      <div className="absolute bottom-1/3 right-1/4 w-[700px] h-[700px] bg-blue-600/[0.04] rounded-full blur-[160px]" />
    </div>
  );
};
