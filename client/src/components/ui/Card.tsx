import React, { HTMLAttributes } from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: 'glass' | 'solid' | 'interactive';
}

export const Card: React.FC<CardProps> = ({
  children,
  variant = 'glass',
  className,
  ...props
}) => {
  const baseStyles = 'rounded-2xl p-6 relative overflow-hidden';
  
  const variants = {
    glass: 'glass-panel',
    solid: 'bg-surface-100 border border-surface-200',
    interactive: 'glass-card cursor-pointer',
  };

  return (
    <div className={twMerge(clsx(baseStyles, variants[variant], className))} {...props}>
      {children}
    </div>
  );
};
