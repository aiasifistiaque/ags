import { MapPin, Phone, Clock } from 'lucide-react';
import { OFFICE_LOCATIONS } from '@/lib/constants';
import { SectionHeader } from '@/components/ui/SectionHeader';

export function LocationsSection() {
  return (
    <section className="section-padding bg-primary text-white">
      <div className="max-w-7xl mx-auto container-padding">
        <SectionHeader
          eyebrow="4 Offices Across Bangladesh"
          heading="Visit Us Near You"
          subheading="Free walk-in counselling available at all our offices, Sunday to Thursday."
          className="mb-12 [&_h2]:text-white [&_p]:text-white/70"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {OFFICE_LOCATIONS.map(office => (
            <div
              key={office.id}
              className={`rounded-2xl p-6 border transition-all duration-200 hover:border-accent/50 ${
                office.isHeadOffice
                  ? 'border-accent/40 bg-white/10'
                  : 'border-white/15 bg-white/5'
              }`}
            >
              {office.isHeadOffice && (
                <span className="inline-block bg-accent text-white text-xs font-bold px-3 py-1 rounded-full mb-3">
                  Head Office
                </span>
              )}
              <h3 className="font-heading font-bold text-white text-lg mb-3">{office.name}</h3>

              <div className="space-y-2.5">
                <div className="flex items-start gap-2 text-white/70">
                  <MapPin className="w-4 h-4 flex-shrink-0 mt-0.5" />
                  <span className="text-sm leading-relaxed">{office.address}</span>
                </div>
                <div className="flex items-center gap-2 text-white/70">
                  <Phone className="w-4 h-4 flex-shrink-0" />
                  <a href={`tel:${office.phone.replace(/\s/g, '')}`} className="text-sm hover:text-white transition-colors">
                    {office.phone}
                  </a>
                </div>
                <div className="flex items-center gap-2 text-white/70">
                  <Clock className="w-4 h-4 flex-shrink-0" />
                  <span className="text-xs">{office.hours}</span>
                </div>
              </div>

              <a
                href={office.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 mt-4 text-accent text-sm font-medium hover:text-accent-light transition-colors"
              >
                Get Directions <MapPin className="w-3.5 h-3.5" />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
