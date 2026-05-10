'use client';

import { Sparkles, Target, Clock, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/Button';

const benefits = [
  'Personalised results based on your IELTS, GPA, and budget',
  'See universities sorted by match percentage',
  'Takes only 2 minutes to complete',
  'Free — no email required',
];

export function FinderTeaser() {
  return (
    <section className="section-padding bg-[#F0F7F4]">
      <div className="max-w-7xl mx-auto container-padding">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Copy */}
          <div>
            <span className="text-accent font-semibold text-sm uppercase tracking-widest mb-3 block">
              Personalised for You
            </span>
            <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6 leading-tight">
              Find Your Perfect
              <span className="text-primary"> University Match</span>
            </h2>
            <p className="text-muted text-lg leading-relaxed mb-8">
              Answer 8 quick questions and our AI-powered finder instantly shows you the universities that best match your academic profile, budget, and career goals.
            </p>
            <ul className="space-y-3 mb-8">
              {benefits.map((b, i) => (
                <li key={i} className="flex items-center gap-3 text-gray-700">
                  <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                  <span className="text-sm">{b}</span>
                </li>
              ))}
            </ul>
            <Button href="/finder" variant="primary" size="lg" leftIcon={<Sparkles className="w-5 h-5" />}>
              Find My Best University
            </Button>
          </div>

          {/* Right: Mock Quiz Card */}
          <div>
            <div className="bg-white rounded-3xl shadow-xl border border-border p-8">
              {/* Progress */}
              <div className="flex items-center justify-between mb-6">
                <span className="text-sm text-muted font-medium">Step 1 of 8</span>
                <div className="flex gap-1">
                  {[...Array(8)].map((_, i) => (
                    <div
                      key={i}
                      className={`h-1.5 rounded-full transition-all ${i === 0 ? 'w-8 bg-primary' : 'w-4 bg-gray-200'}`}
                    />
                  ))}
                </div>
              </div>

              <h3 className="font-heading font-bold text-gray-900 text-xl mb-6">
                What level do you want to study?
              </h3>

              <div className="grid grid-cols-2 gap-3 mb-6">
                {['Bachelor\'s', 'Master\'s', 'PhD', 'Foundation'].map((level, i) => (
                  <button
                    key={level}
                    className={`p-4 rounded-xl border-2 text-sm font-semibold transition-all hover:scale-[1.02] active:scale-[0.98] ${
                      i === 1
                        ? 'border-primary bg-primary/5 text-primary'
                        : 'border-border text-gray-700 hover:border-primary/40'
                    }`}
                  >
                    {level}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-2 text-muted text-xs">
                <Target className="w-4 h-4" />
                <span>Takes only 2 minutes</span>
                <Clock className="w-4 h-4 ml-2" />
                <span>Free, no sign-up needed</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
