import { CounterAnimation } from '@/components/ui/CounterAnimation';
import { STAT_NUMBERS } from '@/lib/constants';

export function StatsStrip() {
  return (
    <section className="bg-primary py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {STAT_NUMBERS.map((stat, i) => (
            <div key={i} className="text-center">
              <p className="font-heading font-bold text-4xl md:text-5xl text-white mb-1">
                <CounterAnimation target={stat.value} suffix={stat.suffix} />
              </p>
              <p className="text-white/70 text-sm md:text-base">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
