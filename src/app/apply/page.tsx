import { Suspense } from 'react';
import type { Metadata } from 'next';
import { CheckCircle2 } from 'lucide-react';
import { ApplyForm } from '@/components/forms/ApplyForm';

export const metadata: Metadata = {
  title: 'Apply Now',
  description: 'Start your study abroad journey with AGS. Free application support — submit your details and our counsellors will contact you within 24 hours.',
};

const BENEFITS = [
  'Free consultation — no charges whatsoever',
  'Expert counsellors with 5+ years experience',
  'We apply to multiple universities simultaneously',
  '92% UK visa success rate (AGS client average)',
  'Support from application to arrival',
];

export default function ApplyPage() {
  return (
    <main className="min-h-screen">
      {/* Hero */}
      <section className="bg-primary pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-flex items-center gap-2 bg-white/10 rounded-full px-4 py-1.5 text-sm text-white/90 font-medium mb-6">
                Free — No Hidden Fees
              </span>
              <h1 className="font-heading text-4xl md:text-5xl font-bold text-white mb-4 leading-tight">
                Start Your Study Abroad Journey
              </h1>
              <p className="text-white/75 text-lg mb-8">
                Fill in this form and our counsellors will contact you within 24 hours with a personalised study plan.
              </p>
              <ul className="space-y-3">
                {BENEFITS.map(b => (
                  <li key={b} className="flex items-start gap-3 text-white/85 text-sm">
                    <CheckCircle2 className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                    {b}
                  </li>
                ))}
              </ul>
            </div>
            <div className="hidden lg:block">
              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20">
                <p className="text-white/70 text-sm mb-1">AGS Success Rate</p>
                <p className="font-heading text-6xl font-bold text-accent mb-2">500+</p>
                <p className="text-white/60 text-sm">Bangladeshi students successfully placed in universities worldwide</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Form section */}
      <section className="section-padding bg-bg">
        <div className="max-w-3xl mx-auto container-padding">
          <div className="bg-white rounded-2xl p-8 border border-border">
            <h2 className="font-heading font-bold text-2xl text-gray-900 mb-2">Application Form</h2>
            <p className="text-muted mb-8">
              Takes less than 5 minutes. Our counsellors review every submission personally.
            </p>
            <Suspense fallback={<div className="h-96 flex items-center justify-center"><div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin" /></div>}>
              <ApplyForm />
            </Suspense>
          </div>
        </div>
      </section>
    </main>
  );
}
