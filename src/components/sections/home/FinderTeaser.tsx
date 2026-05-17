import Link from 'next/link';
import { ArrowRight, CheckCircle2, Clock, Star } from 'lucide-react';

const BENEFITS = [
  'Matched by IELTS score, GPA & budget',
  'Results ranked by compatibility — highest first',
  'Takes under 2 minutes · Free · No sign-up',
  'Covers 40+ universities across 12 countries',
];

const LEVELS = ["Bachelor's", "Master's", 'PhD', 'Foundation'];

export function FinderTeaser() {
  return (
    <section className="py-12 md:py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-10 xl:gap-16 items-center">

          {/* Left — copy */}
          <div>
            <p className="label-tag">University Finder</p>
            <h2 className="section-heading mb-4">
              Find Your Perfect<br />University Match
            </h2>
            <p className="section-sub mb-7 max-w-md">
              Answer 4 quick questions and our finder instantly shows the universities that best fit your academic profile, goals, and budget — ranked by how well they match you.
            </p>

            <ul className="space-y-3 mb-8">
              {BENEFITS.map((b, i) => (
                <li key={i} className="flex items-start gap-3 text-stone-700 text-[14px]">
                  <CheckCircle2 className="w-4.5 h-4.5 text-accent flex-shrink-0 mt-0.5" />
                  {b}
                </li>
              ))}
            </ul>

            <div className="flex flex-col sm:flex-row items-start gap-3">
              <Link
                href="/finder"
                className="inline-flex items-center gap-2 bg-stone-900 text-white font-semibold text-sm px-7 py-3.5 rounded-lg hover:bg-stone-800"
              >
                Find My University Match <ArrowRight className="w-4 h-4" />
              </Link>
              <div className="flex items-center gap-1.5 text-stone-400 text-[13px] self-center">
                <Star className="w-4 h-4 fill-accent text-accent" />
                <span>Rated 4.9 by 500+ students</span>
              </div>
            </div>
          </div>

          {/* Right — static quiz preview */}
          <div className="relative">
            {/* Decorative background blob */}
            <div className="absolute -inset-4 bg-stone-50 rounded-3xl -z-10" />

            <div className="bg-white rounded-2xl border border-stone-200 shadow-sm p-6 sm:p-7">
              {/* Step indicator */}
              <div className="flex items-center justify-between mb-5">
                <p className="text-[11px] font-semibold text-stone-400 uppercase tracking-[0.15em]">Step 1 of 4</p>
                <div className="flex gap-1">
                  {[0, 1, 2, 3].map(i => (
                    <div
                      key={i}
                      className={`h-1.5 rounded-full ${i === 0 ? 'w-8 bg-stone-900' : 'w-4 bg-stone-200'}`}
                    />
                  ))}
                </div>
              </div>

              <h3 className="font-heading font-bold text-stone-900 text-[18px] mb-5 leading-snug">
                What level do you want to study?
              </h3>

              <div className="grid grid-cols-2 gap-2.5 mb-5">
                {LEVELS.map((level, i) => (
                  <div
                    key={level}
                    className={`px-4 py-3 rounded-xl border text-[13px] font-semibold text-center ${
                      i === 1
                        ? 'border-stone-900 bg-stone-900 text-white'
                        : 'border-stone-200 text-stone-600 bg-stone-50'
                    }`}
                  >
                    {level}
                  </div>
                ))}
              </div>

              {/* Match preview */}
              <div className="border-t border-stone-100 pt-4">
                <p className="text-[11px] font-semibold text-stone-400 uppercase tracking-[0.12em] mb-3">Top matches for Master&apos;s</p>
                <div className="space-y-2">
                  {[
                    { name: 'MAHSA University', country: '🇲🇾', match: 97 },
                    { name: 'Philips University', country: '🇨🇾', match: 91 },
                    { name: "Robert Gordon Uni", country: '🇬🇧', match: 85 },
                  ].map((u) => (
                    <div key={u.name} className="flex items-center justify-between text-[13px]">
                      <span className="flex items-center gap-1.5 text-stone-700 font-medium">
                        {u.country} {u.name}
                      </span>
                      <span className="text-accent font-bold text-[12px]">{u.match}% match</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* CTA inside card */}
              <Link
                href="/finder"
                className="mt-5 flex items-center justify-center gap-2 w-full py-2.5 bg-accent text-white text-[13px] font-semibold rounded-lg hover:bg-accent-dark"
              >
                Start the Quiz <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {/* Floating badge */}
            <div className="absolute -top-3 -right-3 bg-stone-900 text-white text-[11px] font-bold px-3 py-1.5 rounded-full flex items-center gap-1.5 shadow-lg">
              <Clock className="w-3 h-3" /> 2 min quiz
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
