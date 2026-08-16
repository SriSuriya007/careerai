import React from 'react';
import { Button } from './Button';

interface ErrorMessageProps {
  title?: string;
  message: string;
  onRetry?: () => void;
}

export const ErrorMessage: React.FC<ErrorMessageProps> = ({
  title = 'Something went wrong',
  message,
  onRetry
}) => {
  return (
    <div className="flex flex-col items-center justify-center p-8 text-center bg-error-container/30 border border-error-container rounded-2xl my-4">
      <div className="w-12 h-12 rounded-full bg-error-container text-on-error-container flex items-center justify-center mb-3">
        <span className="material-symbols-outlined text-2xl">warning</span>
      </div>
      <h3 className="text-base font-semibold text-on-error-container mb-1">{title}</h3>
      <p className="text-sm text-on-surface-variant max-w-md mb-4">{message}</p>
      {onRetry && (
        <Button variant="outline" size="sm" onClick={onRetry} icon="refresh">
          Try Again
        </Button>
      )}
    </div>
  );
};
