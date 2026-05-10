'use client';

import { MessageSquare, ClipboardList, FileCheck, GraduationCap, Plane } from 'lucide-react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Button } from '@/components/ui/Button';

const STEPS = [
  {
    number: '01',
    icon: MessageSquare,
    title: 'Free Counselling',
    description: 'Meet our expert counsellors to assess your profile, discuss goals, and explore the best destinations for you.',
    color: 'bg-blue-50 text-blue-600',
  },
  {
    number: '02',
    icon: ClipboardList,
    title: 'Profile Assessment',
    description: 'We evaluate your academic results, IELTS score, budget, and career goals to shortlist the perfect universities.',
    color: 'bg-green-50 text-green-600',
  },
  {
    number: '03',
    icon: FileCheck,
    title: 'Application & Visa',
    description: 'We handle your university application and prepare a bullet-proof visa application with all required documents.',
    color: 'bg-accent/10 text-accent',
  },
  {
    number: '04',
    icon: GraduationCap,
    title: 'Offer & Scholarship',
    description: 'Receive your offer letter and maximum available scholarship with our expert negotiation on your behalf.',
    color: 'bg-purple-50 text-purple-600',
  },
  {
    number: '05',
    icon: Plane,
    title: 'Departure Support',
    description: 'Pre-departure orientation, accommodation setup, airport guidance, and connections to alumni communities abroad.',
    color: 'bg-primary/10 text-primary',
  },
];

export function HowItWorksSection() {
  return (
    <section className="section-padding bg-bg">
      <div className="max-w-7xl mx-auto container-padding">
        <SectionHeader
          eyebrow="The AGS Process"
          heading="Your Path to Studying Abroad"
          subheading="From your first conversation with us to landing at your university — we guide you every step of the way."
          className="mb-14"
        />

        <div className="relative">
          {/* Connector line (desktop) */}
          <div className="hidden lg:block absolute top-12 left-[10%] right-[10%] h-0.5 bg-gradient-to-r from-blue-200 via-primary/30 to-primary/50" />

          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-8 relative z-10">
            {STEPS.map((step, i) => {
              const Icon = step.icon;
              return (
                <div
                  key={i}
                  className="flex flex-col items-center text-center"
                >
                  {/* Icon circle */}
                  <div className={`w-20 h-20 rounded-2xl ${step.color} flex items-center justify-center mb-4 shadow-sm relative`}>
                    <Icon className="w-9 h-9" />
                    <span className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-primary text-white text-xs font-bold flex items-center justify-center">
                      {i + 1}
                    </span>
                  </div>
                  <h3 className="font-heading font-bold text-gray-900 mb-2">{step.title}</h3>
                  <p className="text-muted text-sm leading-relaxed">{step.description}</p>
                </div>
              );
            })}
          </div>
        </div>

        <div className="text-center mt-12">
          <Button href="/apply" variant="primary" size="lg">
            Book Free Consultation
          </Button>
        </div>
      </div>
    </section>
  );
}
