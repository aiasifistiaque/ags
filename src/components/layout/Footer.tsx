import Link from 'next/link';
import { GraduationCap, MapPin, Phone, Mail, MessageCircle } from 'lucide-react';
import { SITE_NAME, OFFICE_LOCATIONS, SOCIAL_LINKS, WHATSAPP_URL, EMAIL, PHONE_NUMBER } from '@/lib/constants';

const footerCountries = [
  { name: 'United Kingdom', slug: 'uk' },
  { name: 'USA', slug: 'usa' },
  { name: 'Canada', slug: 'canada' },
  { name: 'Australia', slug: 'australia' },
  { name: 'Malaysia', slug: 'malaysia' },
  { name: 'Cyprus', slug: 'cyprus' },
  { name: 'Lithuania', slug: 'lithuania' },
  { name: 'Hungary', slug: 'hungary' },
];

const quickLinks = [
  { label: 'University Finder', href: '/finder' },
  { label: 'Eligibility Checker', href: '/eligibility' },
  { label: 'Success Stories', href: '/success-stories' },
  { label: 'FAQ', href: '/faq' },
  { label: 'Blog', href: '/blog' },
  { label: 'About Us', href: '/about' },
  { label: 'Contact', href: '/contact' },
];

const serviceLinks = [
  { label: 'Free Counselling', href: '/services/counselling' },
  { label: 'University Admissions', href: '/services/admissions' },
  { label: 'Visa Support', href: '/services/visa' },
  { label: 'Pre-Departure', href: '/services/pre-departure' },
];

export function Footer() {
  return (
    <footer className="bg-stone-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 bg-white/15 rounded-xl flex items-center justify-center">
                <GraduationCap className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="font-heading font-bold text-xl leading-none">AGS</p>
                <p className="text-white/60 text-xs leading-none">{SITE_NAME}</p>
              </div>
            </Link>
            <p className="text-white/70 text-sm leading-relaxed mb-6 max-w-xs">
              Bangladesh&apos;s trusted study-abroad consultancy since 2022. Helping 500+ students achieve their global education dreams.
            </p>

            {/* Contact */}
            <div className="space-y-2 mb-6">
              <a href={`tel:${PHONE_NUMBER.replace(/\s/g, '')}`} className="flex items-center gap-2 text-sm text-white/70 hover:text-white">
                <Phone className="w-4 h-4 flex-shrink-0" />
                {PHONE_NUMBER}
              </a>
              <a href={`mailto:${EMAIL}`} className="flex items-center gap-2 text-sm text-white/70 hover:text-white">
                <Mail className="w-4 h-4 flex-shrink-0" />
                {EMAIL}
              </a>
              <div className="flex items-start gap-2 text-sm text-white/70">
                <MapPin className="w-4 h-4 flex-shrink-0 mt-0.5" />
                <span>House-43, Road-07, Block-G, Banani, Dhaka-1213</span>
              </div>
            </div>

            {/* Socials */}
            <div className="flex items-center gap-3">
              <a href={SOCIAL_LINKS.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center hover:bg-white/20 text-white text-xs font-bold">f</a>
              <a href={SOCIAL_LINKS.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center hover:bg-white/20 text-white text-xs font-bold">in</a>
              <a href={SOCIAL_LINKS.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center hover:bg-white/20 text-white text-xs font-bold">li</a>
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center hover:bg-white/20">
                <MessageCircle className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-heading font-bold text-base mb-4">Services</h3>
            <ul className="space-y-2.5">
              {serviceLinks.map(link => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-white/70 hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Countries */}
          <div>
            <h3 className="font-heading font-bold text-base mb-4">Destinations</h3>
            <ul className="space-y-2.5">
              {footerCountries.map(c => (
                <li key={c.slug}>
                  <Link href={`/countries/${c.slug}`} className="text-sm text-white/70 hover:text-white">
                    {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-heading font-bold text-base mb-4">Quick Links</h3>
            <ul className="space-y-2.5">
              {quickLinks.map(link => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-white/70 hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Offices Strip */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 py-8 border-y border-white/10 mb-8">
          {OFFICE_LOCATIONS.map(office => (
            <div key={office.id}>
              <p className="font-semibold text-sm mb-1">
                {office.name}
                {office.isHeadOffice && <span className="text-accent text-xs ml-1">(HQ)</span>}
              </p>
              <p className="text-white/60 text-xs leading-relaxed">{office.address}</p>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-3 text-white/35 text-xs">
          <p>© {new Date().getFullYear()} {SITE_NAME}. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <Link href="/privacy" className="hover:text-white">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-white">Terms of Service</Link>
          </div>
          <p>
            Created by{' '}
            <a href="https://thinkcrypt.io" target="_blank" rel="noopener noreferrer" className="text-white/60 hover:text-white font-medium">
              Thinkcrypt
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
