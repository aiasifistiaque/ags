import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { COUNTRIES } from '@/data/countries';

export function CountriesCarousel() {
  return (
    <section className="py-12 md:py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="text-primary font-semibold text-xs uppercase tracking-[0.15em] mb-3">12 Destinations</p>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-stone-900 leading-tight">
              Where Will<br />You Study?
            </h2>
          </div>
          <Link href="/countries" className="hidden md:inline-flex items-center gap-1.5 text-sm text-primary font-semibold hover:underline">
            All Countries <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
          {COUNTRIES.map((country) => (
            <Link
              key={country.slug}
              href={`/countries/${country.slug}`}
              className="bg-bg border border-stone-200 rounded-xl p-4 hover:border-primary/40 hover:bg-white group"
            >
              <div className="text-3xl mb-3">{country.flagEmoji}</div>
              <p className="font-heading font-bold text-stone-900 text-sm mb-0.5 group-hover:text-primary">{country.name}</p>
              <p className="text-stone-400 text-xs mb-2.5 truncate">{country.tagline}</p>
              <span className="inline-block text-xs font-semibold text-primary/80 bg-primary/8 px-2 py-0.5 rounded">
                {country.visaSuccessRate}% visa success
              </span>
            </Link>
          ))}
        </div>

        <div className="mt-6 md:hidden">
          <Link href="/countries" className="text-sm text-primary font-semibold hover:underline">
            View All Countries →
          </Link>
        </div>
      </div>
    </section>
  );
}
