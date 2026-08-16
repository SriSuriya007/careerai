import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'text' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
  icon?: string;
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  isLoading = false,
  icon,
  children,
  className = '',
  disabled,
  ...props
}) => {
  const baseStyles = 'inline-flex items-center justify-center font-bold rounded-xl transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#EC7C22]/50 focus:ring-offset-2 focus:ring-offset-[#080808] disabled:opacity-50 disabled:cursor-not-allowed';

  const variantStyles = {
    primary: 'bg-gradient-to-r from-[#EC7C22] to-[#A4510E] text-white shadow-lg shadow-amber-950/40 hover:scale-[1.02] hover:shadow-amber-500/20 active:scale-[0.98] border border-amber-400/20',
    secondary: 'bg-gradient-to-r from-[#A4510E] to-[#EC7C22] text-white shadow-md hover:scale-[1.02] active:scale-[0.98]',
    outline: 'border border-white/15 bg-white/5 text-[#FFFDFB] hover:bg-white/10 hover:border-[#EC7C22]/50',
    text: 'text-[#EC7C22] hover:bg-white/5',
    danger: 'bg-red-900/40 border border-red-500/30 text-red-300 hover:bg-red-800/60'
  };

  const sizeStyles = {
    sm: 'px-3 py-1.5 text-xs gap-1.5',
    md: 'px-4 py-2 text-sm gap-2',
    lg: 'px-6 py-3 text-base gap-2.5'
  };

  return (
    <button
      className={`${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]} ${className}`}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading ? (
        <span className="material-symbols-outlined animate-spin text-lg">progress_activity</span>
      ) : icon ? (
        <span className="material-symbols-outlined text-lg">{icon}</span>
      ) : null}
      <span>{children}</span>
    </button>
  );
};
