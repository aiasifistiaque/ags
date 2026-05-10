import Link from 'next/link';
import { MapPin, Star, DollarSign, BookOpen } from 'lucide-react';
import { cn, formatCurrency } from '@/lib/utils';
import type { University } from '@/types/university';

interface UniversityCardProps {
  university: University;
  view?: 'grid' | 'list';
  showCompare?: boolean;
  isCompared?: boolean;
  onCompareToggle?: (slug: string) => void;
}

export function UniversityCard({
  university: uni,
  view = 'grid',
  showCompare = false,
  isCompared = false,
  onCompareToggle,
}: UniversityCardProps) {
  if (view === 'list') {
    return (
      <div className={cn(
        'bg-white rounded-xl border border-border hover:border-primary/30 hover:shadow-md transition-all',
        'flex flex-col sm:flex-row gap-4 p-4'
      )}>
        {/* Logo placeholder */}
        <div className="w-full sm:w-20 h-20 bg-bg rounded-xl flex items-center justify-center flex-shrink-0 border border-border">
          <BookOpen className="w-7 h-7 text-muted" />
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2 mb-1">
            <Link
              href={`/universities/${uni.slug}`}
              className="font-heading font-bold text-gray-900 hover:text-primary transition-colors text-base leading-tight"
            >
              {uni.name}
            </Link>
            <div className="flex items-center gap-1.5 flex-shrink-0">
              {uni.isPartner && (
                <span className="text-xs bg-primary/10 text-primary rounded-full px-2 py-0.5 font-medium">
                  Partner
                </span>
              )}
              {uni.qsRanking && (
                <span className="text-xs bg-accent/10 text-accent rounded-full px-2 py-0.5 font-medium">
                  QS #{uni.qsRanking}
                </span>
              )}
            </div>
          </div>

          <div className="flex items-center gap-3 text-xs text-muted mb-2">
            <span className="flex items-center gap-1">
              <MapPin className="w-3 h-3" />
              {uni.city}, {uni.country}
            </span>
            <span className="capitalize">{uni.type}</span>
            <span>Est. {uni.founded}</span>
          </div>

          <p className="text-sm text-muted line-clamp-2 mb-3">{uni.description}</p>

          <div className="flex items-center gap-4 text-xs">
            <span className="flex items-center gap-1 text-gray-700">
              <DollarSign className="w-3 h-3 text-primary" />
              {formatCurrency(uni.tuitionMin, uni.currency)} – {formatCurrency(uni.tuitionMax, uni.currency)}/yr
            </span>
            <span className="flex items-center gap-1 text-gray-700">
              <Star className="w-3 h-3 text-accent fill-accent" />
              {uni.agsSuccessRate}% success
            </span>
            <span className="text-gray-700">IELTS {uni.minIELTS}+</span>
          </div>
        </div>

        <div className="flex sm:flex-col items-center gap-2 sm:justify-center">
          <Link
            href={`/universities/${uni.slug}`}
            className="px-4 py-2 bg-primary text-white text-sm font-semibold rounded-lg hover:bg-primary-hover transition-colors whitespace-nowrap"
          >
            View Details
          </Link>
          {showCompare && (
            <button
              onClick={() => onCompareToggle?.(uni.slug)}
              className={cn(
                'px-4 py-2 text-sm font-medium rounded-lg border transition-colors whitespace-nowrap',
                isCompared
                  ? 'bg-primary/10 text-primary border-primary/30'
                  : 'bg-white text-gray-600 border-border hover:border-primary/30'
              )}
            >
              {isCompared ? 'Comparing' : 'Compare'}
            </button>
          )}
        </div>
      </div>
    );
  }

  // grid variant
  return (
    <div className="bg-white rounded-2xl border border-border hover:border-primary/30 hover:shadow-lg transition-all group overflow-hidden">
      {/* Hero */}
      <div
        className="h-40 relative flex items-end p-4"
        style={{
          backgroundImage: `linear-gradient(to bottom, transparent, rgba(10,92,54,0.6)), url(${uni.heroImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="flex items-center gap-1.5">
          {uni.isPartner && (
            <span className="text-xs bg-accent text-white rounded-full px-2.5 py-0.5 font-semibold">
              AGS Partner
            </span>
          )}
          {uni.qsRanking && (
            <span className="text-xs bg-white/90 text-gray-800 rounded-full px-2.5 py-0.5 font-medium">
              QS #{uni.qsRanking}
            </span>
          )}
        </div>
      </div>

      <div className="p-5">
        <Link
          href={`/universities/${uni.slug}`}
          className="font-heading font-bold text-gray-900 hover:text-primary transition-colors text-base leading-tight block mb-1 group-hover:text-primary"
        >
          {uni.name}
        </Link>
        <p className="text-xs text-muted flex items-center gap-1 mb-3">
          <MapPin className="w-3 h-3" />
          {uni.city}, {uni.country}
        </p>

        <p className="text-sm text-gray-600 line-clamp-2 mb-4">{uni.description}</p>

        {/* Key stats */}
        <div className="grid grid-cols-3 gap-2 mb-4">
          <div className="text-center bg-bg rounded-lg py-2">
            <p className="text-xs text-muted">Min IELTS</p>
            <p className="font-bold text-sm text-gray-900">{uni.minIELTS}</p>
          </div>
          <div className="text-center bg-bg rounded-lg py-2">
            <p className="text-xs text-muted">Success</p>
            <p className="font-bold text-sm text-primary">{uni.agsSuccessRate}%</p>
          </div>
          <div className="text-center bg-bg rounded-lg py-2">
            <p className="text-xs text-muted">Intakes</p>
            <p className="font-bold text-sm text-gray-900">{uni.intakes.length}/yr</p>
          </div>
        </div>

        {/* Tuition */}
        <div className="flex items-center justify-between pt-3 border-t border-border">
          <div>
            <p className="text-xs text-muted">From</p>
            <p className="font-semibold text-gray-900 text-sm">
              {formatCurrency(uni.tuitionMin, uni.currency)}/yr
            </p>
          </div>
          {showCompare && (
            <button
              onClick={() => onCompareToggle?.(uni.slug)}
              className={cn(
                'text-xs px-3 py-1.5 rounded-lg border font-medium transition-colors',
                isCompared
                  ? 'bg-primary/10 text-primary border-primary/30'
                  : 'border-border text-muted hover:border-primary/30 hover:text-primary'
              )}
            >
              {isCompared ? '✓ Comparing' : '+ Compare'}
            </button>
          )}
          {!showCompare && (
            <Link
              href={`/universities/${uni.slug}`}
              className="text-sm font-semibold text-primary hover:underline"
            >
              View →
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
