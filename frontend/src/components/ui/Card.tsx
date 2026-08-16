import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  hoverable?: boolean;
}

export const Card: React.FC<CardProps> = ({
  children,
  className = '',
  onClick,
  hoverable = false
}) => {
  return (
    <div
      onClick={onClick}
      className={`bg-[#121212]/80 backdrop-blur-xl border border-white/10 rounded-2xl p-6 shadow-2xl text-[#FFFDFB] ${
        hoverable ? 'hover:border-[#EC7C22]/50 hover:shadow-amber-950/30 hover:-translate-y-1 transition-all duration-300 cursor-pointer' : ''
      } ${className}`}
    >
      {children}
    </div>
  );
};
