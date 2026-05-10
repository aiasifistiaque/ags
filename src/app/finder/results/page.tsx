'use client';

import { useEffect, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { RotateCcw, CheckCircle2, Star, MessageCircle } from 'lucide-react';
import { useFinder } from '@/hooks/useFinder';
import { getRecommendations } from '@/lib/finder-engine';
import { UNIVERSITIES } from '@/data/universities';
import { formatCurrency } from '@/lib/utils';
import { WHATSAPP_URL } from '@/lib/constants';

export default function FinderResultsPage() {
  const { state, dispatch } = useFinder();
  const router = useRouter();

  const hasAnswers = !!state.answers.level && !!state.answers.field;

  useEffect(() => {
    if (!hasAnswers) {
      router.replace('/finder');
    }
  }, [hasAnswers, router]);

  const results = useMemo(
    () => getRecommendations(state.answers, UNIVERSITIES),
    [state.answers],
  );

  if (!hasAnswers) return null;

  return (
    <main className="min-h-screen bg-bg">
      {/* Header */}
      <div className="bg-primary pt-20 pb-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <span className="inline-flex items-center gap-2 bg-white/10 rounded-full px-4 py-1.5 text-sm text-white/90 font-medium mb-4">
            <CheckCircle2 className="w-4 h-4" />
            Quiz Complete
          </span>
          <h1 className="font-heading text-3xl md:text-4xl font-bold text-white mb-3">
            {results.length > 0
              ? `${results.length} Universities Match Your Profile`
              : 'No Exact Matches Found'}
          </h1>
          <p className="text-white/75 text-lg">
            {results.length > 0
              ? 'Based on your study level, field, budget, and qualifications.'
              : 'Your criteria are very specific. A counsellor can help find alternatives.'}
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-12">
        {results.length > 0 ? (
          <div className="space-y-5">
            {results.map(({ university: uni, score, matchReasons }, i) => (
              <div key={uni.slug} className="bg-white rounded-2xl border border-border overflow-hidden hover:border-primary/30 hover:shadow-md transition-all">
                <div className="flex flex-col sm:flex-row">
                  {/* Rank + match score */}
                  <div className="sm:w-24 bg-primary/5 flex sm:flex-col items-center justify-center gap-3 sm:gap-1 p-4 border-b sm:border-b-0 sm:border-r border-border">
                    <span className="font-heading text-3xl font-bold text-primary">#{i + 1}</span>
                    <div className="text-center">
                      <p className="text-xs text-muted">Match</p>
                      <p className="font-bold text-sm text-primary">{Math.round((score / 115) * 100)}%</p>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-1 p-5">
                    <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="font-heading font-bold text-lg text-gray-900">{uni.name}</h3>
                          {uni.isPartner && (
                            <span className="text-xs bg-accent/10 text-accent font-bold px-2 py-0.5 rounded-full">
                              AGS Partner
                            </span>
                          )}
                        </div>
                        <p className="text-sm text-muted">{uni.city}, {uni.country}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-primary">
                          {formatCurrency(uni.tuitionMin, uni.currency)}/yr
                        </p>
                        <p className="text-xs text-muted">IELTS {uni.minIELTS}+</p>
                      </div>
                    </div>

                    {/* Match reasons */}
                    <div className="flex flex-wrap gap-2 mb-4">
                      {matchReasons.map(reason => (
                        <span key={reason} className="flex items-center gap-1 text-xs bg-primary/5 text-primary rounded-full px-2.5 py-1">
                          <CheckCircle2 className="w-3 h-3" />
                          {reason}
                        </span>
                      ))}
                    </div>

                    {/* Testimonial */}
                    {uni.testimonial && (
                      <blockquote className="text-sm text-muted italic mb-4 border-l-2 border-primary/20 pl-3">
                        &ldquo;{uni.testimonial.quote}&rdquo;
                        <footer className="text-xs text-primary font-medium mt-1 not-italic">
                          — {uni.testimonial.studentName}
                        </footer>
                      </blockquote>
                    )}

                    {/* AGS success */}
                    <div className="flex items-center gap-3 text-xs text-muted mb-4">
                      <span className="flex items-center gap-1">
                        <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                        {uni.agsSuccessRate}% AGS success rate
                      </span>
                      <span>{uni.agsSuccessCount}+ students placed</span>
                    </div>

                    <div className="flex gap-3">
                      <a
                        href={`/universities/${uni.slug}`}
                        className="flex-1 text-center py-2.5 bg-primary text-white text-sm font-semibold rounded-xl hover:bg-primary-hover transition-colors"
                      >
                        View University
                      </a>
                      <a
                        href={`/apply?university=${uni.slug}&country=${uni.countrySlug}`}
                        className="flex-1 text-center py-2.5 bg-accent text-white text-sm font-semibold rounded-xl hover:bg-accent/90 transition-colors"
                      >
                        Apply Now
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-2xl border border-border p-10 text-center">
            <p className="text-muted text-lg mb-6">
              No universities perfectly matched your specific criteria. An AGS counsellor can help find alternatives.
            </p>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-white font-semibold rounded-xl hover:bg-primary-hover transition-colors"
            >
              <MessageCircle className="w-5 h-5" />
              Talk to a Counsellor
            </a>
          </div>
        )}

        {/* Actions */}
        <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={() => dispatch({ type: 'RESET' })}
            className="flex items-center justify-center gap-2 px-6 py-3 border-2 border-border text-gray-700 font-semibold rounded-xl hover:border-primary hover:text-primary transition-colors"
          >
            <RotateCcw className="w-4 h-4" />
            Retake Quiz
          </button>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 px-6 py-3 bg-primary text-white font-semibold rounded-xl hover:bg-primary-hover transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            Book Free Consultation
          </a>
        </div>

        {/* Disclaimer */}
        <p className="text-xs text-muted text-center mt-8">
          Results are based on your quiz answers. Actual eligibility depends on detailed assessment by an AGS counsellor.
          <a href="/contact" className="text-primary hover:underline ml-1">Contact us</a> for a personalised evaluation.
        </p>
      </div>
    </main>
  );
}
