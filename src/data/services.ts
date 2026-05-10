export interface ServiceStep {
  number: number;
  title: string;
  description: string;
}

export interface ServiceData {
  slug: string;
  title: string;
  shortTitle: string;
  icon: string;
  color: string;
  tagline: string;
  description: string;
  features: { title: string; description: string; icon: string }[];
  process: ServiceStep[];
  documents: string[];
  faqItems: { question: string; answer: string }[];
}

export const SERVICES: ServiceData[] = [
  {
    slug: 'counselling',
    title: 'Free Career Counselling',
    shortTitle: 'Counselling',
    icon: 'MessageSquare',
    color: 'primary',
    tagline: '100% free, no obligation, expert guidance tailored to your profile',
    description: 'Our certified counsellors assess your academic background, financial capacity, career goals, and personal preferences to recommend the best study destinations and universities for you — completely free of charge.',
    features: [
      { title: 'Profile Assessment', description: 'We evaluate your academic qualifications, IELTS scores, financial capacity, and career aspirations.', icon: 'ClipboardList' },
      { title: 'Country & University Shortlisting', description: 'We match your profile with 3-5 universities across your preferred destinations.', icon: 'MapPin' },
      { title: 'Scholarship Identification', description: 'We identify all scholarships and fee waivers you qualify for, often saving you lakhs in tuition.', icon: 'Award' },
      { title: 'Timeline Planning', description: 'We create a step-by-step roadmap from application to departure, tailored to your target intake.', icon: 'Calendar' },
      { title: 'Multiple Session Support', description: 'You can return for follow-up sessions at any stage — we support you throughout the journey.', icon: 'RefreshCw' },
      { title: 'Family Briefing', description: 'We also brief parents and families, addressing concerns and ensuring everyone is aligned.', icon: 'Users' },
    ],
    process: [
      { number: 1, title: 'Initial Contact', description: 'Reach out via WhatsApp, phone, or our website. We\'ll schedule a convenient time for your session.' },
      { number: 2, title: 'Profile Assessment', description: 'Our counsellor reviews your academic records, IELTS score, and career goals in detail.' },
      { number: 3, title: 'University Shortlisting', description: 'We present 3–5 universities with detailed comparison of fees, scholarships, and employability.' },
      { number: 4, title: 'Decision & Next Steps', description: 'Once you decide, we begin the admission and visa process. You pay nothing for counselling.' },
    ],
    documents: [],
    faqItems: [
      { question: 'Is the counselling really free?', answer: 'Yes, 100% free. We are compensated by universities through referral partnerships. You pay nothing for our guidance.' },
      { question: 'How long is a counselling session?', answer: 'Initial sessions typically last 45–60 minutes. Follow-up sessions are 20–30 minutes. No time limits — we take as long as needed.' },
      { question: 'Can I have a session online?', answer: 'Yes. We conduct sessions via WhatsApp call, Zoom, or phone for students outside Dhaka.' },
    ],
  },
  {
    slug: 'admissions',
    title: 'University Application Assistance',
    shortTitle: 'Admissions',
    icon: 'GraduationCap',
    color: 'primary',
    tagline: 'From application form to offer letter — we handle it all',
    description: 'Our admissions team handles your university applications end-to-end, ensuring every document is perfect, deadlines are met, and your application makes the strongest possible impression.',
    features: [
      { title: 'Application Form Completion', description: 'We complete university application forms accurately, ensuring no errors or missing fields.', icon: 'FileText' },
      { title: 'SOP/Personal Statement Writing', description: 'Our expert writers craft compelling, honest SOPs that highlight your unique strengths.', icon: 'PenTool' },
      { title: 'Reference Letter Guidance', description: 'We advise your referees on what to include for maximum impact.', icon: 'Mail' },
      { title: 'Document Verification', description: 'We review every document for accuracy, completeness, and proper formatting.', icon: 'CheckCircle' },
      { title: 'Multi-University Applications', description: 'We can simultaneously apply to multiple universities to maximise your acceptance chances.', icon: 'Layers' },
      { title: 'Offer Letter Follow-up', description: 'We follow up with universities on your behalf to expedite decisions and resolve queries.', icon: 'Bell' },
    ],
    process: [
      { number: 1, title: 'Document Collection', description: 'We provide a personalised checklist of all required documents for your target universities.' },
      { number: 2, title: 'SOP Drafting', description: 'Our writers draft your Statement of Purpose and share it for your review and approval.' },
      { number: 3, title: 'Application Submission', description: 'We submit applications to selected universities and track their status.' },
      { number: 4, title: 'Offer Letter', description: 'We receive and review your offer letters, advising on conditions and next steps.' },
    ],
    documents: [
      'SSC and HSC certificates + transcripts',
      'Bachelor\'s degree certificate + transcript (for postgraduate)',
      'IELTS/TOEFL scorecard',
      'Passport (valid for at least 18 months)',
      'Recent passport-sized photograph',
      'CV/Resume (for postgraduate applicants)',
      'Work experience letters (if applicable)',
      'Personal statement/SOP (drafted by AGS)',
      'Two reference/recommendation letters',
    ],
    faqItems: [
      { question: 'How many universities can I apply to?', answer: 'We recommend applying to 3–5 universities simultaneously. This maximises your chances without overwhelming the process.' },
      { question: 'How long does the admission process take?', answer: 'Most universities respond within 2–6 weeks. Some popular programs take up to 8 weeks. We track your applications and follow up proactively.' },
      { question: 'What if I get rejected by all my choices?', answer: 'A rare scenario, but we\'ll immediately look at backup options and help you apply to additional universities at no extra cost.' },
    ],
  },
  {
    slug: 'visa',
    title: 'Visa Application Support',
    shortTitle: 'Visa Support',
    icon: 'Stamp',
    color: 'accent',
    tagline: '92% UK visa success rate — our track record speaks for itself',
    description: 'Visa applications are complex and high-stakes. Our experienced visa team prepares bullet-proof applications, ensures every document is correctly formatted, and prepares you thoroughly for any interviews.',
    features: [
      { title: 'Visa Document Checklist', description: 'Country-specific document checklist prepared for every applicant based on their profile.', icon: 'ClipboardCheck' },
      { title: 'Financial Document Review', description: 'We review bank statements, ITRs, and sponsorship letters to ensure they meet embassy requirements.', icon: 'DollarSign' },
      { title: 'Cover Letter Drafting', description: 'We draft compelling visa cover letters explaining your situation and intentions clearly.', icon: 'FileText' },
      { title: 'Mock Visa Interview', description: 'For countries requiring interviews (USA, Canada), we conduct realistic mock sessions with common questions.', icon: 'Video' },
      { title: 'Embassy Appointment', description: 'We guide you on booking appointments and what to bring on the day of your visit.', icon: 'Calendar' },
      { title: 'Refusal Analysis & Reapplication', description: 'If a visa is refused, we analyse the refusal reason and build a stronger reapplication.', icon: 'RotateCcw' },
    ],
    process: [
      { number: 1, title: 'Document Preparation', description: 'We prepare a complete visa document package: financial docs, cover letter, photos, forms.' },
      { number: 2, title: 'Application Review', description: 'Our visa team reviews every document before submission for accuracy and completeness.' },
      { number: 3, title: 'Submission & Biometrics', description: 'We guide you through online submission and accompanying you/instructing for biometric appointments.' },
      { number: 4, title: 'Decision & Collection', description: 'We track your application status and advise on collection or any additional requests from the embassy.' },
    ],
    documents: [
      'Valid passport (minimum 18 months remaining)',
      'University CAS/Offer Letter/Enrollment Letter',
      'Bank statements (6 months)',
      'Income Tax Return (ITR) of sponsor',
      'Sponsorship letter (if parent/guardian sponsoring)',
      'Property documents (if applicable)',
      'English proficiency test results (IELTS/TOEFL)',
      'Academic certificates and transcripts',
      'Passport-sized photographs (as per specification)',
      'Health insurance documents',
    ],
    faqItems: [
      { question: 'What is your UK student visa success rate?', answer: 'Our UK student visa success rate is 92% for the 2022–2024 period. This reflects our rigorous document preparation and only applying for genuinely eligible candidates.' },
      { question: 'How early should I apply for a visa?', answer: 'We recommend applying 8–12 weeks before your course start date. Too early and some documents may expire; too late is risky. We plan your visa timeline carefully.' },
      { question: 'Do I need to attend a visa interview?', answer: 'For the UK, Australia, and Malaysia, there is generally no personal interview — only biometric enrollment. The USA requires a consular interview, which we prepare you thoroughly for.' },
    ],
  },
  {
    slug: 'pre-departure',
    title: 'Pre-Departure Guidance',
    shortTitle: 'Pre-Departure',
    icon: 'Plane',
    color: 'primary',
    tagline: 'Leave Bangladesh confident, informed, and fully prepared',
    description: 'Arriving in a new country for the first time is daunting. Our pre-departure program ensures you know exactly what to expect — from the airport to accommodation, banking, and settling into student life.',
    features: [
      { title: 'Pre-Departure Orientation', description: 'Group session covering everything you need to know before leaving Bangladesh.', icon: 'BookOpen' },
      { title: 'Accommodation Guidance', description: 'We help you find and secure student accommodation before arrival.', icon: 'Home' },
      { title: 'Airport Arrival Guide', description: 'Step-by-step guide on what to do from landing to reaching your accommodation.', icon: 'Navigation' },
      { title: 'Banking Setup', description: 'Advice on opening bank accounts abroad, using Wise cards, and international money transfers.', icon: 'CreditCard' },
      { title: 'Community Connections', description: 'Connect you with Bangladeshi student communities in your destination city.', icon: 'Users' },
      { title: 'SIM & Internet', description: 'Recommendations for local SIM cards and affordable internet plans at your destination.', icon: 'Smartphone' },
    ],
    process: [
      { number: 1, title: 'Pre-Departure Session', description: 'After visa approval, attend our orientation session (in-person or online) covering all aspects of arrival.' },
      { number: 2, title: 'Accommodation Sorted', description: 'We help you confirm accommodation and share maps, transport routes, and emergency contacts.' },
      { number: 3, title: 'Final Document Check', description: 'We do a final review of all documents you should carry: originals, copies, digital backups.' },
      { number: 4, title: 'Departure & Arrival', description: 'We share emergency contacts, 24-hour WhatsApp support on arrival day, and connect you with our alumni.' },
    ],
    documents: [
      'Original passport with visa',
      'All original academic documents (and certified copies)',
      'University enrollment letter/CAS',
      'Travel insurance documents',
      'Accommodation confirmation',
      'Health insurance card (OSHC for Australia)',
      'Emergency contact list',
      'Foreign currency (sufficient for first week)',
      'International SIM or activated roaming',
    ],
    faqItems: [
      { question: 'When should I attend the pre-departure session?', answer: 'Ideally 2–4 weeks before your travel date, after your visa has been approved. This gives enough time to sort out remaining logistics.' },
      { question: 'Is the pre-departure session free?', answer: 'Yes, it is part of our comprehensive service at no extra cost for AGS students.' },
      { question: 'Does AGS connect me with students already at my university?', answer: 'Yes. We have a growing alumni network and try to connect new students with Bangladeshi students already at their destination university or city.' },
    ],
  },
];
