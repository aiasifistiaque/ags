'use client';

import { CheckCircle2, Award, Users, Globe, ShieldCheck, HeartHandshake, BadgeCheck } from 'lucide-react';
import { SectionHeader } from '@/components/ui/SectionHeader';

const differentiators = [
  { icon: BadgeCheck, title: 'Licensed & Certified', desc: 'Officially registered consultancy with formal partnership agreements with all 40+ universities.' },
  { icon: Award, title: 'Proven 92% UK Visa Rate', desc: 'Our UK visa success rate of 92% is among the highest in Bangladesh — backed by meticulous preparation.' },
  { icon: Users, title: 'Dedicated Visa Team', desc: 'Separate specialist team for each country\'s visa requirements. No generalists — only experts.' },
  { icon: Globe, title: '40+ University Partners', desc: 'Direct partnerships with universities across 12 countries mean better scholarships and faster decisions.' },
  { icon: HeartHandshake, title: 'Post-Arrival Support', desc: 'We don\'t disappear after your visa is approved. AGS alumni networks support you when you land.' },
  { icon: ShieldCheck, title: 'No Hidden Charges', desc: 'Our counselling, application support, and SOP writing are 100% free. Transparent about every cost.' },
];

export function WhyAGSSection() {
  return (
    <section className="section-padding bg-bg">
      <div className="max-w-7xl mx-auto container-padding">
        <div className="grid lg:grid-cols-2 gap-14 items-center">
          {/* Left: Image + stat card */}
          <div className="relative">
            <div className="rounded-3xl overflow-hidden bg-primary/10 aspect-[4/5] flex items-center justify-center">
              <div className="text-center p-12">
                <p className="text-8xl mb-4">🎓</p>
                <p className="font-heading font-bold text-primary text-2xl">500+ Students</p>
                <p className="text-muted">Who trusted AGS</p>
              </div>
            </div>
            {/* Floating stat card */}
            <div className="absolute -bottom-6 -right-6 bg-white rounded-2xl shadow-xl p-5 border border-border">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-accent/15 rounded-xl flex items-center justify-center">
                  <CheckCircle2 className="w-6 h-6 text-accent-dark" />
                </div>
                <div>
                  <p className="font-heading font-bold text-gray-900 text-xl">92%</p>
                  <p className="text-muted text-xs">UK Visa Success Rate</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Content */}
          <div>
            <SectionHeader
              eyebrow="Why Choose AGS"
              heading="Bangladesh's Most Trusted Study Abroad Partner"
              align="left"
              className="mb-8"
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {differentiators.map((item, i) => {
                const Icon = item.icon;
                return (
                  <div
                    key={i}
                    className="flex items-start gap-3"
                  >
                    <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Icon className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 text-sm mb-1">{item.title}</h4>
                      <p className="text-muted text-xs leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
