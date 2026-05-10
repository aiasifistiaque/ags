'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, ChevronDown, GraduationCap } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useScrolled } from '@/hooks/useScrolled';
import { NAV_LINKS } from '@/lib/constants';
import { Button } from '@/components/ui/Button';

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
  const scrolled = useScrolled();
  const pathname = usePathname();
  const isHome = pathname === '/';

  const navBg = scrolled || !isHome
    ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-border'
    : 'bg-transparent';

  const textColor = scrolled || !isHome ? 'text-gray-900' : 'text-white';

  return (
    <nav className={cn('fixed top-0 left-0 right-0 z-50 transition-all duration-300', navBg)}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 flex-shrink-0">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <GraduationCap className="w-5 h-5 text-white" />
            </div>
            <div>
              <span className={cn('font-heading font-bold text-lg leading-none', scrolled || !isHome ? 'text-primary' : 'text-white')}>
                AGS
              </span>
              <p className={cn('text-xs leading-none hidden sm:block', scrolled || !isHome ? 'text-muted' : 'text-white/70')}>
                Global Services
              </p>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map(link => {
              const hasDropdown = link.label === 'Countries' || link.label === 'Services';
              const isActive = pathname.startsWith(link.href);

              if (hasDropdown) {
                return (
                  <div key={link.label} className="relative">
                    <button
                      onMouseEnter={() => setOpenDropdown(link.label)}
                      onMouseLeave={() => setOpenDropdown(null)}
                      className={cn(
                        'flex items-center gap-1 px-4 py-2 rounded-lg text-sm font-medium transition-colors',
                        textColor,
                        isActive
                          ? 'text-primary font-semibold'
                          : scrolled || !isHome
                            ? 'hover:bg-gray-100 hover:text-primary'
                            : 'hover:bg-white/10'
                      )}
                    >
                      {link.label}
                      <ChevronDown className="w-3.5 h-3.5" />
                    </button>

                    {/* Dropdown */}
                    {openDropdown === link.label && (
                      <div
                        onMouseEnter={() => setOpenDropdown(link.label)}
                        onMouseLeave={() => setOpenDropdown(null)}
                        className="absolute top-full left-0 mt-1 bg-white rounded-2xl shadow-xl border border-border overflow-hidden"
                      >
                        {link.label === 'Countries' ? (
                          <div className="grid grid-cols-3 gap-1 p-3 w-72">
                            {COUNTRY_LINKS.map(c => (
                              <Link
                                key={c.slug}
                                href={`/countries/${c.slug}`}
                                className="flex items-center gap-2 px-3 py-2 rounded-xl hover:bg-primary/5 text-sm text-gray-700 hover:text-primary transition-colors"
                              >
                                <span className="text-base">{c.emoji}</span>
                                <span className="text-xs font-medium">{c.name}</span>
                              </Link>
                            ))}
                            <Link
                              href="/countries"
                              className="col-span-3 text-center text-xs text-primary font-semibold py-2 border-t border-border hover:bg-primary/5 rounded-xl mt-1"
                            >
                              View All Countries →
                            </Link>
                          </div>
                        ) : (
                          <div className="p-2 w-52">
                            {SERVICE_LINKS.map(s => (
                              <Link
                                key={s.href}
                                href={s.href}
                                className="flex items-center px-4 py-2.5 rounded-xl hover:bg-primary/5 text-sm text-gray-700 hover:text-primary transition-colors"
                              >
                                {s.name}
                              </Link>
                            ))}
                            <Link
                              href="/services"
                              className="block text-center text-xs text-primary font-semibold py-2 border-t border-border hover:bg-primary/5 rounded-xl mt-1"
                            >
                              All Services →
                            </Link>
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
                    'px-4 py-2 rounded-lg text-sm font-medium transition-colors',
                    textColor,
                    isActive
                      ? 'text-primary font-semibold'
                      : scrolled || !isHome
                        ? 'hover:bg-gray-100 hover:text-primary'
                        : 'hover:bg-white/10'
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>

          {/* CTA */}
          <div className="hidden lg:block">
            <Button href="/apply" variant="accent" size="sm">
              Book Free Consultation
            </Button>
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className={cn(
              'lg:hidden p-2 rounded-lg transition-colors',
              scrolled || !isHome ? 'text-gray-900 hover:bg-gray-100' : 'text-white hover:bg-white/10'
            )}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={cn(
          'lg:hidden bg-white border-t border-border overflow-hidden transition-all duration-300',
          mobileOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'
        )}
      >
        <div className="px-4 py-4 space-y-1 max-h-[80vh] overflow-y-auto">
          {NAV_LINKS.map(link => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className={cn(
                'block px-4 py-3 rounded-xl text-sm font-medium transition-colors',
                pathname.startsWith(link.href)
                  ? 'bg-primary/10 text-primary'
                  : 'text-gray-700 hover:bg-gray-50'
              )}
            >
              {link.label}
            </Link>
          ))}
          <div className="pt-3">
            <Button href="/apply" variant="accent" className="w-full justify-center">
              Book Free Consultation
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
}
