'use client';

import { Calendar } from 'lucide-react';
import { FinderStep } from '@/components/finder/FinderStep';
import { useFinder } from '@/hooks/useFinder';
import { cn } from '@/lib/utils';

const INTAKES = [
  { value: 'January', label: 'January', desc: 'Winter / Spring intake' },
  { value: 'March', label: 'March', desc: 'Spring intake (some countries)' },
  { value: 'July', label: 'July', desc: 'Summer / Mid-year intake' },
  { value: 'September', label: 'September', desc: 'Main autumn intake' },
  { value: 'October', label: 'October', desc: 'Autumn intake' },
  { value: 'Flexible', label: 'No Preference', desc: 'Any available intake' },
];

export function Step7Intake() {
  const { state, dispatch } = useFinder();
  const selected = state.answers.intake;

  return (
    <FinderStep
      stepNumber={7}
      title="When do you want to start?"
      subtitle="Which intake period suits your plans best?"
      canProceed={!!selected}
    >
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {INTAKES.map(intake => {
          const isSelected = selected === intake.value;
          return (
            <button
              key={intake.value}
              onClick={() => dispatch({ type: 'SET_ANSWER', payload: { intake: intake.value } })}
              className={cn(
                'flex flex-col items-center gap-2 p-5 rounded-2xl border-2 text-center transition-all',
                isSelected
                  ? 'border-primary bg-primary/5'
                  : 'border-border bg-white hover:border-primary/40'
              )}
            >
              <Calendar className={cn('w-6 h-6', isSelected ? 'text-primary' : 'text-muted')} />
              <p className={cn('font-semibold', isSelected ? 'text-primary' : 'text-gray-900')}>
                {intake.label}
              </p>
              <p className="text-xs text-muted">{intake.desc}</p>
            </button>
          );
        })}
      </div>
    </FinderStep>
  );
}
