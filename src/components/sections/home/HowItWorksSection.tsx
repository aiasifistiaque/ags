import Link from 'next/link';
import { MessageSquare, ClipboardList, FileCheck, GraduationCap, Plane } from 'lucide-react';

const STEPS = [
  {
    icon: MessageSquare,
    title: 'Free Counselling',
    description: 'Meet our expert counsellors who assess your profile, discuss your goals, and map out the best study destinations.',
  },
  {
    icon: ClipboardList,
    title: 'Profile Assessment',
    description: 'We evaluate your academics, IELTS score, budget, and career goals to shortlist the perfect universities for you.',
  },
  {
    icon: FileCheck,
    title: 'Application & Docs',
    description: 'We handle your university application, SOP writing, and document preparation — end to end, at no cost.',
  },
  {
    icon: GraduationCap,
    title: 'Offer & Scholarship',
    description: 'Secure your offer letter and maximum scholarship through our direct university partnerships.',
  },
  {
    icon: Plane,
    title: 'Visa & Departure',
    description: 'Expert visa preparation, pre-departure orientation, and alumni community connections when you land.',
  },
];

export function HowItWorksSection() {
  return (
    <section className="py-12 md:py-16 bg-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <p className="text-primary font-semibold text-xs uppercase tracking-[0.15em] mb-3">The AGS Process</p>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-stone-900 leading-tight">
            Your Path to Studying Abroad
          </h2>
          <p className="mt-3 text-stone-500 max-w-lg mx-auto text-sm">
            From your first consultation to landing at your dream university — we guide every step.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {STEPS.map((step, i) => {
            const Icon = step.icon;
            return (
              <div key={i} className="relative">
                {/* Connector line for desktop */}
                {i < STEPS.length - 1 && (
                  <div className="hidden lg:block absolute top-5 left-[calc(50%+22px)] right-[-50%] h-px bg-stone-200 z-0" />
                )}
                <div className="relative z-10 flex flex-col items-center text-center sm:items-start sm:text-left lg:items-center lg:text-center">
                  <div className="w-10 h-10 bg-white border border-stone-200 rounded-xl flex items-center justify-center mb-3 shadow-sm flex-shrink-0">
                    <Icon className="w-4.5 h-4.5 text-primary" />
                  </div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-xs font-bold text-stone-300 font-heading">0{i + 1}</span>
                    <h3 className="font-heading font-bold text-stone-900 text-sm">{step.title}</h3>
                  </div>
                  <p className="text-stone-500 text-xs leading-relaxed">{step.description}</p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/apply"
            className="inline-flex items-center gap-2 bg-primary text-white font-semibold text-sm px-7 py-3 rounded-lg hover:bg-primary-hover"
          >
            Start with a Free Consultation
          </Link>
        </div>
      </div>
    </section>
  );
}
