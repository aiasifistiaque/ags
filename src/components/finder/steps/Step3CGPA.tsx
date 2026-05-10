'use client';

import { FinderStep } from '@/components/finder/FinderStep';
import { useFinder } from '@/hooks/useFinder';

export function Step3CGPA() {
  const { state, dispatch } = useFinder();
  const cgpa = state.answers.cgpa;

  const handleChange = (value: number) => {
    dispatch({ type: 'SET_ANSWER', payload: { cgpa: value } });
  };

  const getLabel = (val: number) => {
    if (val >= 3.7) return 'Excellent';
    if (val >= 3.3) return 'Very Good';
    if (val >= 3.0) return 'Good';
    if (val >= 2.5) return 'Average';
    return 'Below Average';
  };

  return (
    <FinderStep
      stepNumber={3}
      title="What is your current CGPA / GPA?"
      subtitle="Enter your latest academic grade point average on a 4.0 scale."
      canProceed
    >
      <div className="bg-white rounded-2xl border border-border p-8">
        {/* Big display */}
        <div className="text-center mb-8">
          <div className="inline-flex items-end gap-2 mb-2">
            <span className="font-heading text-7xl font-bold text-primary">{cgpa.toFixed(1)}</span>
            <span className="text-muted text-xl mb-3">/ 4.0</span>
          </div>
          <p className="text-lg font-medium text-gray-700">{getLabel(cgpa)}</p>
        </div>

        {/* Slider */}
        <input
          type="range"
          min={1.0}
          max={4.0}
          step={0.1}
          value={cgpa}
          onChange={e => handleChange(parseFloat(e.target.value))}
          className="w-full accent-primary"
        />
        <div className="flex justify-between text-xs text-muted mt-2">
          <span>1.0</span>
          <span>2.0</span>
          <span>3.0</span>
          <span>4.0</span>
        </div>

        {/* Manual input */}
        <div className="mt-6 flex items-center gap-3 justify-center">
          <span className="text-sm text-muted">Or enter manually:</span>
          <input
            type="number"
            min={1.0}
            max={4.0}
            step={0.1}
            value={cgpa}
            onChange={e => {
              const val = parseFloat(e.target.value);
              if (!isNaN(val) && val >= 1.0 && val <= 4.0) handleChange(val);
            }}
            className="w-20 border border-border rounded-lg px-3 py-1.5 text-center text-sm focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>

        <p className="text-xs text-muted text-center mt-4">
          If your grading system is different, enter the nearest equivalent. AGS counsellors will help convert it.
        </p>
      </div>
    </FinderStep>
  );
}
