'use client';

import { Phone } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useScrolled } from '@/hooks/useScrolled';
import { PHONE_NUMBER } from '@/lib/constants';

export function MobileBottomCTA() {
  const scrolled = useScrolled(300);
  const pathname = usePathname();

  if (pathname === '/apply') return null;

  return (
    <div
      className={`fixed bottom-0 left-0 right-0 z-40 lg:hidden bg-white border-t border-border shadow-lg px-4 py-3 transition-transform duration-300 ${
        scrolled ? 'translate-y-0' : 'translate-y-full'
      }`}
    >
      <div className="flex gap-3 max-w-md mx-auto">
        <a
          href={`tel:${PHONE_NUMBER.replace(/\s/g, '')}`}
          className="flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl border-2 border-primary text-primary font-semibold text-sm"
        >
          <Phone className="w-4 h-4" />
          Call Us
        </a>
        <Link
          href="/apply"
          className="flex-1 flex items-center justify-center py-3 px-4 rounded-xl bg-accent text-white font-semibold text-sm"
        >
          Apply Now
        </Link>
      </div>
    </div>
  );
}
