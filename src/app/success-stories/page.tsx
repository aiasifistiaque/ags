'use client';

import { useState, useMemo } from 'react';
import { SuccessStoryCard } from '@/components/success-stories/SuccessStoryCard';
import { TESTIMONIALS } from '@/data/testimonials';
import { COUNTRIES } from '@/data/countries';

export default function SuccessStoriesPage() {
  const [activeCountry, setActiveCountry] = useState('All');

  const countries = useMemo(() => {
    const seen = new Set<string>();
    const list: string[] = [];
    TESTIMONIALS.forEach(t => {
      if (!seen.has(t.country)) { seen.add(t.country); list.push(t.country); }
    });
    return ['All', ...list];
  }, []);

  const filtered = useMemo(
    () => activeCountry === 'All' ? TESTIMONIALS : TESTIMONIALS.filter(t => t.country === activeCountry),
    [activeCountry],
  );

  return (
    <main className="min-h-screen">
      {/* Hero */}
      <section className="bg-primary pt-32 pb-20 text-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="font-heading text-4xl md:text-5xl font-bold text-white mb-4">
            Success Stories
          </h1>
          <p className="text-white/75 text-lg max-w-2xl mx-auto">
            500+ Bangladeshi students have achieved their study-abroad dreams with AGS.
            Here are some of their stories.
          </p>
        </div>
      </section>

      <section className="section-padding bg-bg">
        <div className="max-w-7xl mx-auto container-padding">
          {/* Filter */}
          <div className="flex flex-wrap justify-center gap-2 mb-10">
            {countries.map(country => (
              <button
                key={country}
                onClick={() => setActiveCountry(country)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  activeCountry === country
                    ? 'bg-primary text-white'
                    : 'bg-white border border-border text-gray-600 hover:border-primary/40 hover:text-primary'
                }`}
              >
                {country !== 'All' && COUNTRIES.find(c => c.name === country)?.flagEmoji + ' '}
                {country}
              </button>
            ))}
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {filtered.map(t => (
              <SuccessStoryCard key={t.id} testimonial={t} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-primary section-padding">
        <div className="max-w-3xl mx-auto container-padding text-center">
          <h2 className="font-heading text-3xl font-bold text-white mb-4">
            Your Success Story Starts Here
          </h2>
          <p className="text-white/75 mb-8">
            Join 500+ Bangladeshi students who chose AGS for their study-abroad journey.
          </p>
          <a
            href="/apply"
            className="inline-flex items-center gap-2 px-8 py-3.5 bg-accent text-white font-semibold rounded-xl hover:bg-accent/90 transition-colors"
          >
            Start Your Journey
          </a>
        </div>
      </section>
    </main>
  );
}
