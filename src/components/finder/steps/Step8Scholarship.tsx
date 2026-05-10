'use client';

import { useRouter } from 'next/navigation';
import { Award, Minus, Star } from 'lucide-react';
import { FinderStep } from '@/components/finder/FinderStep';
import { useFinder } from '@/hooks/useFinder';
import { cn } from '@/lib/utils';

const OPTIONS = [
  {
    value: 'yes' as const,
    label: 'Yes, I need a scholarship',
    desc: 'Only show me universities with available scholarships',
    icon: Award,
  },
  {
    value: 'prefer' as const,
    label: 'Prefer, but not required',
    desc: 'Show all options, but prioritise scholarship opportunities',
    icon: Star,
  },
  {
    value: 'no' as const,
    label: 'No, I can self-fund',
    desc: 'I have sufficient funds and don\'t need scholarship support',
    icon: Minus,
  },
];

export function Step8Scholarship() {
  const { state, dispatch } = useFinder();
  const router = useRouter();
  const selected = state.answers.needsScholarship;

  const handleNext = () => {
    router.push('/finder/results');
  };

  return (
    <FinderStep
      stepNumber={8}
      title="Do you need a scholarship?"
      subtitle="We'll tailor your results based on your financial support needs."
      canProceed={!!selected}
      onNext={handleNext}
    >
      <div className="space-y-3">
        {OPTIONS.map(opt => {
          const Icon = opt.icon;
          const isSelected = selected === opt.value;
          return (
            <button
              key={opt.value}
              onClick={() => dispatch({ type: 'SET_ANSWER', payload: { needsScholarship: opt.value } })}
              className={cn(
                'w-full flex items-center gap-4 p-5 rounded-2xl border-2 text-left transition-all',
                isSelected
                  ? 'border-primary bg-primary/5'
                  : 'border-border bg-white hover:border-primary/40'
              )}
            >
              <div className={cn(
                'w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0',
                isSelected ? 'bg-primary text-white' : 'bg-bg text-muted'
              )}>
                <Icon className="w-6 h-6" />
              </div>
              <div>
                <p className={cn('font-semibold', isSelected ? 'text-primary' : 'text-gray-900')}>
                  {opt.label}
                </p>
                <p className="text-sm text-muted">{opt.desc}</p>
              </div>
            </button>
          );
        })}
      </div>
    </FinderStep>
  );
}
