'use client';

interface CounterAnimationProps {
  target: number;
  suffix?: string;
  prefix?: string;
  duration?: number;
  className?: string;
}

export function CounterAnimation({
  target,
  suffix = '',
  prefix = '',
  className,
}: CounterAnimationProps) {
  return (
    <span className={className}>
      {prefix}{target}{suffix}
    </span>
  );
}
