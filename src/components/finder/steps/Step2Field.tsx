'use client';

import { Briefcase, Code, FlaskConical, Heart, Scale, Building2, Palette, TrendingUp, Wrench, Globe, BookOpen, Stethoscope } from 'lucide-react';
import { FinderStep } from '@/components/finder/FinderStep';
import { useFinder } from '@/hooks/useFinder';
import { cn } from '@/lib/utils';

const FIELDS = [
  { value: 'Business', label: 'Business', icon: Briefcase },
  { value: 'Computer Science', label: 'Computer Science / IT', icon: Code },
  { value: 'Engineering', label: 'Engineering', icon: Wrench },
  { value: 'Healthcare', label: 'Healthcare / Nursing', icon: Heart },
  { value: 'Medicine', label: 'Medicine / Pharmacy', icon: Stethoscope },
  { value: 'Law', label: 'Law', icon: Scale },
  { value: 'Architecture', label: 'Architecture', icon: Building2 },
  { value: 'Arts', label: 'Arts & Design', icon: Palette },
  { value: 'Finance', label: 'Finance & Accounting', icon: TrendingUp },
  { value: 'Science', label: 'Science & Research', icon: FlaskConical },
  { value: 'Social Sciences', label: 'Social Sciences', icon: Globe },
  { value: 'Education', label: 'Education', icon: BookOpen },
];

export function Step2Field() {
  const { state, dispatch } = useFinder();
  const selected = state.answers.field;

  return (
    <FinderStep
      stepNumber={2}
      title="What field do you want to study?"
      subtitle="Pick your primary area of interest."
      canProceed={!!selected}
    >
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {FIELDS.map(f => {
          const Icon = f.icon;
          const isSelected = selected === f.value;
          return (
            <button
              key={f.value}
              onClick={() => dispatch({ type: 'SET_ANSWER', payload: { field: f.value } })}
              className={cn(
                'flex flex-col items-center gap-2 p-4 rounded-2xl border-2 text-center transition-all',
                isSelected
                  ? 'border-primary bg-primary/5'
                  : 'border-border bg-white hover:border-primary/40'
              )}
            >
              <div className={cn(
                'w-10 h-10 rounded-xl flex items-center justify-center',
                isSelected ? 'bg-primary text-white' : 'bg-bg text-muted'
              )}>
                <Icon className="w-5 h-5" />
              </div>
              <p className={cn('text-sm font-medium leading-tight', isSelected ? 'text-primary' : 'text-gray-700')}>
                {f.label}
              </p>
            </button>
          );
        })}
      </div>
    </FinderStep>
  );
}
