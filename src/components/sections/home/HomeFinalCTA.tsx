'use client';

import { Phone, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { WHATSAPP_URL, PHONE_NUMBER } from '@/lib/constants';

export function HomeFinalCTA() {
  return (
    <section className="py-20 bg-bg">
      <div className="max-w-7xl mx-auto container-padding">
        <div className="relative rounded-4xl overflow-hidden bg-primary px-8 py-14 md:py-20 text-center">
          {/* Background decoration */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className="absolute -top-20 -right-20 w-80 h-80 bg-white/5 rounded-full" />
            <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-white/5 rounded-full" />
          </div>

          <div className="relative z-10">
            <p className="text-accent font-semibold text-sm uppercase tracking-widest mb-4">
              Ready to Begin?
            </p>
            <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4 leading-tight">
              Your Study Abroad Journey
              <br />Starts With One Call
            </h2>
            <p className="text-white/70 text-lg mb-10 max-w-xl mx-auto">
              Book a free 30-minute consultation with our experts. No commitment, no pressure — just honest advice tailored to your goals.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button
                href={`tel:${PHONE_NUMBER.replace(/\s/g, '')}`}
                variant="accent"
                size="lg"
                leftIcon={<Phone className="w-5 h-5" />}
              >
                Call Now
              </Button>
              <Button
                href={WHATSAPP_URL}
                variant="outline"
                size="lg"
                target="_blank"
                rel="noopener noreferrer"
                leftIcon={<MessageCircle className="w-5 h-5" />}
              >
                WhatsApp Us
              </Button>
              <Button href="/apply" variant="ghost" size="lg" className="text-white border-white/30 hover:bg-white/10">
                Book Online →
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
