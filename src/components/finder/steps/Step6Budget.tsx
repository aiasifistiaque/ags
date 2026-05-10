'use client';

import { FinderStep } from '@/components/finder/FinderStep';
import { useFinder } from '@/hooks/useFinder';

const BUDGET_PRESETS = [
  { label: 'Under $5k', max: 5000 },
  { label: '$5k–$10k', max: 10000 },
  { label: '$10k–$20k', max: 20000 },
  { label: '$20k–$35k', max: 35000 },
  { label: '$35k–$50k', max: 50000 },
];

export function Step6Budget() {
  const { state, dispatch } = useFinder();
  const budget = state.answers.budgetMax;

  return (
    <FinderStep
      stepNumber={6}
      title="What's your annual tuition budget?"
      subtitle="This is the maximum you can pay per year — in USD equivalent."
      canProceed
    >
      <div className="bg-white rounded-2xl border border-border p-8">
        {/* Big display */}
        <div className="text-center mb-8">
          <p className="font-heading text-5xl font-bold text-primary mb-1">
            ${budget.toLocaleString()}
          </p>
          <p className="text-muted">per year (USD equivalent)</p>
        </div>

        {/* Slider */}
        <input
          type="range"
          min={2000}
          max={50000}
          step={1000}
          value={budget}
          onChange={e => dispatch({ type: 'SET_ANSWER', payload: { budgetMax: parseInt(e.target.value) } })}
          className="w-full accent-primary mb-2"
        />
        <div className="flex justify-between text-xs text-muted mb-6">
          <span>$2,000</span>
          <span>$50,000</span>
        </div>

        {/* Presets */}
        <div className="flex flex-wrap gap-2 justify-center">
          {BUDGET_PRESETS.map(preset => (
            <button
              key={preset.max}
              onClick={() => dispatch({ type: 'SET_ANSWER', payload: { budgetMax: preset.max } })}
              className={`px-4 py-2 rounded-full text-sm font-medium border transition-all ${
                budget === preset.max
                  ? 'bg-primary text-white border-primary'
                  : 'bg-bg text-gray-600 border-border hover:border-primary/40 hover:text-primary'
              }`}
            >
              {preset.label}
            </button>
          ))}
        </div>

        <p className="text-xs text-muted text-center mt-6">
          AGS can help find scholarships to reduce your costs. Tell us more in step 8.
        </p>
      </div>
    </FinderStep>
  );
}
