import React from 'react';
import { cn } from '../../utils/cn';

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'accent' | 'cyan' | 'glass' | 'outline' | 'secondary';
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  className,
  variant = 'glass',
  ...props
}) => {
  const baseStyles = 'inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-mono font-semibold tracking-wider uppercase rounded-md backdrop-blur-sm';

  const variantStyles = {
    accent: 'bg-[#3DA9FC]/15 text-[#3DA9FC] border border-[#3DA9FC]/30',
    cyan: 'bg-[#3DA9FC]/15 text-[#3DA9FC] border border-[#3DA9FC]/30',
    glass: 'bg-white/[0.06] text-[#F2F4F7] border border-white/10',
    outline: 'border border-white/20 text-[#B6BDC7]',
    secondary: 'bg-blue-500/10 text-blue-400 border border-blue-500/20',
  };

  return (
    <span className={cn(baseStyles, variantStyles[variant], className)} {...props}>
      {children}
    </span>
  );
};
