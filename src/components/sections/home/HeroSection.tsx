import Link from 'next/link';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { STAT_NUMBERS, WHATSAPP_URL } from '@/lib/constants';

export function HeroSection() {
  return (
    <div className="bg-primary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-40 pb-0">
        {/* Eyebrow */}
        <p className="text-white/60 text-xs font-semibold uppercase tracking-widest mb-5">
          Bangladesh&apos;s Trusted Study Abroad Consultancy
        </p>

        {/* Headline */}
        <h1 className="font-heading text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 max-w-3xl leading-[1.05]">
          Study Abroad,<br />Done Right.
        </h1>

        {/* Sub */}
        <p className="text-white/70 text-lg max-w-xl mb-10 leading-relaxed">
          From university selection to visa approval — AGS is your end-to-end partner for studying in the UK, Europe, Canada, Australia, and beyond.
        </p>

        {/* CTAs */}
        <div className="flex flex-wrap gap-3 mb-16">
          <Link
            href="/apply"
            className="inline-flex items-center gap-2 bg-accent text-white font-semibold text-base px-7 py-3.5 rounded-lg hover:bg-accent-dark"
          >
            Book Free Consultation <ArrowRight className="w-4 h-4" />
          </Link>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-white/10 text-white font-semibold text-base px-7 py-3.5 rounded-lg hover:bg-white/20 border border-white/20"
          >
            <MessageCircle className="w-4 h-4" /> WhatsApp Us
          </a>
        </div>
      </div>

      {/* Stats strip */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4">
            {STAT_NUMBERS.map((stat, i) => (
              <div
                key={i}
                className="py-7 text-center border-r border-white/10 last:border-r-0"
              >
                <p className="font-heading font-bold text-3xl md:text-4xl text-white mb-1">
                  {stat.value}{stat.suffix}
                </p>
                <p className="text-white/55 text-sm">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
