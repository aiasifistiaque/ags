import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { CheckCircle2, Star, Calendar, Award } from 'lucide-react';
import { UniversityHero } from '@/components/university/UniversityHero';
import { ProgramsTable } from '@/components/university/ProgramsTable';
import { UniversityCard } from '@/components/university/UniversityCard';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Button } from '@/components/ui/Button';
import { UNIVERSITIES } from '@/data/universities';
import { formatCurrency } from '@/lib/utils';
import { WHATSAPP_URL } from '@/lib/constants';

interface PageProps {
  params: { slug: string };
}

export async function generateStaticParams() {
  return UNIVERSITIES.map(u => ({ slug: u.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const uni = UNIVERSITIES.find(u => u.slug === params.slug);
  if (!uni) return {};
  return {
    title: `${uni.name} | Study in ${uni.country}`,
    description: `${uni.description.slice(0, 150)}. Apply through AGS with ${uni.agsSuccessRate}% visa success rate.`,
    openGraph: {
      images: [{ url: uni.heroImage, width: 1200, height: 630 }],
    },
  };
}

export default function UniversityPage({ params }: PageProps) {
  const uni = UNIVERSITIES.find(u => u.slug === params.slug);
  if (!uni) notFound();

  const relatedUniversities = UNIVERSITIES
    .filter(u => u.countrySlug === uni.countrySlug && u.slug !== uni.slug)
    .slice(0, 3);

  return (
    <main>
      {/* Hero */}
      <UniversityHero university={uni} />

      {/* About */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto container-padding">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Main content */}
            <div className="lg:col-span-2">
              <SectionHeader
                eyebrow="About the University"
                heading={uni.name}
                subheading={uni.description}
                align="left"
              />

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mt-6">
                {uni.tags.map(tag => (
                  <span key={tag} className="px-3 py-1 bg-bg border border-border rounded-full text-sm text-gray-700">
                    {tag}
                  </span>
                ))}
              </div>

              {/* Testimonial */}
              {uni.testimonial && (
                <blockquote className="mt-8 bg-primary/5 border-l-4 border-primary rounded-r-xl p-6">
                  <p className="text-gray-700 italic mb-3 leading-relaxed">&ldquo;{uni.testimonial.quote}&rdquo;</p>
                  <footer className="flex items-center gap-2">
                    <div className="flex">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                      ))}
                    </div>
                    <span className="text-sm font-semibold text-gray-900">{uni.testimonial.studentName}</span>
                  </footer>
                </blockquote>
              )}
            </div>

            {/* Sticky sidebar */}
            <div>
              <div className="bg-bg rounded-2xl p-6 border border-border sticky top-24">
                <h3 className="font-heading font-bold text-lg mb-5">Apply Now</h3>

                <div className="space-y-3 mb-6">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted">Tuition (per year)</span>
                    <span className="font-semibold">{formatCurrency(uni.tuitionMin, uni.currency)} – {formatCurrency(uni.tuitionMax, uni.currency)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted">Min. IELTS</span>
                    <span className="font-semibold">{uni.minIELTS}+</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted">AGS Success Rate</span>
                    <span className="font-semibold text-primary">{uni.agsSuccessRate}%</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted">Next Intake</span>
                    <span className="font-semibold">{uni.intakes[0]}</span>
                  </div>
                </div>

                <div className="space-y-3">
                  <Button
                    href={`/apply?university=${uni.slug}&country=${uni.countrySlug}`}
                    variant="accent"
                    className="w-full"
                  >
                    Apply Through AGS
                  </Button>
                  <Button
                    href={WHATSAPP_URL}
                    variant="secondary"
                    className="w-full"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    WhatsApp Enquiry
                  </Button>
                </div>

                <p className="text-xs text-muted mt-4 text-center">
                  Free counselling &bull; No hidden fees &bull; Expert guidance
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Programs */}
      <section className="section-padding bg-bg">
        <div className="max-w-7xl mx-auto container-padding">
          <SectionHeader
            eyebrow="Available Programs"
            heading="Programs & Courses"
            subheading={`${uni.programs.length} programs available. Filter by study level below.`}
            align="left"
          />
          <div className="mt-8">
            <ProgramsTable programs={uni.programs} currency={uni.currency} />
          </div>
        </div>
      </section>

      {/* Admission Requirements */}
      <section className="section-padding bg-white">
        <div className="max-w-4xl mx-auto container-padding">
          <SectionHeader
            eyebrow="Getting In"
            heading="Admission Requirements"
            subheading="The following documents are typically required for admission. AGS assists with all documentation."
            align="center"
          />
          <ul className="mt-8 space-y-3">
            {uni.admissionRequirements.map((req, i) => (
              <li key={i} className="flex items-start gap-3 bg-bg rounded-xl p-4">
                <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                <span className="text-gray-700">{req}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Scholarships */}
      {uni.scholarships.length > 0 && (
        <section className="section-padding bg-bg">
          <div className="max-w-4xl mx-auto container-padding">
            <SectionHeader
              eyebrow="Financial Aid"
              heading="Scholarships & Funding"
              align="center"
            />
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {uni.scholarships.map((s, i) => (
                <div key={i} className="bg-white rounded-xl p-5 border border-border">
                  <div className="flex items-start gap-3 mb-3">
                    <div className="w-9 h-9 bg-amber-50 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Award className="w-5 h-5 text-amber-600" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">{s.name}</h4>
                      <p className="text-accent font-bold text-sm">{s.value}</p>
                    </div>
                  </div>
                  <p className="text-sm text-muted">{s.eligibility}</p>
                  {s.deadline && (
                    <p className="text-xs text-muted mt-2 flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      Deadline: {s.deadline}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Intake calendar */}
      <section className="section-padding bg-white">
        <div className="max-w-4xl mx-auto container-padding text-center">
          <SectionHeader
            eyebrow="When to Apply"
            heading="Intake Calendar"
            subheading={`${uni.name} accepts students in the following intakes.`}
            align="center"
          />
          <div className="mt-8 flex flex-wrap gap-4 justify-center">
            {uni.intakes.map(intake => (
              <div key={intake} className="bg-bg border border-border rounded-xl px-8 py-5">
                <Calendar className="w-6 h-6 text-primary mx-auto mb-2" />
                <p className="font-heading font-bold text-gray-900">{intake}</p>
                <p className="text-xs text-muted">Intake period</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Related universities */}
      {relatedUniversities.length > 0 && (
        <section className="section-padding bg-bg">
          <div className="max-w-7xl mx-auto container-padding">
            <SectionHeader
              eyebrow={`Also in ${uni.country}`}
              heading={`More Universities in ${uni.country}`}
              align="center"
            />
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedUniversities.map(u => (
                <UniversityCard key={u.slug} university={u} view="grid" />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="bg-primary section-padding">
        <div className="max-w-3xl mx-auto container-padding text-center">
          <h2 className="font-heading text-3xl font-bold text-white mb-4">
            Ready to Apply to {uni.name}?
          </h2>
          <p className="text-white/75 mb-8">
            AGS has a {uni.agsSuccessRate}% success rate for {uni.country} applications. Let us guide you through the process — for free.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button href={`/apply?university=${uni.slug}`} variant="accent" size="lg">
              Start Application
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
