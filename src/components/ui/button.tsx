import React from 'react';
import { cn } from '../../utils/cn';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'cyan' | 'secondary' | 'ghost' | 'outline';
  size?: 'sm' | 'md' | 'lg';
}

export const Button: React.FC<ButtonProps> = ({
  children,
  className,
  variant = 'primary',
  size = 'md',
  disabled,
  ...props
}) => {
  const baseStyles = 'inline-flex items-center justify-center font-body font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#3DA9FC]/50 disabled:opacity-40 disabled:pointer-events-none rounded-lg';

  const sizeStyles = {
    sm: 'px-3 py-1.5 text-xs gap-1.5',
    md: 'px-4 py-2 text-sm gap-2',
    lg: 'px-6 py-3 text-base gap-2.5',
  };

  const variantStyles = {
    primary: 'bg-[#3DA9FC] text-white hover:bg-[#53b4fe] active:scale-[0.98] shadow-lg shadow-[#3DA9FC]/25',
    cyan: 'bg-[#3DA9FC] text-white hover:bg-[#53b4fe] active:scale-[0.98] shadow-lg shadow-[#3DA9FC]/25',
    secondary: 'bg-white/[0.08] text-[#F2F4F7] border border-white/10 hover:bg-white/[0.12] hover:border-white/20',
    ghost: 'text-[#B6BDC7] hover:text-[#F2F4F7] hover:bg-white/[0.05]',
    outline: 'border border-[#3DA9FC]/50 text-[#F2F4F7] hover:bg-[#3DA9FC]/10 hover:border-[#3DA9FC]',
  };

  return (
    <button
      className={cn(baseStyles, sizeStyles[size], variantStyles[variant], className)}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  );
};
