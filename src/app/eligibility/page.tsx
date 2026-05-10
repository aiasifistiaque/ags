'use client';

import { useState } from 'react';
import { CheckCircle2, XCircle, AlertCircle, ArrowRight, RotateCcw } from 'lucide-react';

type Result = 'eligible' | 'conditional' | 'ineligible' | null;

interface Answers {
  level: string;
  ielts: string;
  cgpa: string;
  funding: string;
}

function calculateResult(answers: Answers): Result {
  if (!answers.level || !answers.ielts || !answers.cgpa || !answers.funding) return null;

  const ielts = parseFloat(answers.ielts);
  const cgpa = parseFloat(answers.cgpa);
  const hasFunding = answers.funding === 'yes' || answers.funding === 'partial';

  if (ielts >= 6.0 && cgpa >= 3.0 && hasFunding) return 'eligible';
  if (ielts >= 5.0 && cgpa >= 2.5) return 'conditional';
  return 'ineligible';
}

const ResultCard: Record<NonNullable<Result>, { icon: typeof CheckCircle2; color: string; bg: string; title: string; message: string }> = {
  eligible: {
    icon: CheckCircle2,
    color: 'text-green-700',
    bg: 'bg-green-50 border-green-200',
    title: 'Great News! You appear eligible.',
    message: 'Based on your answers, you meet the basic eligibility criteria for most university programs. Book a free AGS counselling session to get a personalised university list.',
  },
  conditional: {
    icon: AlertCircle,
    color: 'text-accent',
    bg: 'bg-accent/10 border-accent/30',
    title: 'Conditionally Eligible',
    message: 'You meet some criteria but may need to improve your IELTS or explore foundation programs. AGS can find pathways that match your current profile.',
  },
  ineligible: {
    icon: XCircle,
    color: 'text-red-700',
    bg: 'bg-red-50 border-red-200',
    title: 'Not Eligible Yet',
    message: 'Based on current information, direct admission may be difficult. However, AGS has pathway and foundation programs. Don\'t give up — speak with a counsellor.',
  },
};

export default function EligibilityPage() {
  const [answers, setAnswers] = useState<Answers>({ level: '', ielts: '', cgpa: '', funding: '' });
  const [submitted, setSubmitted] = useState(false);

  const result = submitted ? calculateResult(answers) : null;

  const set = (key: keyof Answers) => (e: React.ChangeEvent<HTMLSelectElement>) => {
    setAnswers(prev => ({ ...prev, [key]: e.target.value }));
    setSubmitted(false);
  };

  const canSubmit = Object.values(answers).every(Boolean);

  return (
    <main className="min-h-screen">
      {/* Hero */}
      <section className="bg-primary pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-heading text-4xl md:text-5xl font-bold text-white mb-4">
            Eligibility Checker
          </h1>
          <p className="text-white/75 text-lg max-w-xl mx-auto">
            Answer 4 quick questions to get an instant estimate of your eligibility for study abroad programs.
          </p>
        </div>
      </section>

      <section className="section-padding bg-bg">
        <div className="max-w-2xl mx-auto container-padding">
          <div className="bg-white rounded-2xl p-8 border border-border">
            <h2 className="font-heading font-bold text-xl text-gray-900 mb-6">Quick Eligibility Check</h2>

            <div className="space-y-5">
              {/* Study level */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">What do you want to study?</label>
                <select value={answers.level} onChange={set('level')} className="w-full rounded-xl border border-border px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary bg-white">
                  <option value="">Select study level</option>
                  <option value="bachelor">Bachelor&apos;s Degree</option>
                  <option value="master">Master&apos;s Degree</option>
                  <option value="phd">PhD</option>
                  <option value="foundation">Foundation / Diploma</option>
                </select>
              </div>

              {/* IELTS */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">What is your IELTS band score?</label>
                <select value={answers.ielts} onChange={set('ielts')} className="w-full rounded-xl border border-border px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary bg-white">
                  <option value="">Select IELTS score</option>
                  <option value="0">Not taken yet</option>
                  <option value="4.5">4.5</option>
                  <option value="5.0">5.0</option>
                  <option value="5.5">5.5</option>
                  <option value="6.0">6.0</option>
                  <option value="6.5">6.5</option>
                  <option value="7.0">7.0+</option>
                </select>
              </div>

              {/* CGPA */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">What is your GPA / CGPA?</label>
                <select value={answers.cgpa} onChange={set('cgpa')} className="w-full rounded-xl border border-border px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary bg-white">
                  <option value="">Select GPA range</option>
                  <option value="2.0">Below 2.5</option>
                  <option value="2.5">2.5 – 2.9</option>
                  <option value="3.0">3.0 – 3.4</option>
                  <option value="3.5">3.5 – 3.9</option>
                  <option value="4.0">4.0 (A+)</option>
                </select>
              </div>

              {/* Funding */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Do you have funds for tuition + living costs?</label>
                <select value={answers.funding} onChange={set('funding')} className="w-full rounded-xl border border-border px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary bg-white">
                  <option value="">Select funding situation</option>
                  <option value="yes">Yes, fully funded</option>
                  <option value="partial">Partially — need scholarship help</option>
                  <option value="no">No — looking for full scholarship</option>
                </select>
              </div>
            </div>

            <button
              onClick={() => setSubmitted(true)}
              disabled={!canSubmit}
              className="mt-8 w-full flex items-center justify-center gap-2 py-3.5 bg-primary text-white font-semibold rounded-xl hover:bg-primary-hover transition-colors disabled:opacity-50 disabled:pointer-events-none"
            >
              Check My Eligibility <ArrowRight className="w-4 h-4" />
            </button>

            {/* Result */}
            {result && submitted && (() => {
              const r = ResultCard[result];
              const Icon = r.icon;
              return (
                <div className={`mt-6 rounded-xl border p-5 ${r.bg}`}>
                  <div className="flex items-start gap-3 mb-3">
                    <Icon className={`w-6 h-6 flex-shrink-0 mt-0.5 ${r.color}`} />
                    <h3 className={`font-heading font-bold ${r.color}`}>{r.title}</h3>
                  </div>
                  <p className="text-sm text-gray-700 mb-5">{r.message}</p>
                  <div className="flex flex-col sm:flex-row gap-3">
                    <a
                      href="/apply"
                      className="flex items-center justify-center gap-2 px-5 py-2.5 bg-primary text-white text-sm font-semibold rounded-lg hover:bg-primary-hover transition-colors"
                    >
                      Book Free Counselling
                    </a>
                    <button
                      onClick={() => { setAnswers({ level: '', ielts: '', cgpa: '', funding: '' }); setSubmitted(false); }}
                      className="flex items-center justify-center gap-2 px-5 py-2.5 border border-border text-sm font-medium rounded-lg hover:border-primary/40 transition-colors"
                    >
                      <RotateCcw className="w-3.5 h-3.5" /> Retake
                    </button>
                  </div>
                </div>
              );
            })()}
          </div>

          <div className="mt-6 bg-primary/5 rounded-xl p-5 border border-primary/15">
            <div className="flex items-start gap-2">
              <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
              <p className="text-sm text-gray-700">
                <strong>This is an estimate only.</strong> Actual eligibility depends on the specific university, program, and country. AGS counsellors perform a thorough assessment — book a free session for accurate guidance.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
