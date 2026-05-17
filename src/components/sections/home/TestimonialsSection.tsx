import Link from 'next/link';
import { Star, Quote } from 'lucide-react';
import { TESTIMONIALS } from '@/data/testimonials';

export function TestimonialsSection() {
  const featured = TESTIMONIALS.slice(0, 3);

  return (
    <section className="py-12 md:py-16 bg-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-12">
          <div>
            <p className="text-primary font-semibold text-xs uppercase tracking-[0.15em] mb-3">Student Stories</p>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-stone-900 leading-tight">
              Real Students,<br />Real Results
            </h2>
          </div>
          <Link href="/success-stories" className="hidden md:inline-flex text-sm text-primary font-semibold hover:underline">
            All Stories →
          </Link>
        </div>

        <div className="grid md:grid-cols-3 gap-5">
          {featured.map((t, i) => (
            <div key={i} className="bg-white border border-stone-200 rounded-xl p-6 flex flex-col">
              <Quote className="w-5 h-5 text-stone-200 mb-3" />
              <p className="text-stone-700 text-sm leading-relaxed flex-1 mb-5">
                &ldquo;{t.quote}&rdquo;
              </p>

              <div className="flex gap-0.5 mb-4">
                {[...Array(t.rating)].map((_, j) => (
                  <Star key={j} className="w-3.5 h-3.5 fill-accent text-accent" />
                ))}
              </div>

              <div className="border-t border-stone-100 pt-4 flex items-center gap-3">
                <div className="w-9 h-9 bg-primary rounded-full flex items-center justify-center text-white text-sm font-bold flex-shrink-0">
                  {t.name.charAt(0)}
                </div>
                <div className="min-w-0">
                  <p className="font-semibold text-stone-900 text-sm truncate">{t.name}</p>
                  <p className="text-stone-400 text-xs truncate">{t.university} · {t.country}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 md:hidden">
          <Link href="/success-stories" className="text-sm text-primary font-semibold hover:underline">
            Read All Stories →
          </Link>
        </div>
      </div>
    </section>
  );
}
