import { cn } from '@/lib/utils';

type BadgeVariant = 'green' | 'amber' | 'blue' | 'gray' | 'red' | 'white';
type BadgeSize = 'sm' | 'md';

interface BadgeProps {
  variant?: BadgeVariant;
  size?: BadgeSize;
  className?: string;
  children: React.ReactNode;
}

const variantStyles: Record<BadgeVariant, string> = {
  green: 'bg-primary/10 text-primary',
  amber: 'bg-accent/15 text-accent-dark',
  blue: 'bg-blue-50 text-blue-700',
  gray: 'bg-gray-100 text-gray-700',
  red: 'bg-red-50 text-red-700',
  white: 'bg-white/20 text-white',
};

const sizeStyles: Record<BadgeSize, string> = {
  sm: 'text-xs px-2 py-0.5',
  md: 'text-sm px-3 py-1',
};

export function Badge({ variant = 'green', size = 'sm', className, children }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 font-medium rounded-full whitespace-nowrap',
        variantStyles[variant],
        sizeStyles[size],
        className
      )}
    >
      {children}
    </span>
  );
}
