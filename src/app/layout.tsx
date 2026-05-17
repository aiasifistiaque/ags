import type { Metadata } from 'next';
import './globals.css';
import { sora, dmSans } from '@/lib/fonts';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { FloatingWidgets } from '@/components/layout/FloatingWidgets';
import { MobileBottomCTA } from '@/components/layout/MobileBottomCTA';
import { LocalBusinessSchema } from '@/components/seo/LocalBusinessSchema';
import { SITE_NAME, SITE_DESCRIPTION, SITE_URL } from '@/lib/constants';

export const metadata: Metadata = {
  title: {
    default: SITE_NAME,
    template: `%s | AGS Bangladesh`,
  },
  description: SITE_DESCRIPTION,
  metadataBase: new URL(SITE_URL),
  openGraph: {
    siteName: SITE_NAME,
    locale: 'en_US',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${sora.variable} ${dmSans.variable}`}>
      <head>
        <LocalBusinessSchema />
      </head>
      <body className="font-body bg-bg antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
        <FloatingWidgets />
        <MobileBottomCTA />
      </body>
    </html>
  );
}
