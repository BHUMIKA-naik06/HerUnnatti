import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  onClick?: () => void;
  gradient?: string;
}

export default function Card({
  children,
  className = '',
  hover = false,
  onClick,
  gradient,
}: CardProps) {
  return (
    <div
      onClick={onClick}
      className={`
        bg-white rounded-3xl shadow-sm border border-pink-50
        ${hover ? 'hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer' : ''}
        ${gradient ? gradient : ''}
        ${className}
      `}
    >
      {children}
    </div>
  );
}
