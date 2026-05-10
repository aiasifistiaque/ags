import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { WHATSAPP_URL } from '@/lib/constants';
import type { ServiceData } from '@/data/services';

interface ServiceHeroProps {
  service: ServiceData;
}

export function ServiceHero({ service }: ServiceHeroProps) {
  return (
    <section className="bg-primary pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-1.5 text-white/70 text-sm mb-8">
          <Link href="/" className="hover:text-white transition-colors">Home</Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <Link href="/services" className="hover:text-white transition-colors">Services</Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-white">{service.shortTitle}</span>
        </nav>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="inline-flex items-center gap-2 bg-white/10 rounded-full px-4 py-1.5 text-sm text-white/90 font-medium mb-6">
              AGS Service
            </span>
            <h1 className="font-heading text-4xl md:text-5xl font-bold text-white mb-4 leading-tight">
              {service.title}
            </h1>
            <p className="text-accent font-semibold mb-6">{service.tagline}</p>
            <p className="text-white/75 text-lg leading-relaxed mb-8">
              {service.description}
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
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
                Ask via WhatsApp
              </Button>
            </div>
          </div>

          {/* Quick info card */}
          <div className="hidden lg:block">
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20">
              <h3 className="font-heading text-white font-bold text-lg mb-5">What we provide</h3>
              <ul className="space-y-3">
                {service.features.slice(0, 4).map(f => (
                  <li key={f.title} className="flex items-center gap-3 text-white/85 text-sm">
                    <span className="w-1.5 h-1.5 bg-accent rounded-full flex-shrink-0" />
                    {f.title}
                  </li>
                ))}
                {service.features.length > 4 && (
                  <li className="text-white/60 text-sm pl-4">+{service.features.length - 4} more services</li>
                )}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
