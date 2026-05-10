'use client';

import { FinderStep } from '@/components/finder/FinderStep';
import { useFinder } from '@/hooks/useFinder';
import { cn } from '@/lib/utils';

const SCORES = [
  { value: 0, label: 'Not taken yet', desc: 'I haven\'t done IELTS' },
  { value: 4.5, label: '4.5', desc: 'Elementary' },
  { value: 5.0, label: '5.0', desc: 'Modest' },
  { value: 5.5, label: '5.5', desc: 'Modest–Competent' },
  { value: 6.0, label: '6.0', desc: 'Competent' },
  { value: 6.5, label: '6.5', desc: 'Good' },
  { value: 7.0, label: '7.0', desc: 'Good–Very Good' },
  { value: 7.5, label: '7.5+', desc: 'Very Good' },
];

export function Step4IELTS() {
  const { state, dispatch } = useFinder();
  const selected = state.answers.ielts;
  const hasSelected = selected !== undefined;

  return (
    <FinderStep
      stepNumber={4}
      title="What is your IELTS band score?"
      subtitle="Select your overall band score, or choose 'Not taken yet'."
      canProceed={hasSelected}
    >
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {SCORES.map(s => {
          const isSelected = selected === s.value;
          return (
            <button
              key={s.value}
              onClick={() => dispatch({ type: 'SET_ANSWER', payload: { ielts: s.value } })}
              className={cn(
                'flex flex-col items-center gap-1 p-4 rounded-2xl border-2 text-center transition-all',
                isSelected
                  ? 'border-primary bg-primary/5'
                  : 'border-border bg-white hover:border-primary/40'
              )}
            >
              <span className={cn(
                'font-heading font-bold text-2xl',
                isSelected ? 'text-primary' : 'text-gray-900',
                s.value === 0 ? '!text-base mt-2' : ''
              )}>
                {s.label}
              </span>
              <span className="text-xs text-muted">{s.desc}</span>
            </button>
          );
        })}
      </div>
      <p className="text-xs text-muted mt-4 text-center">
        Don&apos;t have IELTS yet? AGS can help you prepare and enrol in IELTS-waiver programs.
      </p>
    </FinderStep>
  );
}
