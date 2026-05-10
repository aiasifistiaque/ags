'use client';

import { cn } from '@/lib/utils';

interface ProgressBarProps {
  value: number;
  max?: number;
  label?: string;
  color?: 'primary' | 'accent';
  showPercentage?: boolean;
  className?: string;
  size?: 'sm' | 'md';
}

export function ProgressBar({
  value,
  max = 100,
  label,
  color = 'primary',
  showPercentage = false,
  className,
  size = 'md',
}: ProgressBarProps) {
  const percentage = Math.min(100, Math.max(0, (value / max) * 100));

  return (
    <div className={cn('w-full', className)}>
      {(label || showPercentage) && (
        <div className="flex items-center justify-between mb-1.5">
          {label && <span className="text-xs font-medium text-gray-600">{label}</span>}
          {showPercentage && (
            <span className="text-xs font-bold text-primary">{Math.round(percentage)}%</span>
          )}
        </div>
      )}
      <div
        className={cn(
          'w-full bg-gray-100 rounded-full overflow-hidden',
          size === 'sm' ? 'h-1.5' : 'h-2.5'
        )}
      >
        <div
          className={cn(
            'h-full rounded-full transition-all duration-700',
            color === 'primary' ? 'bg-primary' : 'bg-accent'
          )}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}
