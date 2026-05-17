'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  GraduationCap, BookOpen, FlaskConical, Layers,
  CheckCircle2, AlertCircle, XCircle, RotateCcw, ArrowRight, ArrowLeft,
  TrendingUp, Wallet, Award,
} from 'lucide-react';
import { cn } from '@/lib/utils';

// ─── Types ───────────────────────────────────────────────────────────────────

interface Answers {
  level: string;
  ielts: string;
  cgpa: string;
  funding: string;
}

type ResultType = 'eligible' | 'conditional' | 'ineligible';

// ─── Step data ───────────────────────────────────────────────────────────────

const STEPS = [
  {
    id: 'level',
    title: 'What level do you want to study?',
    subtitle: 'Select the program level you are targeting.',
    options: [
      { value: 'bachelor', label: "Bachelor's Degree", desc: 'Undergraduate — 3 or 4 years', icon: BookOpen },
      { value: 'master', label: "Master's Degree", desc: 'Postgraduate — 1 or 2 years', icon: GraduationCap },
      { value: 'phd', label: 'PhD / Doctorate', desc: 'Research — 3 or 4 years', icon: FlaskConical },
      { value: 'foundation', label: 'Foundation / Diploma', desc: 'Pathway into undergraduate', icon: Layers },
    ],
  },
  {
    id: 'ielts',
    title: 'What is your IELTS band score?',
    subtitle: 'Choose the option that best matches your current score.',
    options: [
      { value: '0', label: 'Not taken yet', desc: 'I haven\'t sat the IELTS exam' },
      { value: '4.5', label: '4.5 or below', desc: 'Early stage English proficiency' },
      { value: '5.5', label: '5.0 – 5.5', desc: 'Moderate English proficiency' },
      { value: '6.0', label: '6.0 – 6.5', desc: 'Good English proficiency' },
      { value: '7.0', label: '7.0 or above', desc: 'Excellent English proficiency' },
    ],
  },
  {
    id: 'cgpa',
    title: 'What is your GPA / CGPA?',
    subtitle: 'Select your current or most recent academic grade.',
    options: [
      { value: '2.0', label: 'Below 2.5', desc: 'Out of 4.0 scale' },
      { value: '2.5', label: '2.5 – 2.9', desc: 'Out of 4.0 scale' },
      { value: '3.0', label: '3.0 – 3.4', desc: 'Out of 4.0 scale' },
      { value: '3.5', label: '3.5 – 3.9', desc: 'Out of 4.0 scale' },
      { value: '4.0', label: '4.0 (A+)', desc: 'Perfect / First-class honours' },
    ],
  },
  {
    id: 'funding',
    title: 'What is your funding situation?',
    subtitle: 'Be honest — this helps us match you to the right programs.',
    options: [
      { value: 'full', label: 'Fully self-funded', desc: 'I can cover tuition + living costs', icon: Wallet },
      { value: 'partial', label: 'Need some scholarship', desc: 'Partial financial support needed', icon: TrendingUp },
      { value: 'scholarship', label: 'Need full scholarship', desc: 'Looking for 100% funding', icon: Award },
    ],
  },
];

// ─── Logic ───────────────────────────────────────────────────────────────────

function calculateResult(answers: Answers): ResultType {
  const ielts = parseFloat(answers.ielts);
  const cgpa = parseFloat(answers.cgpa);
  const hasFunding = answers.funding === 'full' || answers.funding === 'partial';

  if (ielts >= 6.0 && cgpa >= 3.0 && hasFunding) return 'eligible';
  if (ielts >= 5.5 && cgpa >= 2.5) return 'conditional';
  return 'ineligible';
}

