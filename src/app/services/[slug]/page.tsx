import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { CheckCircle2 } from 'lucide-react';
import { ServiceHero } from '@/components/services/ServiceHero';
import { FeatureList } from '@/components/services/FeatureList';
import { ProcessSteps } from '@/components/services/ProcessStep';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Accordion } from '@/components/ui/Accordion';
import { Button } from '@/components/ui/Button';
import { SERVICES } from '@/data/services';
import { WHATSAPP_URL } from '@/lib/constants';

interface PageProps {
  params: { slug: string };
}

export async function generateStaticParams() {
  return SERVICES.map(s => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const service = SERVICES.find(s => s.slug === params.slug);
  if (!service) return {};
  return {
    title: service.title,
    description: service.description.slice(0, 160),
  };
}

export default function ServicePage({ params }: PageProps) {
  const service = SERVICES.find(s => s.slug === params.slug);
  if (!service) notFound();

  return (
    <main>
      {/* Hero */}
      <ServiceHero service={service} />

      {/* What we provide */}
      <section className="section-padding bg-bg">
        <div className="max-w-7xl mx-auto container-padding">
          <SectionHeader
            eyebrow="What's Included"
            heading="What We Provide"
            subheading="Every service we offer is part of our comprehensive, end-to-end support for Bangladeshi students."
            align="center"
          />
          <div className="mt-10">
            <FeatureList features={service.features} />
          </div>
        </div>
      </section>

      {/* Our process */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto container-padding">
          <SectionHeader
            eyebrow="Step by Step"
            heading="Our Process"
            subheading="Here's exactly what happens from the moment you contact AGS."
            align="center"
          />
          <div className="mt-10">
            <ProcessSteps steps={service.process} />
          </div>
        </div>
      </section>

      {/* Documents required */}
      {service.documents.length > 0 && (
        <section className="section-padding bg-bg">
          <div className="max-w-4xl mx-auto container-padding">
            <SectionHeader
              eyebrow="Be Prepared"
              heading="Documents You'll Need"
              subheading="AGS will guide you through collecting and organising every document. Here's what's typically required."
              align="center"
            />
            <ul className="mt-8 space-y-3">
              {service.documents.map((doc, i) => (
                <li key={i} className="flex items-start gap-3 bg-white rounded-xl p-4 border border-border">
                  <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700 text-sm">{doc}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* FAQ */}
      {service.faqItems.length > 0 && (
        <section className="section-padding bg-white">
          <div className="max-w-3xl mx-auto container-padding">
            <SectionHeader
              eyebrow="Common Questions"
              heading="Frequently Asked Questions"
              align="center"
            />
            <div className="mt-8">
              <Accordion items={service.faqItems} />
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="bg-primary section-padding">
        <div className="max-w-3xl mx-auto container-padding text-center">
          <h2 className="font-heading text-3xl font-bold text-white mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-white/75 mb-8">
            Our {service.shortTitle} service is available to all students — completely free of charge. Contact us today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button href="/apply" variant="accent" size="lg">
              Get Started Free
            </Button>
            <Button
              href={WHATSAPP_URL}
              variant="outline"
              size="lg"
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp Us
            </Button>
          </div>
        </div>
      </section>
    </main>
  );
}
