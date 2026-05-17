import Link from 'next/link';
import { MessageCircle, ArrowRight } from 'lucide-react';
import { WHATSAPP_URL } from '@/lib/constants';

export function HomeFinalCTA() {
  return (
    <section className="py-12 md:py-16 bg-primary">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <span className="inline-block text-white/50 text-xs font-semibold uppercase tracking-[0.2em] mb-5">
          Ready to Begin?
        </span>
        <h2 className="font-heading text-4xl md:text-5xl font-bold text-white mb-5 leading-tight">
          Your Study Abroad<br />Journey Starts Here.
        </h2>
        <p className="text-white/60 text-base mb-10 max-w-md mx-auto leading-relaxed">
          Book a free 30-minute consultation. No commitment, no fees — just expert advice tailored to your profile.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            href="/apply"
            className="inline-flex items-center gap-2 bg-accent text-white font-semibold text-sm px-8 py-3.5 rounded-lg hover:bg-accent-dark w-full sm:w-auto justify-center"
          >
            Book Free Consultation <ArrowRight className="w-4 h-4" />
          </Link>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-white/10 text-white font-semibold text-sm px-8 py-3.5 rounded-lg hover:bg-white/20 border border-white/15 w-full sm:w-auto justify-center"
          >
            <MessageCircle className="w-4 h-4" /> WhatsApp Us
          </a>
        </div>

        {/* Trust signals */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-6 text-white/40 text-xs">
          <span>✓ 100% Free Counselling</span>
          <span>✓ No Hidden Fees</span>
          <span>✓ 500+ Success Stories</span>
          <span>✓ 92% UK Visa Success</span>
        </div>
      </div>
    </section>
  );
}