const RESULTS: Record<ResultType, {
  icon: typeof CheckCircle2;
  iconColor: string;
  bg: string;
  border: string;
  title: string;
  message: string;
  nextSteps: string[];
}> = {
  eligible: {
    icon: CheckCircle2,
    iconColor: 'text-emerald-600',
    bg: 'bg-emerald-50',
    border: 'border-emerald-200',
    title: 'You appear eligible!',
    message: 'Based on your profile, you meet the basic eligibility criteria for most university programs across our partner destinations. Book a free counselling session to receive a personalised university shortlist.',
    nextSteps: [
      'Book a free 1-on-1 counselling session with an AGS advisor',
      'Receive a personalised list of matched universities',
      'Begin your application — we handle paperwork and follow-ups',
    ],
  },
  conditional: {
    icon: AlertCircle,
    iconColor: 'text-amber-600',
    bg: 'bg-amber-50',
    border: 'border-amber-200',
    title: 'Conditionally eligible',
    message: 'You meet some criteria but may benefit from improving your IELTS or exploring foundation pathways. AGS specialists can find programs designed for your exact profile.',
    nextSteps: [
      'Talk to a counsellor about IELTS preparation support',
      'Explore foundation and pathway programs as an entry route',
      'Discover universities with conditional offer options',
    ],
  },
  ineligible: {
    icon: XCircle,
    iconColor: 'text-red-600',
    bg: 'bg-red-50',
    border: 'border-red-200',
    title: 'Not directly eligible yet',
    message: 'Based on current information, direct admission may be challenging. However, AGS has access to pathway, foundation, and bridging programs — don\'t give up. Speak with a counsellor.',
    nextSteps: [
      'Explore foundation or pathway programs as a starting point',
      'Get an IELTS preparation plan from our advisors',
      'Understand what you need to improve for next intake',
    ],
  },
};

// ─── Component ───────────────────────────────────────────────────────────────

