import { TrendingUp, Clock, GraduationCap, Briefcase } from 'lucide-react';
import { formatCurrency } from '@/lib/utils';
import type { Country } from '@/types/country';

interface CountryStatsProps {
  country: Country;
}

export function CountryStats({ country }: CountryStatsProps) {
  const avgTuition = Math.round((country.tuitionRangeMin + country.tuitionRangeMax) / 2);

  const stats = [
    {
      icon: TrendingUp,
      label: 'Visa Success Rate',
      value: `${country.visaSuccessRate}%`,
      sub: 'AGS client success rate',
      color: 'text-primary bg-primary/10',
    },
    {
      icon: Clock,
      label: 'Processing Time',
      value: country.processingTime,
      sub: 'Typical visa timeline',
      color: 'text-blue-600 bg-blue-50',
    },
    {
      icon: GraduationCap,
      label: 'Average Tuition',
      value: `${formatCurrency(avgTuition, country.currency)}/yr`,
      sub: `${formatCurrency(country.tuitionRangeMin, country.currency)} – ${formatCurrency(country.tuitionRangeMax, country.currency)}`,
      color: 'text-accent bg-accent/10',
    },
    {
      icon: Briefcase,
      label: 'Work Rights',
      value: country.workRights.split(',')[0].replace(/\s*\(.*?\)/, '').trim(),
      sub: country.workRights.includes(',') ? 'during term time' : '',
      color: 'text-purple-600 bg-purple-50',
    },
  ];

  return (
    <div className="bg-white shadow-sm border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map(stat => {
            const Icon = stat.icon;
            return (
              <div key={stat.label} className="flex items-start gap-3 p-4 rounded-xl bg-bg">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${stat.color}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs text-muted mb-0.5">{stat.label}</p>
                  <p className="font-semibold text-gray-900 text-sm leading-tight">{stat.value}</p>
                  {stat.sub && <p className="text-xs text-muted mt-0.5">{stat.sub}</p>}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
