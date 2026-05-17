import { BadgeCheck, Award, Users, Globe, HeartHandshake, ShieldCheck } from 'lucide-react';

const FEATURES = [
  { icon: BadgeCheck, title: 'Licensed & Certified', desc: 'Officially registered with formal partnership agreements with all 40+ partner universities worldwide.' },
  { icon: Award, title: '92% UK Visa Success', desc: 'Among the highest UK visa success rates in Bangladesh, backed by our specialist team and rigorous preparation.' },
  { icon: Users, title: 'Country-Specific Experts', desc: 'Separate specialist teams per destination — not generalists. Deep knowledge of each country\'s requirements.' },
  { icon: Globe, title: '40+ University Partners', desc: 'Direct partnerships mean better scholarship deals, faster offer letters, and priority intake allocations.' },
  { icon: HeartHandshake, title: 'Post-Arrival Support', desc: 'We stay with you after landing. AGS alumni networks abroad ensure you\'re never alone in a new country.' },
  { icon: ShieldCheck, title: 'Zero Hidden Fees', desc: 'Counselling, SOP writing, and application support are 100% free. Total transparency on every charge.' },
];

export function WhyAGSSection() {
  return (
    <section className="py-12 md:py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-5 gap-16 items-start">
          {/* Left sticky header */}
          <div className="lg:col-span-2">
            <p className="text-primary font-semibold text-xs uppercase tracking-[0.15em] mb-4">Why AGS</p>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-stone-900 leading-tight mb-5">
              Why 500+ Students<br />Chose Us
            </h2>
            <p className="text-stone-500 leading-relaxed text-sm mb-8">
              Choosing the right consultancy changes everything. Here&apos;s what sets AGS apart from every other agency in Bangladesh.
            </p>

            <div className="grid grid-cols-2 gap-px bg-stone-200 rounded-xl overflow-hidden border border-stone-200">
              {[
                { n: '500+', l: 'Students' },
                { n: '92%', l: 'UK Visa Rate' },
                { n: '40+', l: 'Universities' },
                { n: '12', l: 'Countries' },
              ].map(s => (
                <div key={s.l} className="bg-white py-5 px-4 text-center">
                  <p className="font-heading font-bold text-2xl text-primary mb-0.5">{s.n}</p>
                  <p className="text-stone-400 text-xs">{s.l}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right features grid */}
          <div className="lg:col-span-3 grid sm:grid-cols-2 gap-5">
            {FEATURES.map((item, i) => {
              const Icon = item.icon;
              return (
                <div key={i} className="flex items-start gap-3 p-4 rounded-xl border border-stone-100 bg-bg">
                  <div className="w-9 h-9 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Icon className="w-4 h-4 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-stone-900 text-sm mb-1">{item.title}</h4>
                    <p className="text-stone-500 text-xs leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
