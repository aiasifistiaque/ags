export interface Program {
  name: string;
  level: 'Bachelor' | 'Master' | 'PhD' | 'Foundation' | 'Diploma';
  duration: string;
  tuitionPerYear: number;
  minIELTS: number;
  fields: string[];
}

export interface Scholarship {
  name: string;
  value: string;
  eligibility: string;
  deadline?: string;
}

export interface University {
  name: string;
  slug: string;
  country: string;
  countrySlug: string;
  city: string;
  type: 'public' | 'private';
  founded: number;
  qsRanking?: number;
  description: string;
  logo: string;
  heroImage: string;
  programs: Program[];
  scholarships: Scholarship[];
  admissionRequirements: string[];
  minIELTS: number;
  tuitionMin: number;
  tuitionMax: number;
  currency: string;
  agsSuccessCount: number;
  agsSuccessRate: number;
  testimonial?: { quote: string; studentName: string };
  tags: string[];
  isPartner: boolean;
  intakes: string[];
  website: string;
}
