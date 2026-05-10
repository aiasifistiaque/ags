import Link from 'next/link';
import { cn } from '@/lib/utils';

type CardVariant = 'default' | 'elevated' | 'bordered';

interface CardProps {
  variant?: CardVariant;
  className?: string;
  children: React.ReactNode;
  href?: string;
}

const variantStyles: Record<CardVariant, string> = {
  default: 'bg-white shadow-sm',
  elevated: 'bg-white shadow-lg hover:shadow-xl',
  bordered: 'bg-white border border-border hover:border-primary',
};

export function Card({ variant = 'default', className, children, href }: CardProps) {
  const base = cn(
    'rounded-2xl transition-all duration-200',
    variantStyles[variant],
    href && 'cursor-pointer',
    className
  );

  if (href) {
    return (
      <Link href={href} className={cn(base, 'block group')}>
        {children}
      </Link>
    );
  }

  return <div className={base}>{children}</div>;
}
