import React from 'react';

interface LoadingSpinnerProps {
  size?: 'sm' | 'md' | 'lg';
  label?: string;
}

export const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({
  size = 'md',
  label = 'Loading...'
}) => {
  const sizeClasses = {
    sm: 'text-xl',
    md: 'text-3xl',
    lg: 'text-5xl'
  };

  return (
    <div className="flex flex-col items-center justify-center p-8 text-outline gap-3">
      <span className={`material-symbols-outlined animate-spin text-primary ${sizeClasses[size]}`}>
        progress_activity
      </span>
      {label && <p className="text-sm font-medium text-on-surface-variant">{label}</p>}
    </div>
  );
};
