import { cn } from '@/lib/utils';

interface SectionHeaderProps {
  eyebrow?: string;
  heading: string;
  subheading?: string;
  align?: 'left' | 'center';
  className?: string;
  headingClassName?: string;
}

export function SectionHeader({
  eyebrow,
  heading,
  subheading,
  align = 'center',
  className,
  headingClassName,
}: SectionHeaderProps) {
  return (
    <div className={cn(align === 'center' ? 'text-center' : 'text-left', className)}>
      {eyebrow && (
        <p className="text-accent font-semibold text-sm uppercase tracking-widest mb-3">
          {eyebrow}
        </p>
      )}
      <h2
        className={cn(
          'font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight',
          headingClassName
        )}
      >
        {heading}
      </h2>
      {subheading && (
        <p
          className={cn(
            'mt-4 text-muted text-base md:text-lg leading-relaxed',
            align === 'center' ? 'mx-auto max-w-2xl' : ''
          )}
        >
          {subheading}
        </p>
      )}
    </div>
  );
}