export default function EligibilityPage() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Answers>({ level: '', ielts: '', cgpa: '', funding: '' });
  const [done, setDone] = useState(false);

  const currentStep = STEPS[step];
  const currentKey = currentStep?.id as keyof Answers;
  const currentValue = answers[currentKey];
  const totalSteps = STEPS.length;

  function select(value: string) {
    setAnswers(prev => ({ ...prev, [currentKey]: value }));
  }

  function next() {
    if (step < totalSteps - 1) {
      setStep(s => s + 1);
    } else {
      setDone(true);
    }
  }

  function back() {
    if (step > 0) setStep(s => s - 1);
  }

  function restart() {
    setAnswers({ level: '', ielts: '', cgpa: '', funding: '' });
    setStep(0);
    setDone(false);
  }

  const result = done ? calculateResult(answers) : null;
  const resultData = result ? RESULTS[result] : null;

  return (
    <main className="min-h-screen bg-[#F8F7F4]">
      {/* Page hero */}
      <section className="bg-primary pt-28 pb-14">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 text-center">
          <p className="text-white/50 text-[11px] uppercase tracking-[0.18em] font-semibold mb-3">Free · Instant · No login needed</p>
          <h1 className="font-heading text-3xl md:text-4xl font-bold text-white mb-3">
            Eligibility Checker
          </h1>
          <p className="text-white/70 text-[15px]">
            Answer 4 quick questions to see which study-abroad programs you qualify for.
          </p>
        </div>
      </section>

      {/* Quiz card */}
      <section className="py-14">
        <div className="max-w-xl mx-auto px-4 sm:px-6">

          {!done ? (
            <div className="bg-white rounded-2xl border border-stone-200 overflow-hidden">
              {/* Progress bar */}
              <div className="h-1 bg-stone-100">
                <div
                  className="h-1 bg-primary"
                  style={{ width: `${((step + 1) / totalSteps) * 100}%` }}
                />
              </div>

              <div className="p-7 sm:p-9">
                {/* Step counter */}
                <p className="text-[11px] font-semibold text-stone-400 uppercase tracking-[0.15em] mb-5">
                  Step {step + 1} of {totalSteps}
                </p>

                {/* Question */}
                <h2 className="font-heading font-bold text-[22px] text-stone-900 leading-snug mb-1.5">
                  {currentStep.title}
                </h2>
                <p className="text-stone-500 text-sm mb-7">{currentStep.subtitle}</p>

                {/* Options */}
                <div className="space-y-2.5">
                  {currentStep.options.map(opt => {
                    const Icon = 'icon' in opt ? opt.icon : null;
                    const isSelected = currentValue === opt.value;
                    return (
                      <button
                        key={opt.value}
                        onClick={() => select(opt.value)}
                        className={cn(
                          'w-full flex items-center gap-4 px-4 py-3.5 rounded-xl border text-left',
                          isSelected
                            ? 'border-primary bg-primary/5 text-primary'
                            : 'border-stone-200 bg-white text-stone-700 hover:border-stone-300 hover:bg-stone-50'
                        )}
                      >
                        {Icon && (
                          <span className={cn('flex-shrink-0 w-9 h-9 rounded-lg flex items-center justify-center',
                            isSelected ? 'bg-primary/10' : 'bg-stone-100'
                          )}>
                            <Icon className={cn('w-4.5 h-4.5', isSelected ? 'text-primary' : 'text-stone-500')} />
                          </span>
                        )}
                        {!Icon && (
                          <span className={cn(
                            'flex-shrink-0 w-4 h-4 rounded-full border-2 mt-0.5',
                            isSelected ? 'border-primary bg-primary' : 'border-stone-300'
                          )} />
                        )}
                        <span className="flex-1 min-w-0">
                          <span className="block font-semibold text-[14px] leading-tight">{opt.label}</span>
                          <span className={cn('block text-[12px] mt-0.5', isSelected ? 'text-primary/70' : 'text-stone-400')}>{opt.desc}</span>
                        </span>
                        {isSelected && <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0" />}
                      </button>
                    );
                  })}
                </div>

                {/* Navigation */}
                <div className="flex items-center justify-between mt-8 pt-6 border-t border-stone-100">
                  <button
                    onClick={back}
                    disabled={step === 0}
                    className="flex items-center gap-1.5 text-sm text-stone-500 font-medium disabled:opacity-30 disabled:pointer-events-none hover:text-stone-700"
                  >
                    <ArrowLeft className="w-4 h-4" /> Back
                  </button>
                  <button
                    onClick={next}
                    disabled={!currentValue}
                    className="flex items-center gap-2 px-6 py-2.5 bg-primary text-white text-sm font-semibold rounded-lg disabled:opacity-40 disabled:pointer-events-none hover:bg-primary-hover"
                  >
                    {step === totalSteps - 1 ? 'See My Result' : 'Continue'} <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ) : resultData && result ? (
            /* Result card */
            <div className="bg-white rounded-2xl border border-stone-200 overflow-hidden">
              {/* Coloured top band */}
              <div className={cn('h-2', result === 'eligible' ? 'bg-emerald-500' : result === 'conditional' ? 'bg-amber-400' : 'bg-red-400')} />

              <div className="p-7 sm:p-9">
                {/* Icon + title */}
                <div className="flex items-start gap-4 mb-5">
                  <span className={cn('w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0', resultData.bg)}>
                    <resultData.icon className={cn('w-6 h-6', resultData.iconColor)} />
                  </span>
                  <div>
                    <p className="text-[11px] font-semibold text-stone-400 uppercase tracking-[0.15em] mb-1">Your Result</p>
                    <h2 className="font-heading font-bold text-[22px] text-stone-900 leading-tight">{resultData.title}</h2>
                  </div>
                </div>

                <p className="text-stone-600 text-[14.5px] leading-relaxed mb-7">{resultData.message}</p>

                {/* Next steps */}
                <div className={cn('rounded-xl border p-5 mb-7', resultData.bg, resultData.border)}>
                  <p className="text-[11px] font-bold uppercase tracking-[0.15em] text-stone-500 mb-3">Recommended next steps</p>
                  <ol className="space-y-2.5">
                    {resultData.nextSteps.map((step, i) => (
                      <li key={i} className="flex items-start gap-3 text-sm text-stone-700">
                        <span className="w-5 h-5 rounded-full bg-white border border-stone-200 flex items-center justify-center text-[11px] font-bold text-stone-500 flex-shrink-0 mt-0.5">{i + 1}</span>
                        {step}
                      </li>
                    ))}
                  </ol>
                </div>

                {/* CTAs */}
                <div className="flex flex-col sm:flex-row gap-3">
                  <Link
                    href="/apply"
                    className="flex-1 flex items-center justify-center gap-2 px-5 py-3 bg-primary text-white text-sm font-semibold rounded-lg hover:bg-primary-hover"
                  >
                    Book Free Counselling <ArrowRight className="w-4 h-4" />
                  </Link>
                  <button
                    onClick={restart}
                    className="flex items-center justify-center gap-2 px-5 py-3 border border-stone-200 text-sm font-medium text-stone-600 rounded-lg hover:border-stone-300 hover:text-stone-800"
                  >
                    <RotateCcw className="w-3.5 h-3.5" /> Retake Quiz
                  </button>
                </div>
              </div>
            </div>
          ) : null}

          {/* Disclaimer */}
          <div className="mt-5 flex items-start gap-2.5 bg-stone-100 rounded-xl p-4 border border-stone-200">
            <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
            <p className="text-[12.5px] text-stone-500 leading-relaxed">
              <strong className="text-stone-700">Estimate only.</strong> Actual eligibility depends on the specific university, program, and country requirements. Book a free AGS session for a thorough assessment.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
