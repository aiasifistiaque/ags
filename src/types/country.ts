export interface Country {
  slug: string;
  name: string;
  flag: string;
  flagEmoji: string;
  region: 'Europe' | 'Asia-Pacific' | 'North America' | 'Oceania' | 'Asia';
  tagline: string;
  description: string;
  heroImage: string;
  visaSuccessRate: number;
  processingTime: string;
  tuitionRangeMin: number;
  tuitionRangeMax: number;
  currency: string;
  livingCostMonthly: number;
  workRights: string;
  highlights: string[];
  popularCourses: string[];
  intakes: string[];
  requirements: { label: string; value: string }[];
  universities: string[];
  faq: { question: string; answer: string }[];
  visaTimeline: { step: string; description: string }[];
}
