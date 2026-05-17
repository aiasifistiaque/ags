'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, ChevronDown, GraduationCap, Phone } from 'lucide-react';
import { cn } from '@/lib/utils';
import { NAV_LINKS, PHONE_NUMBER, WHATSAPP_URL } from '@/lib/constants';

const COUNTRY_LINKS = [
  { name: 'United Kingdom', slug: 'uk', emoji: '🇬🇧' },
  { name: 'USA', slug: 'usa', emoji: '🇺🇸' },
  { name: 'Canada', slug: 'canada', emoji: '🇨🇦' },
  { name: 'Australia', slug: 'australia', emoji: '🇦🇺' },
  { name: 'New Zealand', slug: 'new-zealand', emoji: '🇳🇿' },
  { name: 'Malaysia', slug: 'malaysia', emoji: '🇲🇾' },
  { name: 'Lithuania', slug: 'lithuania', emoji: '🇱🇹' },
  { name: 'Hungary', slug: 'hungary', emoji: '🇭🇺' },
  { name: 'Italy', slug: 'italy', emoji: '🇮🇹' },
  { name: 'Malta', slug: 'malta', emoji: '🇲🇹' },
  { name: 'Cyprus', slug: 'cyprus', emoji: '🇨🇾' },
  { name: 'China', slug: 'china', emoji: '🇨🇳' },
];

const SERVICE_LINKS = [
  { name: 'Free Counselling', href: '/services/counselling' },
  { name: 'Admissions', href: '/services/admissions' },
  { name: 'Visa Support', href: '/services/visa' },
  { name: 'Pre-Departure', href: '/services/pre-departure' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const pathname = usePathname();

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      {/* Top bar */}
      <div className="bg-primary hidden md:block">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-8">
          <p className="text-white/60 text-[11px]">Bangladesh&apos;s #1 Study Abroad Consultancy · Est. 2022</p>
          <div className="flex items-center gap-4">
            <a href={`tel:${PHONE_NUMBER.replace(/\s/g, '')}`} className="flex items-center gap-1.5 text-white/70 text-[11px] hover:text-white">
              <Phone className="w-3 h-3" /> {PHONE_NUMBER}
            </a>
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="text-accent text-[11px] font-semibold hover:text-accent-light">
              WhatsApp Us →
            </a>
          </div>
        </div>
      </div>

      {/* Main navbar */}
      <nav className="bg-white border-b border-stone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-3 flex-shrink-0">
              <div className="w-9 h-9 bg-primary rounded-xl flex items-center justify-center">
                <GraduationCap className="w-5 h-5 text-white" />
              </div>
              <div className="leading-none">
                <span className="font-heading font-bold text-[17px] text-stone-900 block tracking-tight">
                  AGS
                </span>
                <span className="text-[10px] text-stone-400 tracking-[0.12em] uppercase">Global Services</span>
              </div>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden lg:flex items-center gap-0.5">
              {NAV_LINKS.map(link => {
                const hasDropdown = link.label === 'Countries' || link.label === 'Services';
                const isActive = pathname === link.href || pathname.startsWith(link.href + '/');

                if (hasDropdown) {
                  return (
                    <div key={link.label} className="relative">
                      <button
                        onMouseEnter={() => setOpenDropdown(link.label)}
                        onMouseLeave={() => setOpenDropdown(null)}
                        className={cn(
                          'flex items-center gap-1 px-3.5 py-2 rounded-md text-[13.5px] font-medium',
                          isActive ? 'text-primary' : 'text-stone-600 hover:text-stone-900 hover:bg-stone-50'
                        )}
                      >
                        {link.label}
                        <ChevronDown className="w-3.5 h-3.5 text-stone-400" />
                      </button>

                      {openDropdown === link.label && (
                        <div
                          onMouseEnter={() => setOpenDropdown(link.label)}
                          onMouseLeave={() => setOpenDropdown(null)}
                          className="absolute top-full left-0 mt-1.5 bg-white rounded-xl shadow-xl border border-stone-200 overflow-hidden z-50 min-w-max"
                        >
                          {link.label === 'Countries' ? (
                            <div className="p-2 w-72">
                              <div className="grid grid-cols-3 gap-0.5">
                                {COUNTRY_LINKS.map(c => (
                                  <Link
                                    key={c.slug}
                                    href={`/countries/${c.slug}`}
                                    className="flex items-center gap-1.5 px-2.5 py-2 rounded-lg hover:bg-stone-50 text-sm text-stone-700 hover:text-primary"
                                  >
                                    <span>{c.emoji}</span>
                                    <span className="text-[12px] font-medium truncate">{c.name}</span>
                                  </Link>
                                ))}
                              </div>
                              <div className="border-t border-stone-100 mt-1.5 pt-1.5">
                                <Link href="/countries" className="flex items-center justify-center text-[12px] text-primary font-semibold py-1.5 rounded-lg hover:bg-primary/5">
                                  View All 12 Countries →
                                </Link>
                              </div>
                            </div>
                          ) : (
                            <div className="py-1.5 w-52">
                              {SERVICE_LINKS.map(s => (
                                <Link key={s.href} href={s.href} className="flex items-center px-4 py-2 text-[13px] text-stone-700 hover:bg-stone-50 hover:text-primary">
                                  {s.name}
                                </Link>
                              ))}
                              <div className="border-t border-stone-100 mt-1 pt-1">
                                <Link href="/services" className="flex items-center px-4 py-2 text-[12px] text-primary font-semibold hover:bg-stone-50">
                                  All Services →
                                </Link>
                              </div>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  );
                }

                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={cn(
                      'px-3.5 py-2 rounded-md text-[13.5px] font-medium',
                      isActive ? 'text-primary font-semibold' : 'text-stone-600 hover:text-stone-900 hover:bg-stone-50'
                    )}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </div>

            {/* CTA */}
            <div className="hidden lg:flex items-center gap-2">
              <Link href="/eligibility" className="text-[13px] text-stone-600 font-medium px-3 py-2 rounded-md hover:bg-stone-50 hover:text-stone-900">
                Eligibility Check
              </Link>
              <Link href="/apply" className="bg-accent text-white text-[13px] font-semibold px-5 py-2 rounded-lg hover:bg-accent-dark">
                Free Consultation
              </Link>
            </div>

            {/* Mobile hamburger */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden p-2 rounded-md text-stone-600 hover:bg-stone-100"
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-b border-stone-200 shadow-lg">
          <div className="px-4 py-3 space-y-0.5 max-h-[80vh] overflow-y-auto">
            {NAV_LINKS.map(link => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={cn(
                  'block px-3 py-2.5 rounded-lg text-sm font-medium',
                  pathname === link.href || pathname.startsWith(link.href + '/')
                    ? 'bg-primary/10 text-primary'
                    : 'text-stone-700 hover:bg-stone-50'
                )}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/eligibility"
              onClick={() => setMobileOpen(false)}
              className="block px-3 py-2.5 rounded-lg text-sm font-medium text-stone-700 hover:bg-stone-50"
            >
              Eligibility Check
            </Link>
            <div className="pt-2 pb-1 space-y-2">
              <Link
                href="/apply"
                onClick={() => setMobileOpen(false)}
                className="block w-full text-center bg-accent text-white text-sm font-semibold px-4 py-2.5 rounded-lg hover:bg-accent-dark"
              >
                Free Consultation
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
