'use client';

import { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  gradient?: 'steel' | 'teal' | 'coral' | 'none';
}

export function Card({
  children,
  className = '',
  hover = true,
  gradient = 'none',
}: CardProps) {
  const gradients = {
    steel: 'hover:border-steel-500/50',
    teal: 'hover:border-teal-500/50',
    coral: 'hover:border-coral-500/50',
    none: '',
  };

  return (
    <div
      className={`glass rounded-2xl p-6 md:p-8 transition-all duration-500 ${
        hover ? 'hover:bg-white/10 cursor-pointer' : ''
      } ${gradients[gradient]} ${className}`}
    >
      {children}
    </div>
  );
}

interface CardHeaderProps {
  icon?: string;
  title: string;
  subtitle?: string;
}

export function CardHeader({ icon, title, subtitle }: CardHeaderProps) {
  return (
    <div className="mb-4">
      {icon && (
        <div className="text-4xl mb-3 group-hover:scale-110 transition-transform duration-300">
          {icon}
        </div>
      )}
      <h3 className="text-xl font-display font-semibold text-white group-hover:text-steel-200 transition-colors">
        {title}
      </h3>
      {subtitle && (
        <p className="text-sm text-steel-500 mt-1">{subtitle}</p>
      )}
    </div>
  );
}

interface CardContentProps {
  children: ReactNode;
}

export function CardContent({ children }: CardContentProps) {
  return (
    <div className="text-steel-400 text-sm leading-relaxed">{children}</div>
  );
}
