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
        'bg-white rounded-lg border border-gray-200 hover:border-primary/40',
        'flex flex-col sm:flex-row gap-4 p-4'
      )}>
        <div className="w-full sm:w-16 h-16 bg-gray-50 rounded-lg flex items-center justify-center flex-shrink-0 border border-gray-100">
          <BookOpen className="w-6 h-6 text-gray-300" />
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2 mb-1">
            <Link
              href={`/universities/${uni.slug}`}
              className="font-heading font-bold text-gray-900 hover:text-primary text-sm leading-tight"
            >
              {uni.name}
            </Link>
            <div className="flex items-center gap-1.5 flex-shrink-0">
              {uni.isPartner && (
                <span className="text-xs bg-primary/10 text-primary rounded px-2 py-0.5 font-medium">
                  Partner
                </span>
              )}
              {uni.qsRanking && (
                <span className="text-xs bg-gray-100 text-gray-600 rounded px-2 py-0.5 font-medium">
                  QS #{uni.qsRanking}
                </span>
              )}
            </div>
          </div>

          <div className="flex items-center gap-3 text-xs text-gray-400 mb-2">
            <span className="flex items-center gap-1">
              <MapPin className="w-3 h-3" />
              {uni.city}, {uni.country}
            </span>
            <span className="capitalize">{uni.type}</span>
            <span>Est. {uni.founded}</span>
          </div>

          <p className="text-xs text-gray-500 line-clamp-1 mb-3">{uni.description}</p>

          <div className="flex items-center gap-4 text-xs">
            <span className="flex items-center gap-1 text-gray-700">
              <DollarSign className="w-3 h-3 text-primary" />
              {formatCurrency(uni.tuitionMin, uni.currency)} – {formatCurrency(uni.tuitionMax, uni.currency)}/yr
            </span>
            <span className="flex items-center gap-1 text-gray-700">
              <Star className="w-3 h-3 text-accent fill-accent" />
              {uni.agsSuccessRate}% success
            </span>
            <span className="text-gray-500">IELTS {uni.minIELTS}+</span>
          </div>
        </div>

        <div className="flex sm:flex-col items-center gap-2 sm:justify-center flex-shrink-0">
          <Link
            href={`/universities/${uni.slug}`}
            className="px-4 py-2 bg-primary text-white text-sm font-semibold rounded-lg hover:bg-primary-hover whitespace-nowrap"
          >
            View Details
          </Link>
          {showCompare && (
            <button
              onClick={() => onCompareToggle?.(uni.slug)}
              className={cn(
                'px-4 py-2 text-sm font-medium rounded-lg border whitespace-nowrap',
                isCompared
                  ? 'bg-primary/10 text-primary border-primary/30'
                  : 'bg-white text-gray-600 border-gray-200 hover:border-primary/30'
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
    <div className="bg-white rounded-lg border border-gray-200 hover:border-primary/40 overflow-hidden">
      <div className="p-5">
        <div className="flex items-start justify-between gap-2 mb-3">
          <div className="w-10 h-10 bg-gray-50 rounded-lg border border-gray-100 flex items-center justify-center flex-shrink-0">
            <BookOpen className="w-5 h-5 text-gray-300" />
          </div>
          <div className="flex gap-1.5">
            {uni.isPartner && (
              <span className="text-xs bg-primary/10 text-primary rounded px-2 py-0.5 font-medium">
                Partner
              </span>
            )}
            {uni.qsRanking && (
              <span className="text-xs bg-gray-100 text-gray-500 rounded px-2 py-0.5 font-medium">
                QS #{uni.qsRanking}
              </span>
            )}
          </div>
        </div>

        <Link
          href={`/universities/${uni.slug}`}
          className="font-heading font-bold text-gray-900 hover:text-primary text-sm leading-tight block mb-1"
        >
          {uni.name}
        </Link>
        <p className="text-xs text-gray-400 flex items-center gap-1 mb-3">
          <MapPin className="w-3 h-3" />
          {uni.city}, {uni.country}
        </p>

        <p className="text-xs text-gray-500 line-clamp-2 mb-4">{uni.description}</p>

        <div className="grid grid-cols-3 gap-2 mb-4">
          <div className="text-center bg-gray-50 rounded-md py-2">
            <p className="text-xs text-gray-400">IELTS</p>
            <p className="font-bold text-sm text-gray-900">{uni.minIELTS}</p>
          </div>
          <div className="text-center bg-gray-50 rounded-md py-2">
            <p className="text-xs text-gray-400">Success</p>
            <p className="font-bold text-sm text-primary">{uni.agsSuccessRate}%</p>
          </div>
          <div className="text-center bg-gray-50 rounded-md py-2">
            <p className="text-xs text-gray-400">Intakes</p>
            <p className="font-bold text-sm text-gray-900">{uni.intakes.length}/yr</p>
          </div>
        </div>

        <div className="flex items-center justify-between pt-3 border-t border-gray-100">
          <div>
            <p className="text-xs text-gray-400">From</p>
            <p className="font-semibold text-gray-900 text-sm">
              {formatCurrency(uni.tuitionMin, uni.currency)}/yr
            </p>
          </div>
          {showCompare ? (
            <button
              onClick={() => onCompareToggle?.(uni.slug)}
              className={cn(
                'text-xs px-3 py-1.5 rounded-md border font-medium',
                isCompared
                  ? 'bg-primary/10 text-primary border-primary/30'
                  : 'border-gray-200 text-gray-500 hover:border-primary/30'
              )}
            >
              {isCompared ? '✓ Comparing' : '+ Compare'}
            </button>
          ) : (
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
