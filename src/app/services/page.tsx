import Link from 'next/link';
import { ArrowRight, CheckCircle2, MessageCircle, GraduationCap, Stamp, Plane } from 'lucide-react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { SERVICES } from '@/data/services';
import { WHATSAPP_URL } from '@/lib/constants';

export const metadata = {
  title: 'Our Services',
  description: 'AGS provides free counselling, university admissions assistance, visa support, and pre-departure guidance for Bangladeshi students.',
};

const ICON_MAP: Record<string, typeof MessageCircle> = {
  MessageSquare: MessageCircle,
  GraduationCap: GraduationCap,
  Stamp: Stamp,
  Plane: Plane,
};

export default function ServicesPage() {
  return (
    <main>
      {/* Hero */}
      <section className="bg-primary pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-flex items-center gap-2 bg-white/10 rounded-full px-4 py-1.5 text-sm text-white/90 font-medium mb-6">
            End-to-End Support
          </span>
          <h1 className="font-heading text-4xl md:text-5xl font-bold text-white mb-6">
            How AGS Helps You
          </h1>
          <p className="text-white/75 text-lg max-w-2xl mx-auto">
            From your first enquiry to arriving at your university — AGS is with you every step of the way.
            Most of our services are completely free of charge.
          </p>
        </div>
      </section>

      {/* Services grid */}
      <section className="section-padding bg-bg">
        <div className="max-w-7xl mx-auto container-padding">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {SERVICES.map((service, i) => {
              const Icon = ICON_MAP[service.icon] ?? MessageCircle;
              return (
                <div key={service.slug} className="bg-white rounded-2xl border border-border overflow-hidden hover:shadow-md transition-all group">
                  {/* Color bar */}
                  <div className="h-2 bg-primary" />
                  <div className="p-8">
                    <div className="flex items-start gap-4 mb-6">
                      <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center flex-shrink-0">
                        <Icon className="w-7 h-7 text-primary" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-xs font-bold text-muted uppercase tracking-wider">Step {i + 1}</span>
                        </div>
                        <h2 className="font-heading font-bold text-xl text-gray-900">{service.title}</h2>
                        <p className="text-accent text-sm font-medium">{service.tagline}</p>
                      </div>
                    </div>

                    <p className="text-muted text-sm leading-relaxed mb-6">{service.description}</p>

                    {/* Features list */}
                    <ul className="space-y-2 mb-8">
                      {service.features.slice(0, 3).map(f => (
                        <li key={f.title} className="flex items-start gap-2 text-sm text-gray-700">
                          <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                          <span><strong>{f.title}</strong> — {f.description}</span>
                        </li>
                      ))}
                    </ul>

                    <Link
                      href={`/services/${service.slug}`}
                      className="inline-flex items-center gap-2 text-primary font-semibold text-sm group-hover:gap-3 transition-all"
                    >
                      Learn More <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Process overview */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto container-padding">
          <SectionHeader
            eyebrow="The AGS Journey"
            heading="From Dream to Reality in 4 Stages"
            subheading="Our structured process ensures nothing falls through the cracks — from your first session to landing at your university."
            align="center"
          />
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { n: 1, title: 'Counselling', desc: 'Free session to assess your profile and shortlist universities.' },
              { n: 2, title: 'Application', desc: 'We submit your applications and track offers.' },
              { n: 3, title: 'Visa', desc: 'Expert visa preparation with 90%+ success rates.' },
              { n: 4, title: 'Pre-Departure', desc: 'Orientation, packing list, accommodation, and support on arrival day.' },
            ].map(step => (
              <div key={step.n} className="bg-bg rounded-2xl p-6 text-center border border-border">
                <div className="w-14 h-14 bg-primary rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <span className="font-heading font-bold text-2xl text-white">{step.n}</span>
                </div>
                <h3 className="font-heading font-bold text-gray-900 mb-2">{step.title}</h3>
                <p className="text-sm text-muted">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-primary section-padding">
        <div className="max-w-3xl mx-auto container-padding text-center">
          <h2 className="font-heading text-3xl font-bold text-white mb-4">
            Ready to Start Your Journey?
          </h2>
          <p className="text-white/75 mb-8">
            Book a free counselling session with AGS today. No fees, no commitments.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/apply"
              className="px-8 py-3.5 bg-accent text-white font-semibold rounded-xl hover:bg-accent/90 transition-colors"
            >
              Book Free Consultation
            </Link>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-3.5 border-2 border-white text-white font-semibold rounded-xl hover:bg-white hover:text-primary transition-colors"
            >
              WhatsApp Us
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
