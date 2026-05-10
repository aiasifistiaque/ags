import Link from 'next/link';
import { ArrowRight, Clock, DollarSign } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { Country } from '@/types/country';

interface CountryCardProps {
  country: Country;
  variant?: 'grid' | 'carousel' | 'compact';
}

export function CountryCard({ country, variant = 'grid' }: CountryCardProps) {
  if (variant === 'compact') {
    return (
      <Link
        href={`/countries/${country.slug}`}
        className="flex items-center gap-3 p-3 rounded-xl hover:bg-bg transition-colors group"
      >
        <span className="text-2xl">{country.flagEmoji}</span>
        <div className="flex-1 min-w-0">
          <p className="font-semibold text-sm text-gray-900 truncate">{country.name}</p>
          <p className="text-xs text-muted">{country.visaSuccessRate}% visa success</p>
        </div>
        <ArrowRight className="w-4 h-4 text-muted group-hover:text-primary transition-colors flex-shrink-0" />
      </Link>
    );
  }

  if (variant === 'carousel') {
    return (
      <Link
        href={`/countries/${country.slug}`}
        className="block flex-shrink-0 w-64 bg-white rounded-2xl overflow-hidden shadow-sm border border-border hover:shadow-md hover:border-primary/30 transition-all group"
      >
        <div
          className="h-36 relative flex items-end p-4"
          style={{
            backgroundImage: `linear-gradient(to bottom, rgba(10,92,54,0.1), rgba(10,92,54,0.7)), url(${country.heroImage})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        >
          <div className="flex items-center gap-2">
            <span className="text-3xl">{country.flagEmoji}</span>
            <div>
              <p className="text-white font-bold text-lg leading-tight">{country.name}</p>
              <span className="text-xs text-white/80 bg-white/20 rounded-full px-2 py-0.5">
                {country.region}
              </span>
            </div>
          </div>
        </div>
        <div className="p-4">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs text-muted">AGS Visa Success</span>
            <span className="text-sm font-bold text-primary">{country.visaSuccessRate}%</span>
          </div>
          <div className="w-full bg-gray-100 rounded-full h-1.5 mb-4">
            <div
              className="bg-primary rounded-full h-1.5"
              style={{ width: `${country.visaSuccessRate}%` }}
            />
          </div>
          <div className="flex items-center justify-between text-xs text-muted">
            <span className="flex items-center gap-1">
              <Clock className="w-3 h-3" />
              {country.processingTime}
            </span>
            <span className="text-primary font-medium group-hover:underline">
              Explore →
            </span>
          </div>
        </div>
      </Link>
    );
  }

  // grid variant (default)
  return (
    <Link
      href={`/countries/${country.slug}`}
      className={cn(
        'block bg-white rounded-2xl overflow-hidden border border-border',
        'hover:shadow-lg hover:border-primary/30 transition-all duration-300 group'
      )}
    >
      {/* Hero image */}
      <div
        className="h-48 relative flex items-end p-5"
        style={{
          backgroundImage: `linear-gradient(to bottom, rgba(10,92,54,0.05), rgba(10,92,54,0.75)), url(${country.heroImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="flex items-center gap-3">
          <span className="text-4xl">{country.flagEmoji}</span>
          <div>
            <p className="text-white font-bold text-xl leading-tight">{country.name}</p>
            <span className="inline-block text-xs text-white/80 bg-white/20 rounded-full px-2.5 py-0.5 mt-1">
              {country.region}
            </span>
          </div>
        </div>
      </div>

      {/* Card body */}
      <div className="p-5">
        <p className="text-sm text-muted leading-relaxed mb-4 line-clamp-2">{country.tagline}</p>

        {/* Visa success rate */}
        <div className="mb-4">
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-xs text-muted">AGS Visa Success Rate</span>
            <span className="text-sm font-bold text-primary">{country.visaSuccessRate}%</span>
          </div>
          <div className="w-full bg-gray-100 rounded-full h-2">
            <div
              className="bg-primary rounded-full h-2 transition-all duration-700"
              style={{ width: `${country.visaSuccessRate}%` }}
            />
          </div>
        </div>

        {/* Quick stats row */}
        <div className="grid grid-cols-2 gap-3 mb-5">
          <div className="bg-bg rounded-lg p-2.5">
            <p className="text-xs text-muted mb-0.5">Processing Time</p>
            <p className="text-sm font-semibold text-gray-900 flex items-center gap-1">
              <Clock className="w-3 h-3 text-primary" />
              {country.processingTime}
            </p>
          </div>
          <div className="bg-bg rounded-lg p-2.5">
            <p className="text-xs text-muted mb-0.5">Avg. Tuition</p>
            <p className="text-sm font-semibold text-gray-900 flex items-center gap-1">
              <DollarSign className="w-3 h-3 text-primary" />
              {Math.round((country.tuitionRangeMin + country.tuitionRangeMax) / 2 / 1000)}k {country.currency}/yr
            </p>
          </div>
        </div>

        {/* Popular courses */}
        <div className="flex flex-wrap gap-1.5 mb-5">
          {country.popularCourses.slice(0, 3).map(course => (
            <span key={course} className="text-xs bg-primary/8 text-primary rounded-full px-2.5 py-1">
              {course}
            </span>
          ))}
          {country.popularCourses.length > 3 && (
            <span className="text-xs bg-gray-100 text-muted rounded-full px-2.5 py-1">
              +{country.popularCourses.length - 3} more
            </span>
          )}
        </div>

        {/* CTA */}
        <div className="flex items-center justify-between">
          <span className="text-xs text-muted">{country.universities.length} partner universities</span>
          <span className="inline-flex items-center gap-1 text-sm font-semibold text-primary group-hover:gap-2 transition-all">
            Explore <ArrowRight className="w-4 h-4" />
          </span>
        </div>
      </div>
    </Link>
  );
}
