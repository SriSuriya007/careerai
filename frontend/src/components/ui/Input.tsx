import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
  icon?: string;
}

export const Input: React.FC<InputProps> = ({
  label,
  error,
  helperText,
  icon,
  className = '',
  id,
  ...props
}) => {
  const inputId = id || (label ? label.toLowerCase().replace(/\s+/g, '-') : undefined);

  return (
    <div className="w-full flex flex-col gap-1.5">
      {label && (
        <label htmlFor={inputId} className="text-[11px] font-extrabold text-neutral-400 uppercase tracking-wider">
          {label}
        </label>
      )}
      <div className="relative flex items-center">
        {icon && (
          <span className="material-symbols-outlined absolute left-3 text-neutral-400 text-xl pointer-events-none">
            {icon}
          </span>
        )}
        <input
          id={inputId}
          className={`w-full bg-[#181818] border ${
            error ? 'border-red-500 ring-1 ring-red-500' : 'border-white/10 focus:border-[#EC7C22] focus:ring-1 focus:ring-[#EC7C22]'
          } rounded-xl ${icon ? 'pl-10' : 'px-3.5'} py-2.5 text-sm text-[#FFFDFB] placeholder:text-neutral-500 transition-all outline-none ${className}`}
          {...props}
        />
      </div>
      {error ? (
        <span className="text-xs text-error font-medium flex items-center gap-1">
          <span className="material-symbols-outlined text-sm">error</span> {error}
        </span>
      ) : helperText ? (
        <span className="text-xs text-outline">{helperText}</span>
      ) : null}
    </div>
  );
};
