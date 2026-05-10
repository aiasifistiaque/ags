'use client';

import { ArrowRight, MessageCircle, Star } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { WHATSAPP_URL } from '@/lib/constants';

const statsItems = [
  { value: '500+', label: 'Success Stories' },
  { value: '40+', label: 'Partner Universities' },
  { value: '92%', label: 'UK Visa Success' },
];

const COUNTRY_FLAGS = [
  { emoji: '🇬🇧', name: 'UK' }, { emoji: '🇺🇸', name: 'USA' }, { emoji: '🇨🇦', name: 'Canada' },
  { emoji: '🇦🇺', name: 'Australia' }, { emoji: '🇲🇾', name: 'Malaysia' }, { emoji: '🇨🇾', name: 'Cyprus' },
];

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-primary" />
      <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary/95 to-primary-hover" />

      {/* SVG World Map Decoration */}
      <div className="absolute inset-0 opacity-5 pointer-events-none overflow-hidden">
        <svg viewBox="0 0 1440 800" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
          <path d="M720 400 C720 400 600 300 500 350 C400 400 350 500 300 480 C250 460 200 400 150 420 C100 440 80 500 60 480" stroke="white" strokeWidth="0.5" fill="none" opacity="0.5"/>
          <circle cx="300" cy="200" r="80" fill="none" stroke="white" strokeWidth="0.3" opacity="0.4"/>
          <circle cx="900" cy="350" r="120" fill="none" stroke="white" strokeWidth="0.3" opacity="0.4"/>
          <circle cx="1200" cy="150" r="60" fill="none" stroke="white" strokeWidth="0.3" opacity="0.3"/>
        </svg>
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Content */}
          <div className="text-white">
            {/* Eyebrow */}
            <div>
              <span className="inline-flex items-center gap-2 bg-white/10 rounded-full px-4 py-1.5 text-sm text-white/90 font-medium mb-6">
                <span className="w-2 h-2 bg-accent rounded-full animate-pulse" />
                Bangladesh&apos;s Trusted Study Abroad Consultancy
              </span>
            </div>

            {/* Headline */}
            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              Dream Big.{' '}
              <span className="text-accent">Study Globally.</span>
              <br />
              Succeed Everywhere.
            </h1>

            {/* Subtext */}
            <p className="text-white/75 text-lg leading-relaxed mb-8 max-w-xl">
              500+ Bangladeshi students have already achieved their study-abroad dreams with AGS.
              Free counselling, expert visa guidance, 40+ partner universities across 12 countries.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 mb-10">
              <Button href="/apply" variant="accent" size="lg" rightIcon={<ArrowRight className="w-5 h-5" />}>
                Start Your Journey
              </Button>
              <Button
                href={WHATSAPP_URL}
                variant="outline"
                size="lg"
                target="_blank"
                rel="noopener noreferrer"
                leftIcon={<MessageCircle className="w-5 h-5" />}
              >
                Talk to Counsellor
              </Button>
            </div>

            {/* Social proof */}
            <div className="flex items-center gap-3">
              <div className="flex -space-x-2">
                {['R', 'T', 'A', 'F', 'S'].map((letter, i) => (
                  <div
                    key={i}
                    className="w-9 h-9 rounded-full border-2 border-primary flex items-center justify-center text-xs font-bold"
                    style={{ backgroundColor: i % 2 === 0 ? '#1A8A56' : '#F5A623', color: 'white' }}
                  >
                    {letter}
                  </div>
                ))}
              </div>
              <div>
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-accent text-accent" />
                  ))}
                </div>
                <p className="text-white/70 text-xs">500+ success stories</p>
              </div>
            </div>
          </div>

          {/* Right: Stats Card */}
          <div className="hidden lg:block">
            <div className="bg-white/10 backdrop-blur-md rounded-3xl p-8 border border-white/20">
              <h3 className="font-heading text-white font-bold text-xl mb-6">Our Track Record</h3>
              <div className="space-y-6">
                {statsItems.map((stat, i) => (
                  <div key={i} className="flex items-center justify-between">
                    <span className="text-white/70 text-sm">{stat.label}</span>
                    <span className="font-heading font-bold text-3xl text-accent">{stat.value}</span>
                  </div>
                ))}
              </div>
              <div className="mt-8 pt-6 border-t border-white/15">
                <p className="text-white/60 text-sm mb-3">Study destinations:</p>
                <div className="flex flex-wrap gap-2">
                  {COUNTRY_FLAGS.map(c => (
                    <span key={c.name} className="flex items-center gap-1 bg-white/10 rounded-full px-3 py-1 text-sm text-white/90">
                      {c.emoji} {c.name}
                    </span>
                  ))}
                  <span className="bg-white/10 rounded-full px-3 py-1 text-sm text-white/70">+6 more</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 80" className="w-full" preserveAspectRatio="none">
          <path d="M0,80 C480,0 960,80 1440,40 L1440,80 Z" fill="#FAFAF8" />
        </svg>
      </div>
    </section>
  );
}
