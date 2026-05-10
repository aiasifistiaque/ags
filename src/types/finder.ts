export interface QuizAnswers {
  level: string;
  field: string;
  cgpa: number;
  ielts: number;
  regions: string[];
  budgetMin: number;
  budgetMax: number;
  intake: string;
  needsScholarship: 'yes' | 'no' | 'prefer' | '';
}

export interface FinderState {
  currentStep: number;
  answers: QuizAnswers;
}

export type FinderAction =
  | { type: 'SET_ANSWER'; payload: Partial<QuizAnswers> }
  | { type: 'NEXT_STEP' }
  | { type: 'PREV_STEP' }
  | { type: 'RESET' };
