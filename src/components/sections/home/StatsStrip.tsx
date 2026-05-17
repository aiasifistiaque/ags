import { STAT_NUMBERS } from '@/lib/constants';

export function StatsStrip() {
  return (
    <section className="bg-white border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-stone-200">
          {STAT_NUMBERS.map((stat, i) => (
            <div key={i} className="py-8 px-6 text-center">
              <p className="font-heading font-bold text-3xl md:text-4xl text-primary mb-1">
                {stat.value}{stat.suffix}
              </p>
              <p className="text-stone-500 text-sm">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
