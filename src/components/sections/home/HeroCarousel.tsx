'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';

const SLIDES = [
  {
    image: 'https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?w=1800&q=85',
    eyebrow: "Bangladesh's Trusted Study Abroad Consultancy",
    heading: 'Study Abroad,\nDone Right.',
    sub: 'From university selection to visa approval — your end-to-end partner for studying in the UK, Europe, Canada, Australia and beyond.',
    cta: { label: 'Book Free Consultation', href: '/apply' },
    ctaSecondary: { label: 'Explore Universities', href: '/universities' },
  },
  {
    image: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=1800&q=85',
    eyebrow: '500+ Students Placed Successfully',
    heading: 'Your Dream\nUniversity Awaits.',
    sub: 'Access 40+ partner universities across 12 countries. Let our expert counsellors find the perfect program for your profile.',
    cta: { label: 'Find My University', href: '/finder' },
    ctaSecondary: { label: 'View Success Stories', href: '/success-stories' },
  },
  {
    image: 'https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?w=1800&q=85',
    eyebrow: '92% UK Visa Success Rate',
    heading: 'Expert Visa\nGuidance.',
    sub: 'Our dedicated visa specialists have achieved one of the highest success rates in Bangladesh. Your visa, our expertise.',
    cta: { label: 'Visa Support Services', href: '/services/visa' },
    ctaSecondary: { label: 'Eligibility Checker', href: '/eligibility' },
  },
];

export function HeroCarousel() {
  const [current, setCurrent] = useState(0);

  const prev = () => setCurrent(c => (c - 1 + SLIDES.length) % SLIDES.length);
  const next = () => setCurrent(c => (c + 1) % SLIDES.length);

  const slide = SLIDES[current];

  return (
    <section className="relative h-screen min-h-[600px] max-h-[860px] overflow-hidden">
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${slide.image})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/45 to-black/15" />

      {/* Content */}
      <div className="relative h-full flex items-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-16">
          <div className="max-w-2xl">
            <p className="text-white/60 text-xs font-semibold uppercase tracking-[0.2em] mb-5">
              {slide.eyebrow}
            </p>
            <h1
              className="font-heading text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-5 leading-[1.05]"
              style={{ whiteSpace: 'pre-line' }}
            >
              {slide.heading}
            </h1>
            <p className="text-white/70 text-lg leading-relaxed mb-9 max-w-lg">
              {slide.sub}
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href={slide.cta.href}
                className="inline-flex items-center gap-2 bg-accent text-white font-semibold px-7 py-3.5 rounded-lg hover:bg-accent-dark text-sm"
              >
                {slide.cta.label} <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href={slide.ctaSecondary.href}
                className="inline-flex items-center gap-2 bg-white/15 text-white font-semibold px-7 py-3.5 rounded-lg hover:bg-white/25 border border-white/25 text-sm"
              >
                {slide.ctaSecondary.label}
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Arrow buttons */}
      <button
        onClick={prev}
        className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 w-11 h-11 bg-white/15 rounded-full flex items-center justify-center text-white hover:bg-white/30 border border-white/20"
        aria-label="Previous slide"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>
      <button
        onClick={next}
        className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 w-11 h-11 bg-white/15 rounded-full flex items-center justify-center text-white hover:bg-white/30 border border-white/20"
        aria-label="Next slide"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Bottom controls */}
      <div className="absolute bottom-8 left-0 right-0 flex items-center justify-center gap-2">
        {SLIDES.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`rounded-full ${i === current ? 'w-7 h-2 bg-accent' : 'w-2 h-2 bg-white/40'}`}
            aria-label={`Slide ${i + 1}`}
          />
        ))}
      </div>

      {/* Slide counter */}
      <div className="absolute bottom-7 right-8 text-white/40 text-xs font-medium tabular-nums">
        {String(current + 1).padStart(2, '0')} / {String(SLIDES.length).padStart(2, '0')}
      </div>
    </section>
  );
}
