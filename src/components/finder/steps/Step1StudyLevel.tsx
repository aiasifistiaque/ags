'use client';

import { GraduationCap } from 'lucide-react';
import { FinderStep } from '@/components/finder/FinderStep';
import { useFinder } from '@/hooks/useFinder';
import { cn } from '@/lib/utils';

const LEVELS = [
  { value: 'Bachelor', label: 'Bachelor\'s Degree', desc: 'Undergraduate, typically 3–4 years' },
  { value: 'Master', label: 'Master\'s Degree', desc: 'Postgraduate, typically 1–2 years' },
  { value: 'PhD', label: 'PhD / Doctorate', desc: 'Research degree, 3–5 years' },
  { value: 'Foundation', label: 'Foundation / Diploma', desc: 'Pre-degree pathway programs' },
];

export function Step1StudyLevel() {
  const { state, dispatch } = useFinder();
  const selected = state.answers.level;

  return (
    <FinderStep
      stepNumber={1}
      title="What level are you planning to study?"
      subtitle="Select the qualification you're aiming for."
      canProceed={!!selected}
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {LEVELS.map(level => (
          <button
            key={level.value}
            onClick={() => dispatch({ type: 'SET_ANSWER', payload: { level: level.value } })}
            className={cn(
              'flex items-center gap-4 p-5 rounded-2xl border-2 text-left transition-all',
              selected === level.value
                ? 'border-primary bg-primary/5'
                : 'border-border bg-white hover:border-primary/40'
            )}
          >
            <div className={cn(
              'w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0',
              selected === level.value ? 'bg-primary text-white' : 'bg-bg text-muted'
            )}>
              <GraduationCap className="w-6 h-6" />
            </div>
            <div>
              <p className={cn('font-semibold', selected === level.value ? 'text-primary' : 'text-gray-900')}>
                {level.label}
              </p>
              <p className="text-sm text-muted">{level.desc}</p>
            </div>
          </button>
        ))}
      </div>
    </FinderStep>
  );
}
