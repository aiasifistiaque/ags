import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { CheckCircle2, Calendar, BookOpen, DollarSign, Users } from 'lucide-react';
import { CountryHero } from '@/components/country/CountryHero';
import { CountryStats } from '@/components/country/CountryStats';
import { Accordion } from '@/components/ui/Accordion';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Button } from '@/components/ui/Button';
import { COUNTRIES } from '@/data/countries';
import { UNIVERSITIES } from '@/data/universities';
import { formatCurrency } from '@/lib/utils';
import { WHATSAPP_URL } from '@/lib/constants';

interface PageProps {
  params: { slug: string };
}

export async function generateStaticParams() {
  return COUNTRIES.map(c => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const country = COUNTRIES.find(c => c.slug === params.slug);
  if (!country) return {};
  return {
    title: `Study in ${country.name}`,
    description: `${country.tagline}. ${country.visaSuccessRate}% visa success rate. Expert guidance from AGS Bangladesh.`,
    openGraph: {
      images: [{ url: country.heroImage, width: 1600, height: 900 }],
    },
  };
}

export default function CountryPage({ params }: PageProps) {
  const country = COUNTRIES.find(c => c.slug === params.slug);
  if (!country) notFound();

  const countryUniversities = UNIVERSITIES.filter(u => country.universities.includes(u.slug));

  return (
    <main>
      {/* Hero */}
      <CountryHero country={country} />

      {/* Stats strip */}
      <CountryStats country={country} />

      {/* Description + Highlights */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto container-padding">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div>
              <SectionHeader
                eyebrow="Why Study Here"
                heading={`Why Study in ${country.name}?`}
                subheading={country.description}
                align="left"
              />
              <ul className="mt-6 space-y-3">
                {country.highlights.map(h => (
                  <li key={h} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">{h}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Popular courses + Intakes */}
            <div className="bg-bg rounded-2xl p-8">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-9 h-9 bg-primary/10 rounded-lg flex items-center justify-center">
                  <BookOpen className="w-5 h-5 text-primary" />
                </div>
                <h3 className="font-heading font-bold text-lg">Popular Courses</h3>
              </div>
              <div className="flex flex-wrap gap-2 mb-8">
                {country.popularCourses.map(course => (
                  <span key={course} className="px-3 py-1.5 bg-white border border-border rounded-full text-sm text-gray-700">
                    {course}
                  </span>
                ))}
              </div>

              <div className="flex items-center gap-2 mb-4">
                <div className="w-9 h-9 bg-accent/10 rounded-lg flex items-center justify-center">
                  <Calendar className="w-5 h-5 text-accent" />
                </div>
                <h3 className="font-heading font-bold text-lg">Intake Dates</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {country.intakes.map(intake => (
                  <span key={intake} className="px-3 py-1.5 bg-accent/10 border border-accent/30 rounded-full text-sm text-accent font-medium">
                    {intake}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Requirements */}
      <section className="section-padding bg-bg">
        <div className="max-w-7xl mx-auto container-padding">
          <SectionHeader
            eyebrow="What You Need"
            heading="Admission Requirements"
            subheading={`Key documents and qualifications needed to study in ${country.name}.`}
            align="center"
          />
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-5xl mx-auto">
            {country.requirements.map((req, i) => (
              <div key={i} className="bg-white rounded-xl p-5 border border-border">
                <p className="text-xs text-muted uppercase tracking-wider font-semibold mb-2">{req.label}</p>
                <p className="text-sm text-gray-800 leading-relaxed">{req.value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Top Universities */}
      {countryUniversities.length > 0 && (
        <section className="section-padding bg-white">
          <div className="max-w-7xl mx-auto container-padding">
            <SectionHeader
              eyebrow="AGS Partner Universities"
              heading={`Top Universities in ${country.name}`}
              subheading="Universities where AGS has successfully placed Bangladeshi students."
              align="center"
            />
            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {countryUniversities.map(uni => (
                <a
                  key={uni.slug}
                  href={`/universities/${uni.slug}`}
                  className="block bg-bg rounded-xl p-5 border border-border hover:border-primary/30 hover:shadow-md transition-all group"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <p className="font-semibold text-gray-900 group-hover:text-primary transition-colors">
                        {uni.name}
                      </p>
                      <p className="text-sm text-muted">{uni.city}</p>
                    </div>
                    {uni.isPartner && (
                      <span className="text-xs bg-primary/10 text-primary rounded-full px-2 py-0.5 font-medium flex-shrink-0">
                        Partner
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-4 text-xs text-muted">
                    <span className="flex items-center gap-1">
                      <Users className="w-3 h-3" />
                      {uni.agsSuccessCount} AGS placements
                    </span>
                    <span className="flex items-center gap-1">
                      <DollarSign className="w-3 h-3" />
                      From {formatCurrency(uni.tuitionMin, uni.currency)}/yr
                    </span>
                  </div>
                  {uni.testimonial && (
                    <blockquote className="mt-3 pt-3 border-t border-border">
                      <p className="text-xs text-muted italic line-clamp-2">
                        &ldquo;{uni.testimonial.quote}&rdquo;
                      </p>
                      <footer className="text-xs text-primary font-medium mt-1">
                        — {uni.testimonial.studentName}
                      </footer>
                    </blockquote>
                  )}
                </a>
              ))}
            </div>
            <div className="text-center mt-8">
              <Button href="/universities" variant="secondary">
                View All Universities
              </Button>
            </div>
          </div>
        </section>
      )}

      {/* Cost breakdown */}
      <section className="section-padding bg-bg">
        <div className="max-w-7xl mx-auto container-padding">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <SectionHeader
                eyebrow="Cost Planning"
                heading={`Cost of Studying in ${country.name}`}
                subheading="All figures are approximate and vary by university and city. AGS provides free personalised cost planning."
                align="left"
              />
            </div>
            <div className="bg-white rounded-2xl p-6 border border-border">
              <div className="space-y-4">
                <div className="flex items-center justify-between py-3 border-b border-border">
                  <div>
                    <p className="font-medium text-gray-900">Tuition Fees</p>
                    <p className="text-sm text-muted">Per academic year</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-gray-500">{formatCurrency(country.tuitionRangeMin, country.currency)} –</p>
                    <p className="font-bold text-primary">{formatCurrency(country.tuitionRangeMax, country.currency)}</p>
                  </div>
                </div>
                <div className="flex items-center justify-between py-3 border-b border-border">
                  <div>
                    <p className="font-medium text-gray-900">Living Costs</p>
                    <p className="text-sm text-muted">Per month (avg)</p>
                  </div>
                  <p className="font-bold text-gray-900">
                    {formatCurrency(country.livingCostMonthly, country.currency)}
                  </p>
                </div>
                <div className="flex items-center justify-between py-3 border-b border-border">
                  <div>
                    <p className="font-medium text-gray-900">Visa Application</p>
                    <p className="text-sm text-muted">One-time fee</p>
                  </div>
                  <p className="font-bold text-gray-900">Varies</p>
                </div>
                <div className="flex items-center justify-between py-3 bg-primary/5 rounded-lg px-3">
                  <div>
                    <p className="font-bold text-gray-900">Estimated Annual Total</p>
                    <p className="text-sm text-muted">Tuition + living (10 months)</p>
                  </div>
                  <p className="font-bold text-primary text-lg">
                    {formatCurrency(
                      Math.round((country.tuitionRangeMin + country.tuitionRangeMax) / 2) + country.livingCostMonthly * 10,
                      country.currency,
                    )}
                  </p>
                </div>
              </div>
              <p className="text-xs text-muted mt-4">
                * AGS provides free cost planning as part of our counselling service.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Visa timeline */}
      {country.visaTimeline.length > 0 && (
        <section className="section-padding bg-white">
          <div className="max-w-4xl mx-auto container-padding">
            <SectionHeader
              eyebrow="Visa Process"
              heading={`${country.name} Visa Timeline`}
              subheading="A step-by-step guide to the visa application process with AGS support."
              align="center"
            />
            <ol className="mt-10 relative border-l-2 border-primary/20 ml-4 space-y-8">
              {country.visaTimeline.map((item, i) => (
                <li key={i} className="pl-8 relative">
                  <div className="absolute -left-[21px] top-0 w-10 h-10 bg-primary rounded-full flex items-center justify-center text-white text-sm font-bold shadow-sm">
                    {i + 1}
                  </div>
                  <h4 className="font-heading font-bold text-gray-900 mb-1">{item.step}</h4>
                  <p className="text-gray-600 text-sm">{item.description}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}

      {/* FAQ */}
      {country.faq.length > 0 && (
        <section className="section-padding bg-bg">
          <div className="max-w-3xl mx-auto container-padding">
            <SectionHeader
              eyebrow="Common Questions"
              heading={`${country.name} FAQ`}
              align="center"
            />
            <div className="mt-8">
              <Accordion items={country.faq} />
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="bg-primary section-padding">
        <div className="max-w-3xl mx-auto container-padding text-center">
          <h2 className="font-heading text-3xl font-bold text-white mb-4">
            Ready to Study in {country.name}?
          </h2>
          <p className="text-white/75 mb-8">
            AGS has helped 500+ students achieve their study abroad dreams. Get a free consultation and personalised study plan today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button href="/apply" variant="accent" size="lg">
              Start Your Application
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
