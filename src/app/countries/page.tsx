'use client';

import { useState, useMemo } from 'react';
import { CountryCard } from '@/components/country/CountryCard';
import { COUNTRIES } from '@/data/countries';
import type { Country } from '@/types/country';

const REGIONS: Array<Country['region'] | 'All'> = ['All', 'Europe', 'Asia-Pacific', 'North America', 'Oceania', 'Asia'];

export default function CountriesPage() {
  const [activeRegion, setActiveRegion] = useState<Country['region'] | 'All'>('All');

  const filtered = useMemo(
    () => (activeRegion === 'All' ? COUNTRIES : COUNTRIES.filter(c => c.region === activeRegion)),
    [activeRegion],
  );

  return (
    <main className="min-h-screen">
      {/* Hero */}
      <section className="bg-primary pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-flex items-center gap-2 bg-white/10 rounded-full px-4 py-1.5 text-sm text-white/90 font-medium mb-6">
            <span className="w-2 h-2 bg-accent rounded-full" />
            12+ Destinations Worldwide
          </span>
          <h1 className="font-heading text-4xl md:text-5xl font-bold text-white mb-6">
            Study Destinations
          </h1>
          <p className="text-white/75 text-lg max-w-2xl mx-auto">
            AGS has helped 500+ Bangladeshi students gain admission to universities across 12 countries.
            Explore your ideal destination below.
          </p>
        </div>
      </section>

      <section className="section-padding bg-bg">
        <div className="max-w-7xl mx-auto container-padding">
          {/* Region filter */}
          <div className="flex flex-wrap items-center gap-2 mb-10 justify-center">
            {REGIONS.map(region => (
              <button
                key={region}
                onClick={() => setActiveRegion(region)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  activeRegion === region
                    ? 'bg-primary text-white shadow-sm'
                    : 'bg-white text-gray-600 border border-border hover:border-primary/40 hover:text-primary'
                }`}
              >
                {region}
                {region !== 'All' && (
                  <span className="ml-1.5 text-xs opacity-70">
                    ({COUNTRIES.filter(c => c.region === region).length})
                  </span>
                )}
              </button>
            ))}
          </div>

          {/* Result count */}
          <p className="text-sm text-muted mb-6 text-center">
            Showing {filtered.length} destination{filtered.length !== 1 ? 's' : ''}
            {activeRegion !== 'All' ? ` in ${activeRegion}` : ''}
          </p>

          {/* Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filtered.map(country => (
              <div key={country.slug}>
                <CountryCard country={country} variant="grid" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-primary section-padding">
        <div className="max-w-3xl mx-auto container-padding text-center">
          <p className="text-accent font-semibold text-sm uppercase tracking-widest mb-3">
            Not sure where to go?
          </p>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-white mb-4">
            Let AGS Guide Your Decision
          </h2>
          <p className="text-white/75 text-lg mb-8">
            Take our free 2-minute University Finder quiz and get personalised recommendations based on your profile, budget, and goals.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/finder"
              className="inline-flex items-center justify-center px-8 py-3.5 bg-accent text-white font-semibold rounded-xl hover:bg-accent/90 transition-colors"
            >
              Find My University
            </a>
            <a
              href="/contact"
              className="inline-flex items-center justify-center px-8 py-3.5 border-2 border-white text-white font-semibold rounded-xl hover:bg-white hover:text-primary transition-colors"
            >
              Talk to a Counsellor
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
