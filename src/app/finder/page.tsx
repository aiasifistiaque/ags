'use client';

import { useFinder } from '@/hooks/useFinder';
import { Step1StudyLevel } from '@/components/finder/steps/Step1StudyLevel';
import { Step2Field } from '@/components/finder/steps/Step2Field';
import { Step3CGPA } from '@/components/finder/steps/Step3CGPA';
import { Step4IELTS } from '@/components/finder/steps/Step4IELTS';
import { Step5Region } from '@/components/finder/steps/Step5Region';
import { Step6Budget } from '@/components/finder/steps/Step6Budget';
import { Step7Intake } from '@/components/finder/steps/Step7Intake';
import { Step8Scholarship } from '@/components/finder/steps/Step8Scholarship';

const STEPS = [
  Step1StudyLevel,
  Step2Field,
  Step3CGPA,
  Step4IELTS,
  Step5Region,
  Step6Budget,
  Step7Intake,
  Step8Scholarship,
];

export default function FinderPage() {
  const { state } = useFinder();
  const StepComponent = STEPS[state.currentStep - 1] ?? Step1StudyLevel;

  return <StepComponent />;
}
