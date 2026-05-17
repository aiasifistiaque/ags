import { MapPin, Phone, Clock, ArrowUpRight } from 'lucide-react';
import { OFFICE_LOCATIONS } from '@/lib/constants';

export function LocationsSection() {
  return (
    <section className="py-12 md:py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-12">
          <div>
            <p className="text-primary font-semibold text-xs uppercase tracking-[0.15em] mb-3">4 Offices</p>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-stone-900 leading-tight">
              Visit Us<br />Near You
            </h2>
            <p className="mt-3 text-stone-500 text-sm max-w-sm">
              Free walk-in counselling available at all offices, Sunday to Thursday.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {OFFICE_LOCATIONS.map(office => (
            <div
              key={office.id}
              className={`rounded-xl border p-5 ${
                office.isHeadOffice
                  ? 'border-primary/30 bg-primary/5'
                  : 'border-stone-200 bg-white'
              }`}
            >
              {office.isHeadOffice && (
                <span className="inline-block bg-primary text-white text-xs font-semibold px-2.5 py-0.5 rounded-full mb-3">
                  Head Office
                </span>
              )}
              <h3 className="font-heading font-bold text-stone-900 text-sm mb-4">{office.name}</h3>

              <div className="space-y-2.5">
                <div className="flex items-start gap-2 text-stone-500">
                  <MapPin className="w-3.5 h-3.5 flex-shrink-0 mt-0.5 text-primary" />
                  <span className="text-xs leading-relaxed">{office.address}</span>
                </div>
                <div className="flex items-center gap-2 text-stone-500">
                  <Phone className="w-3.5 h-3.5 flex-shrink-0 text-primary" />
                  <a href={`tel:${office.phone.replace(/\s/g, '')}`} className="text-xs hover:text-primary">
                    {office.phone}
                  </a>
                </div>
                <div className="flex items-start gap-2 text-stone-500">
                  <Clock className="w-3.5 h-3.5 flex-shrink-0 mt-0.5 text-primary" />
                  <span className="text-xs">{office.hours}</span>
                </div>
              </div>

              <a
                href={office.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 mt-4 text-primary text-xs font-semibold hover:underline"
              >
                Get Directions <ArrowUpRight className="w-3 h-3" />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
