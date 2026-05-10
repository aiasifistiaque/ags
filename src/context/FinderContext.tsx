'use client';

import { createContext, useReducer, useEffect, type Dispatch, type ReactNode } from 'react';
import type { FinderState, FinderAction, QuizAnswers } from '@/types/finder';

const TOTAL_STEPS = 8;
const SESSION_KEY = 'ags-finder-state';

const defaultAnswers: QuizAnswers = {
  level: '',
  field: '',
  cgpa: 3.0,
  ielts: 0,
  regions: [],
  budgetMin: 0,
  budgetMax: 20000,
  intake: '',
  needsScholarship: '',
};

const initialState: FinderState = {
  currentStep: 1,
  answers: defaultAnswers,
};

function finderReducer(state: FinderState, action: FinderAction): FinderState {
  switch (action.type) {
    case 'SET_ANSWER':
      return { ...state, answers: { ...state.answers, ...action.payload } };
    case 'NEXT_STEP':
      return { ...state, currentStep: Math.min(state.currentStep + 1, TOTAL_STEPS) };
    case 'PREV_STEP':
      return { ...state, currentStep: Math.max(state.currentStep - 1, 1) };
    case 'RESET':
      return initialState;
    default:
      return state;
  }
}

interface FinderContextValue {
  state: FinderState;
  dispatch: Dispatch<FinderAction>;
  totalSteps: number;
}

export const FinderContext = createContext<FinderContextValue | null>(null);

export function FinderProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(finderReducer, initialState, (init) => {
    if (typeof window !== 'undefined') {
      try {
        const saved = sessionStorage.getItem(SESSION_KEY);
        if (saved) return JSON.parse(saved) as FinderState;
      } catch {
        // ignore
      }
    }
    return init;
  });

  useEffect(() => {
    try {
      sessionStorage.setItem(SESSION_KEY, JSON.stringify(state));
    } catch {
      // ignore
    }
  }, [state]);

  return (
    <FinderContext.Provider value={{ state, dispatch, totalSteps: TOTAL_STEPS }}>
      {children}
    </FinderContext.Provider>
  );
}
