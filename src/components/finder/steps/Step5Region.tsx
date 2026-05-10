'use client';

import { FinderStep } from '@/components/finder/FinderStep';
import { useFinder } from '@/hooks/useFinder';
import { cn } from '@/lib/utils';

const REGIONS = [
  { value: 'Europe', label: 'Europe', emoji: '🇪🇺', examples: 'UK, Hungary, Lithuania, Cyprus' },
  { value: 'Asia-Pacific', label: 'Asia-Pacific', emoji: '🌏', examples: 'Malaysia, China' },
  { value: 'North America', label: 'North America', emoji: '🌎', examples: 'USA, Canada' },
  { value: 'Oceania', label: 'Oceania', emoji: '🇦🇺', examples: 'Australia, New Zealand' },
  { value: 'Asia', label: 'Asia', emoji: '🌏', examples: 'Malaysia, China' },
  { value: 'Any', label: 'No Preference', emoji: '🌍', examples: 'Show me all options' },
];

export function Step5Region() {
  const { state, dispatch } = useFinder();
  const selected = state.answers.regions;

  const toggle = (value: string) => {
    if (value === 'Any') {
      dispatch({ type: 'SET_ANSWER', payload: { regions: ['Any'] } });
      return;
    }
    const withoutAny = selected.filter(r => r !== 'Any');
    const newRegions = withoutAny.includes(value)
      ? withoutAny.filter(r => r !== value)
      : [...withoutAny, value];
    dispatch({ type: 'SET_ANSWER', payload: { regions: newRegions } });
  };

  return (
    <FinderStep
      stepNumber={5}
      title="Which regions interest you?"
      subtitle="Select one or more — we'll show matches across all chosen regions."
      canProceed={selected.length > 0}
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {REGIONS.map(r => {
          const isSelected = selected.includes(r.value);
          return (
            <button
              key={r.value}
              onClick={() => toggle(r.value)}
              className={cn(
                'flex items-center gap-4 p-4 rounded-2xl border-2 text-left transition-all',
                isSelected
                  ? 'border-primary bg-primary/5'
                  : 'border-border bg-white hover:border-primary/40'
              )}
            >
              <span className="text-3xl">{r.emoji}</span>
              <div>
                <p className={cn('font-semibold', isSelected ? 'text-primary' : 'text-gray-900')}>{r.label}</p>
                <p className="text-xs text-muted">{r.examples}</p>
              </div>
              {isSelected && (
                <div className="ml-auto w-5 h-5 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
                  <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
              )}
            </button>
          );
        })}
      </div>
    </FinderStep>
  );
}
