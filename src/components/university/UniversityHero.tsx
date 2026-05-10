import Link from 'next/link';
import { ChevronRight, MapPin, Users, Star, ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { formatCurrency } from '@/lib/utils';
import { WHATSAPP_URL } from '@/lib/constants';
import type { University } from '@/types/university';

interface UniversityHeroProps {
  university: University;
}

export function UniversityHero({ university: uni }: UniversityHeroProps) {
  return (
    <section className="relative min-h-[60vh] flex items-end overflow-hidden">
      {/* Background */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `url(${uni.heroImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-gray-900/90 via-gray-900/50 to-gray-900/10" />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 pt-32">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-1.5 text-white/70 text-sm mb-6">
          <Link href="/" className="hover:text-white transition-colors">Home</Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <Link href="/universities" className="hover:text-white transition-colors">Universities</Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <Link href={`/countries/${uni.countrySlug}`} className="hover:text-white transition-colors">{uni.country}</Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-white truncate">{uni.name}</span>
        </nav>

        <div className="grid lg:grid-cols-3 gap-8 items-end">
          {/* Left: Name + details */}
          <div className="lg:col-span-2">
            <div className="flex flex-wrap items-center gap-2 mb-3">
              {uni.isPartner && (
                <span className="bg-accent text-white text-xs font-bold px-3 py-1 rounded-full">
                  AGS Partner University
                </span>
              )}
              {uni.qsRanking && (
                <span className="bg-white/20 text-white text-xs font-medium px-3 py-1 rounded-full">
                  QS World Ranking #{uni.qsRanking}
                </span>
              )}
              <span className="bg-white/20 text-white text-xs font-medium px-3 py-1 rounded-full capitalize">
                {uni.type} University
              </span>
            </div>

            <h1 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-3 leading-tight">
              {uni.name}
            </h1>

            <div className="flex flex-wrap items-center gap-4 text-white/80 text-sm mb-6">
              <span className="flex items-center gap-1.5">
                <MapPin className="w-4 h-4" />
                {uni.city}, {uni.country}
              </span>
              <span className="flex items-center gap-1.5">
                <Users className="w-4 h-4" />
                {uni.agsSuccessCount}+ AGS placements
              </span>
              <span className="flex items-center gap-1.5">
                <Star className="w-4 h-4 fill-accent text-accent" />
                {uni.agsSuccessRate}% visa success
              </span>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <Button href="/apply" variant="accent" size="lg">
                Apply to {uni.name.split(' ')[0]}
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

          {/* Right: Quick info card */}
          <div className="hidden lg:block">
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20">
              <div className="space-y-4">
                <div className="flex justify-between items-start">
                  <span className="text-white/70 text-sm">Tuition (per year)</span>
                  <div className="text-right">
                    <p className="text-white font-bold">
                      {formatCurrency(uni.tuitionMin, uni.currency)}
                    </p>
                    <p className="text-white/60 text-xs">up to {formatCurrency(uni.tuitionMax, uni.currency)}</p>
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-white/70 text-sm">Min. IELTS</span>
                  <span className="text-white font-bold">{uni.minIELTS}+</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-white/70 text-sm">Intakes</span>
                  <span className="text-white font-semibold text-sm">{uni.intakes.join(' · ')}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-white/70 text-sm">Founded</span>
                  <span className="text-white font-semibold">{uni.founded}</span>
                </div>
                {uni.website && (
                  <a
                    href={uni.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 text-white/70 hover:text-white text-sm transition-colors pt-2 border-t border-white/15"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    Official Website
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
