import React from 'react';
import { clsx } from 'clsx';

interface SpinnerProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const Spinner: React.FC<SpinnerProps> = ({ size = 'md', className }) => {
  const sizes = {
    sm: 'w-4 h-4',
    md: 'w-8 h-8',
    lg: 'w-12 h-12',
  };

  return (
    <div className={clsx('relative inline-flex items-center justify-center', sizes[size], className)}>
      <div className="absolute inset-0 rounded-full border-2 border-primary-500/20" />
      <div className="absolute inset-0 rounded-full border-2 border-primary-500 border-t-transparent animate-spin" />
    </div>
  );
};
