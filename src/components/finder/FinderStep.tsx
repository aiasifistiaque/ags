'use client';

import { type ReactNode } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useFinder } from '@/hooks/useFinder';

interface FinderStepProps {
  stepNumber: number;
  title: string;
  subtitle?: string;
  children: ReactNode;
  canProceed?: boolean;
  onNext?: () => void;
}

export function FinderStep({ stepNumber, title, subtitle, children, canProceed = true, onNext }: FinderStepProps) {
  const { dispatch, totalSteps } = useFinder();
  const progress = (stepNumber / totalSteps) * 100;

  const handleNext = () => {
    onNext?.();
    dispatch({ type: 'NEXT_STEP' });
  };

  return (
    <div className="min-h-screen bg-bg flex flex-col">
      {/* Progress header */}
      <div className="bg-white border-b border-border sticky top-0 z-10">
        <div className="max-w-2xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between text-sm text-muted mb-3">
            <span className="font-medium text-gray-900">University Finder</span>
            <span>Step {stepNumber} of {totalSteps}</span>
          </div>
          <div className="w-full bg-gray-100 rounded-full h-2">
            <div
              className="bg-primary rounded-full h-2 transition-all duration-400"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>

      {/* Step content */}
      <div className="flex-1 flex items-center justify-center p-4 py-12">
        <div className="w-full max-w-2xl">
          <div>
            {/* Question header */}
            <div className="mb-8">
              <span className="inline-block bg-primary/10 text-primary text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-3">
                Question {stepNumber}
              </span>
              <h2 className="font-heading text-2xl md:text-3xl font-bold text-gray-900 mb-2">
                {title}
              </h2>
              {subtitle && <p className="text-muted">{subtitle}</p>}
            </div>

            {/* Options */}
            {children}
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-between mt-10">
            {stepNumber > 1 ? (
              <button
                onClick={() => dispatch({ type: 'PREV_STEP' })}
                className="flex items-center gap-2 text-sm font-medium text-muted hover:text-gray-900 transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                Back
              </button>
            ) : (
              <div />
            )}

            <button
              onClick={handleNext}
              disabled={!canProceed}
              className="flex items-center gap-2 px-6 py-3 bg-primary text-white font-semibold rounded-xl hover:bg-primary-hover transition-colors disabled:opacity-50 disabled:pointer-events-none"
            >
              {stepNumber === totalSteps ? 'See Results' : 'Continue'}
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
