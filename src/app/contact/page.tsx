import type { Metadata } from 'next';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { ContactForm } from '@/components/forms/ContactForm';
import { OFFICE_LOCATIONS, PHONE_NUMBER, EMAIL } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'Contact Us',
  description: 'Get in touch with AGS Bangladesh. Free counselling sessions available in Dhaka. Contact us via phone, email, or WhatsApp.',
};

export default function ContactPage() {
  return (
    <main className="min-h-screen">
      {/* Hero */}
      <section className="bg-primary pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-heading text-4xl md:text-5xl font-bold text-white mb-4">
            Get in Touch
          </h1>
          <p className="text-white/75 text-lg max-w-xl mx-auto">
            Have questions? Ready to start your study abroad journey? Our counsellors are here to help — for free.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="section-padding bg-bg">
        <div className="max-w-7xl mx-auto container-padding">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Form */}
            <div className="bg-white rounded-2xl p-8 border border-border">
              <h2 className="font-heading font-bold text-2xl text-gray-900 mb-2">Send Us a Message</h2>
              <p className="text-muted mb-6">We respond within 24 hours on business days.</p>
              <ContactForm />
            </div>

            {/* Contact info */}
            <div className="space-y-6">
              {/* Direct contact */}
              <div className="bg-white rounded-2xl p-6 border border-border">
                <h3 className="font-heading font-bold text-lg text-gray-900 mb-5">Direct Contact</h3>
                <div className="space-y-4">
                  <a href={`tel:${PHONE_NUMBER.replace(/\s/g, '')}`} className="flex items-center gap-3 group">
                    <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Phone className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-xs text-muted">Call / WhatsApp</p>
                      <p className="font-semibold text-gray-900 group-hover:text-primary transition-colors">{PHONE_NUMBER}</p>
                    </div>
                  </a>
                  <a href={`mailto:${EMAIL}`} className="flex items-center gap-3 group">
                    <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Mail className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-xs text-muted">Email</p>
                      <p className="font-semibold text-gray-900 group-hover:text-primary transition-colors">{EMAIL}</p>
                    </div>
                  </a>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Clock className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-xs text-muted">Office Hours</p>
                      <p className="font-semibold text-gray-900">Sat–Thu: 9am – 7pm</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Office locations */}
              <div className="bg-white rounded-2xl p-6 border border-border">
                <h3 className="font-heading font-bold text-lg text-gray-900 mb-5">Our Offices</h3>
                <div className="space-y-4">
                  {OFFICE_LOCATIONS.map(office => (
                    <div key={office.id} className="flex items-start gap-3">
                      <div className="w-8 h-8 bg-bg rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                        <MapPin className="w-4 h-4 text-primary" />
                      </div>
                      <div>
                        <p className="font-semibold text-gray-900 text-sm">
                          {office.name}
                          {office.isHeadOffice && <span className="text-accent text-xs ml-1 font-normal">(HQ)</span>}
                        </p>
                        <p className="text-xs text-muted leading-relaxed">{office.address}</p>
                        {office.phone && <a href={`tel:${office.phone.replace(/\s/g, '')}`} className="text-xs text-primary hover:underline">{office.phone}</a>}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
