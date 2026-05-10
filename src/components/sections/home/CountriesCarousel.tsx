'use client';

import { useRef } from 'react';
import Link from 'next/link';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Badge } from '@/components/ui/Badge';
import { COUNTRIES } from '@/data/countries';

export function CountriesCarousel() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (dir: 'left' | 'right') => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: dir === 'left' ? -280 : 280, behavior: 'smooth' });
    }
  };

  return (
    <section className="section-padding bg-white">
      <div className="max-w-7xl mx-auto container-padding">
        <div className="flex items-end justify-between mb-10">
          <SectionHeader
            eyebrow="12 Destinations"
            heading="Where Will You Study?"
            align="left"
          />
          <div className="hidden md:flex items-center gap-2">
            <button
              onClick={() => scroll('left')}
              className="w-10 h-10 rounded-full border border-border flex items-center justify-center hover:bg-gray-50 transition-colors"
              aria-label="Scroll left"
            >
              <ChevronLeft className="w-5 h-5 text-muted" />
            </button>
            <button
              onClick={() => scroll('right')}
              className="w-10 h-10 rounded-full border border-border flex items-center justify-center hover:bg-gray-50 transition-colors"
              aria-label="Scroll right"
            >
              <ChevronRight className="w-5 h-5 text-muted" />
            </button>
          </div>
        </div>

        <div
          ref={scrollRef}
          className="flex gap-4 overflow-x-auto scroll-smooth pb-4 -mx-4 px-4"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {COUNTRIES.map((country) => (
            <div
              key={country.slug}
              className="flex-shrink-0 w-64"
            >
              <Link href={`/countries/${country.slug}`}>
                <div className="bg-white border border-border rounded-2xl p-5 cursor-pointer transition-all duration-200 hover:border-primary/40 hover:-translate-y-1 hover:shadow-md h-full">
                  <div className="text-5xl mb-3">{country.flagEmoji}</div>
                  <h3 className="font-heading font-bold text-gray-900 mb-2">{country.name}</h3>
                  <p className="text-muted text-xs mb-3 leading-relaxed line-clamp-2">{country.tagline}</p>
                  <Badge variant="green" className="mb-3">
                    {country.visaSuccessRate}% Visa Success
                  </Badge>
                  <div className="flex items-center gap-1 text-primary text-sm font-semibold">
                    Explore <ArrowRight className="w-4 h-4" />
                  </div>
                </div>
              </Link>
            </div>
          ))}

          {/* See All Card */}
          <div className="flex-shrink-0 w-48">
            <Link href="/countries">
              <div className="h-full min-h-[180px] bg-primary/5 border-2 border-dashed border-primary/30 rounded-2xl flex flex-col items-center justify-center gap-3 hover:bg-primary/10 transition-colors cursor-pointer">
                <div className="text-3xl">🌍</div>
                <p className="font-semibold text-primary text-sm text-center">View All 12 Countries</p>
                <ArrowRight className="w-4 h-4 text-primary" />
              </div>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
