import Link from 'next/link';
import Image from 'next/image';
import { CheckCircle2, ArrowRight } from 'lucide-react';

const HIGHLIGHTS = [
  'Licensed & officially registered study-abroad consultancy',
  'Direct partnerships with 40+ universities across 12 countries',
  '500+ Bangladeshi students successfully placed since 2022',
  '4 offices across Dhaka and Sylhet for easy access',
  'Free counselling, SOP writing, and application support',
];

export function AboutSection() {
  return (
    <section className="py-12 md:py-16 bg-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: content */}
          <div>
            <p className="text-primary font-semibold text-xs uppercase tracking-[0.15em] mb-4">About AGS</p>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-stone-900 mb-5 leading-tight">
              Bangladesh&apos;s Most Trusted<br />Study Abroad Partner
            </h2>
            <p className="text-stone-600 leading-relaxed mb-5">
              Akashbari Global Services was founded in 2022 with a singular mission — to make quality international education accessible to every ambitious Bangladeshi student. We combine deep university relationships with country-specific visa expertise to deliver results that speak for themselves.
            </p>
            <p className="text-stone-600 leading-relaxed mb-8">
              From Banani to Sylhet, our counsellors have helped students gain admission to universities across the UK, Europe, North America, and Asia — with a 92% UK visa success rate that stands as one of the highest in Bangladesh.
            </p>

            <ul className="space-y-3 mb-8">
              {HIGHLIGHTS.map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-stone-700 text-sm">{item}</span>
                </li>
              ))}
            </ul>

            <Link
              href="/about"
              className="inline-flex items-center gap-2 text-primary font-semibold text-sm hover:underline"
            >
              Learn More About Us <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Right: image + floating card */}
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden aspect-[4/5]">
              <Image
                src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800&q=85"
                alt="AGS counselling session"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
                unoptimized
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/40 to-transparent" />
            </div>

            {/* Floating stat card */}
            <div className="absolute -bottom-6 -left-6 bg-white rounded-xl p-5 shadow-lg border border-stone-200">
              <div className="flex items-center gap-4">
                <div>
                  <p className="font-heading font-bold text-3xl text-primary">92%</p>
                  <p className="text-stone-500 text-xs mt-0.5">UK Visa Success</p>
                </div>
                <div className="w-px h-10 bg-stone-200" />
                <div>
                  <p className="font-heading font-bold text-3xl text-primary">500+</p>
                  <p className="text-stone-500 text-xs mt-0.5">Students Placed</p>
                </div>
              </div>
            </div>

            {/* Established badge */}
            <div className="absolute -top-4 -right-4 bg-primary text-white text-xs font-bold px-4 py-2 rounded-full">
              Est. 2022
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
