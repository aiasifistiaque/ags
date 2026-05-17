import Link from 'next/link';
import Image from 'next/image';
import { MapPin, ArrowRight } from 'lucide-react';
import { UNIVERSITIES } from '@/data/universities';
import { formatCurrency } from '@/lib/utils';

export function TopUniversitiesSection() {
  const featured = UNIVERSITIES.filter(u => u.isPartner).slice(0, 6);

  return (
    <section className="py-12 md:py-16 bg-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-12">
          <div>
            <p className="label-tag">Partner Universities</p>
            <h2 className="section-heading">
              Top Universities<br />We Work With
            </h2>
            <p className="section-sub mt-3 max-w-md">
              Direct admission partnerships — faster decisions, better scholarships, exclusive intake allocations.
            </p>
          </div>
          <Link href="/universities" className="hidden md:inline-flex items-center gap-1.5 text-sm text-primary font-semibold hover:underline">
            All Universities <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {featured.map(uni => (
            <Link
              key={uni.slug}
              href={`/universities/${uni.slug}`}
              className="group bg-white rounded-xl border border-stone-200 overflow-hidden hover:border-primary/40 hover:shadow-lg"
            >
              {/* Hero image */}
              <div className="relative h-44 overflow-hidden">
                <Image
                  src={uni.heroImage}
                  alt={uni.name}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover"
                  unoptimized
                />
                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />

                {/* Badges */}
                <div className="absolute top-3 left-3 flex gap-1.5">
                  <span className="text-xs bg-primary text-white rounded px-2 py-0.5 font-semibold backdrop-blur-sm">
                    AGS Partner
                  </span>
                  {uni.qsRanking && (
                    <span className="text-xs bg-white/90 text-stone-800 rounded px-2 py-0.5 font-medium">
                      QS #{uni.qsRanking}
                    </span>
                  )}
                </div>

                {/* Country flag + city on image */}
                <div className="absolute bottom-3 left-3">
                  <p className="text-white text-xs flex items-center gap-1 font-medium">
                    <MapPin className="w-3 h-3" />
                    {uni.city}, {uni.country}
                  </p>
                </div>
              </div>

              {/* Card body */}
              <div className="p-4">
                <h3 className="font-heading font-bold text-stone-900 text-sm mb-3 group-hover:text-primary leading-tight line-clamp-1">
                  {uni.name}
                </h3>

                <div className="grid grid-cols-3 gap-2 pt-3 border-t border-stone-100">
                  <div className="text-center">
                    <p className="text-[10px] text-stone-400 uppercase tracking-wide mb-0.5">IELTS</p>
                    <p className="font-bold text-sm text-stone-900">{uni.minIELTS}+</p>
                  </div>
                  <div className="text-center border-x border-stone-100">
                    <p className="text-[10px] text-stone-400 uppercase tracking-wide mb-0.5">Success</p>
                    <p className="font-bold text-sm text-primary">{uni.agsSuccessRate}%</p>
                  </div>
                  <div className="text-center">
                    <p className="text-[10px] text-stone-400 uppercase tracking-wide mb-0.5">From</p>
                    <p className="font-bold text-xs text-stone-900">{formatCurrency(uni.tuitionMin, uni.currency)}</p>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-8 text-center">
          <Link
            href="/universities"
            className="inline-flex items-center gap-2 border border-stone-300 text-stone-700 font-semibold text-sm px-7 py-3 rounded-lg hover:border-primary hover:text-primary"
          >
            View All Universities <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
