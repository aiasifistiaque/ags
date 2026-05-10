'use client';

import { useState, useEffect } from 'react';
import { Quote, ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { getInitials } from '@/lib/utils';
import { TESTIMONIALS } from '@/data/testimonials';

export function TestimonialsSection() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setCurrent(c => (c + 1) % TESTIMONIALS.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [paused]);

  const prev = () => setCurrent(c => (c - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  const next = () => setCurrent(c => (c + 1) % TESTIMONIALS.length);

  const t = TESTIMONIALS[current];

  return (
    <section className="section-padding bg-primary text-white overflow-hidden">
      <div className="max-w-7xl mx-auto container-padding">
        <SectionHeader
          eyebrow="Student Stories"
          heading="Real Students, Real Results"
          subheading="Hear from Bangladeshi students who achieved their study-abroad dreams with AGS."
          className="mb-14 [&_h2]:text-white [&_p]:text-white/70 [&_p.text-accent]:text-accent"
        />

        <div
          className="max-w-3xl mx-auto"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-8 md:p-10 border border-white/20 transition-opacity duration-300">
            <Quote className="w-10 h-10 text-accent mb-6 opacity-80" />

            <p className="text-white text-lg md:text-xl leading-relaxed mb-8 italic">
              &ldquo;{t.quote}&rdquo;
            </p>

            <div className="flex items-center gap-4">
              {/* Avatar */}
              <div className="w-14 h-14 rounded-full bg-accent flex items-center justify-center font-bold text-white text-lg flex-shrink-0">
                {getInitials(t.name)}
              </div>
              <div>
                <p className="font-heading font-bold text-white text-base">{t.name}</p>
                <p className="text-white/70 text-sm">{t.course}</p>
                <p className="text-white/60 text-sm">{t.university} · {t.country}</p>
              </div>
              <div className="ml-auto flex flex-col items-end gap-1">
                <div className="flex gap-1">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-accent text-accent" />
                  ))}
                </div>
                <span className="text-white/50 text-xs">{t.year}</span>
              </div>
            </div>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={prev}
              className="w-10 h-10 rounded-full border border-white/30 flex items-center justify-center hover:bg-white/10 transition-colors"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <div className="flex gap-2">
              {TESTIMONIALS.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`h-1.5 rounded-full transition-all ${i === current ? 'w-8 bg-accent' : 'w-3 bg-white/30'}`}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>

            <button
              onClick={next}
              className="w-10 h-10 rounded-full border border-white/30 flex items-center justify-center hover:bg-white/10 transition-colors"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
