import Link from 'next/link';
import { ChevronRight, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { WHATSAPP_URL } from '@/lib/constants';
import type { Country } from '@/types/country';

interface CountryHeroProps {
  country: Country;
}

export function CountryHero({ country }: CountryHeroProps) {
  return (
    <section className="relative min-h-[70vh] flex items-end overflow-hidden">
      {/* Background image */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `url(${country.heroImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />
      {/* Gradient overlays */}
      <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/50 to-primary/10" />
      <div className="absolute inset-0 bg-gradient-to-r from-primary/60 to-transparent" />

      {/* Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 pt-32">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-1.5 text-white/70 text-sm mb-6">
          <Link href="/" className="hover:text-white transition-colors">Home</Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <Link href="/countries" className="hover:text-white transition-colors">Study Destinations</Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-white">{country.name}</span>
        </nav>

        <div className="grid lg:grid-cols-2 gap-10 items-end">
          <div>
            {/* Flag + name */}
            <div className="flex items-center gap-4 mb-4">
              <span className="text-6xl">{country.flagEmoji}</span>
              <div>
                <p className="text-white/70 text-sm uppercase tracking-widest font-medium">{country.region}</p>
                <h1 className="font-heading text-4xl md:text-5xl font-bold text-white leading-tight">
                  Study in {country.name}
                </h1>
              </div>
            </div>

            {/* Tagline */}
            <p className="text-white/85 text-lg leading-relaxed mb-8 max-w-xl">
              {country.tagline}
            </p>

            {/* Highlights (first 3) */}
            <ul className="space-y-2 mb-8">
              {country.highlights.slice(0, 3).map(h => (
                <li key={h} className="flex items-start gap-2 text-white/80 text-sm">
                  <CheckCircle2 className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" />
                  {h}
                </li>
              ))}
            </ul>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-3">
              <Button href="/apply" variant="accent" size="lg">
                Apply for {country.name}
              </Button>
              <Button
                href={WHATSAPP_URL}
                variant="outline"
                size="lg"
                target="_blank"
                rel="noopener noreferrer"
              >
                Free Consultation
              </Button>
            </div>
          </div>

          {/* Visa success badge */}
          <div className="hidden lg:flex justify-end">
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 w-64">
              <p className="text-white/70 text-sm mb-2">AGS Client Success Rate</p>
              <p className="font-heading text-6xl font-bold text-accent mb-1">{country.visaSuccessRate}%</p>
              <p className="text-white/60 text-xs">
                Based on {country.name} visa applications processed by AGS
              </p>
              <div className="mt-4 pt-4 border-t border-white/15 space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-white/60">Processing</span>
                  <span className="text-white font-medium">{country.processingTime}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-white/60">Work Rights</span>
                  <span className="text-white font-medium text-right text-xs">{country.workRights.split(',')[0]}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
