import type { Metadata } from 'next';
import { HeroCarousel } from '@/components/sections/home/HeroCarousel';
import { StatsStrip } from '@/components/sections/home/StatsStrip';
import { HowItWorksSection } from '@/components/sections/home/HowItWorksSection';
import { TopUniversitiesSection } from '@/components/sections/home/TopUniversitiesSection';
import { CountriesCarousel } from '@/components/sections/home/CountriesCarousel';
import { VideoSection } from '@/components/sections/home/VideoSection';
import { FinderTeaser } from '@/components/sections/home/FinderTeaser';
import { PhotoGallery } from '@/components/sections/home/PhotoGallery';
import { WhyAGSSection } from '@/components/sections/home/WhyAGSSection';
import { TestimonialsSection } from '@/components/sections/home/TestimonialsSection';
import { LocationsSection } from '@/components/sections/home/LocationsSection';
import { HomeFinalCTA } from '@/components/sections/home/HomeFinalCTA';
import { SITE_NAME, SITE_DESCRIPTION, SITE_URL } from '@/lib/constants';

export const metadata: Metadata = {
  title: `${SITE_NAME} | Study Abroad from Bangladesh`,
  description: SITE_DESCRIPTION,
  openGraph: {
    title: `${SITE_NAME} | Study Abroad from Bangladesh`,
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    images: [{ url: `${SITE_URL}/og-image.jpg`, width: 1200, height: 630 }],
  },
};

export default function HomePage() {
  return (
    <>
      <HeroCarousel />
      <StatsStrip />
      <HowItWorksSection />
      <TopUniversitiesSection />
      <CountriesCarousel />
      <VideoSection />
      <FinderTeaser />
      <PhotoGallery />
      <WhyAGSSection />
      <TestimonialsSection />
      <LocationsSection />
      <HomeFinalCTA />
    </>
  );
}
