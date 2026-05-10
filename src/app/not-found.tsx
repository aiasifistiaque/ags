import Link from 'next/link';
import { Home, ArrowRight } from 'lucide-react';

export default function NotFound() {
  return (
    <main className="min-h-screen bg-bg flex items-center justify-center">
      <div className="max-w-md mx-auto px-4 text-center">
        {/* Big 404 */}
        <div className="font-heading text-[10rem] font-bold text-primary/10 leading-none select-none">
          404
        </div>

        <h1 className="font-heading text-2xl font-bold text-gray-900 mb-3 -mt-6">
          Page Not Found
        </h1>
        <p className="text-muted mb-8 leading-relaxed">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
          Let us help you find what you need.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-primary text-white font-semibold rounded-xl hover:bg-primary-hover transition-colors"
          >
            <Home className="w-4 h-4" />
            Go Home
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 border-2 border-border text-gray-700 font-semibold rounded-xl hover:border-primary hover:text-primary transition-colors"
          >
            Contact Us
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-3 text-sm">
          {[
            { label: 'Countries', href: '/countries' },
            { label: 'Universities', href: '/universities' },
            { label: 'Find My Fit', href: '/finder' },
            { label: 'Apply Now', href: '/apply' },
          ].map(link => (
            <Link key={link.href} href={link.href} className="py-2 bg-white border border-border rounded-lg text-gray-700 hover:border-primary/40 hover:text-primary transition-colors">
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
