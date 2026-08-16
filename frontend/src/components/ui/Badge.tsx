import React from 'react';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'neutral';
  size?: 'sm' | 'md';
  icon?: string;
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  icon,
  className = ''
}) => {
  const variantStyles = {
    primary: 'bg-[#EC7C22]/15 text-[#EC7C22] border border-[#EC7C22]/30 shadow-sm',
    secondary: 'bg-[#A4510E]/20 text-amber-200 border border-[#A4510E]/40',
    success: 'bg-[#EC7C22]/20 text-[#EC7C22] border border-[#EC7C22]/40 shadow-sm',
    warning: 'bg-amber-500/20 text-amber-300 border border-amber-500/30',
    error: 'bg-rose-950/40 text-rose-300 border border-rose-500/30',
    neutral: 'bg-white/5 text-neutral-300 border border-white/10'
  };

  const sizeStyles = {
    sm: 'px-2 py-0.5 text-xs',
    md: 'px-3 py-1 text-xs font-semibold'
  };

  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full ${variantStyles[variant]} ${sizeStyles[size]} ${className}`}
    >
      {icon && <span className="material-symbols-outlined text-sm">{icon}</span>}
      <span>{children}</span>
    </span>
  );
};
