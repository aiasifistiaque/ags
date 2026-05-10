import type { Metadata } from 'next';
import { CheckCircle2, Award, Users, Globe, Building2 } from 'lucide-react';
import { TeamCard } from '@/components/about/TeamCard';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { SITE_TAGLINE, OFFICE_LOCATIONS, STAT_NUMBERS } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'About Us',
  description: `Learn about Akashbari Global Services — Bangladesh's trusted study-abroad consultancy established in 2022 with offices in Dhaka and Sylhet.`,
};

const TEAM = [
  { name: 'Md. Raihan Islam', title: 'Founder & CEO', initials: 'RI', specializations: ['UK', 'Canada', 'Australia'], color: '#0A5C36' },
  { name: 'Sumaiya Akter', title: 'Senior Counsellor', initials: 'SA', specializations: ['Malaysia', 'Cyprus', 'EU'], color: '#1A8A56' },
  { name: 'Farid Uddin', title: 'Visa Specialist', initials: 'FU', specializations: ['UK Visa', 'Canada Visa', 'USA Visa'], color: '#F5A623' },
  { name: 'Taslima Begum', title: 'Admissions Officer', initials: 'TB', specializations: ['University Applications', 'SOP Writing'], color: '#0A5C36' },
  { name: 'Nahid Hossain', title: 'Branch Manager — Sylhet', initials: 'NH', specializations: ['Sylhet', 'Pre-Departure', 'Lithuania'], color: '#1A8A56' },
  { name: 'Runa Parvin', title: 'Student Support Executive', initials: 'RP', specializations: ['Post-Arrival', 'Community'], color: '#F5A623' },
];

const MILESTONES = [
  { year: '2022', event: 'AGS founded in Banani, Dhaka. First 10 students sent to Malaysia.' },
  { year: '2022', event: 'UK and Cyprus partnerships established. 50+ students placed.' },
  { year: '2023', event: 'Opened Mirpur and Dhanmondi branches. 200+ cumulative placements.' },
  { year: '2023', event: 'Lithuania and Hungary destinations added. EU study corridor opened.' },
  { year: '2024', event: 'Sylhet branch opened. 500+ total student placements milestone reached.' },
  { year: '2024', event: '40+ official university partnerships across 12 countries.' },
];

const SISTER_CONCERNS = [
  { name: 'Akashbari Holidays', desc: 'Tourism and travel services for Bangladeshi travelers', href: '#' },
  { name: 'Rupkotha Tour', desc: 'Group and corporate travel packages across Asia and Europe', href: '#' },
  { name: 'Rupkotha Eduworld', desc: 'Vocational training and skill development programs', href: '#' },
  { name: 'Pan Pacific Travel', desc: 'International air ticket and hotel booking services', href: '#' },
  { name: 'Cholo Jai Tours', desc: 'Budget tourism and hajj/umrah travel coordination', href: '#' },
  { name: 'AGS Education', desc: 'Language training and test preparation (IELTS, PTE)', href: '#' },
];

export default function AboutPage() {
  return (
    <main>
      {/* Hero */}
      <section className="bg-primary pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-flex items-center gap-2 bg-white/10 rounded-full px-4 py-1.5 text-sm text-white/90 font-medium mb-6">
                Established 2022 · Banani, Dhaka
              </span>
              <h1 className="font-heading text-4xl md:text-5xl font-bold text-white mb-4 leading-tight">
                About Akashbari Global Services
              </h1>
              <p className="text-white/75 text-lg leading-relaxed mb-8">
                {SITE_TAGLINE}. We are Bangladesh&apos;s fastest-growing study-abroad consultancy, with a proven track record of 500+ success stories across 12 countries.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {STAT_NUMBERS.map(stat => (
                <div key={stat.label} className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20 text-center">
                  <p className="font-heading text-4xl font-bold text-accent mb-1">{stat.value}{stat.suffix}</p>
                  <p className="text-white/70 text-sm">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Mission/Vision/Values */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto container-padding">
          <SectionHeader
            eyebrow="Who We Are"
            heading="Our Mission & Values"
            align="center"
          />
          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: Globe,
                title: 'Our Mission',
                color: 'bg-primary/10 text-primary',
                text: 'To democratise international education for Bangladeshi students by providing expert, honest, and genuinely free guidance — regardless of students\' background or financial situation.',
              },
              {
                icon: Award,
                title: 'Our Vision',
                color: 'bg-accent/10 text-accent',
                text: 'To be the most trusted and impactful study-abroad consultancy in Bangladesh, enabling 10,000+ students to study globally by 2030.',
              },
              {
                icon: Users,
                title: 'Our Values',
                color: 'bg-blue-50 text-blue-600',
                text: 'Honesty, transparency, and student-first advice. We only recommend programs that genuinely suit each student — never based on commission alone.',
              },
            ].map(item => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="bg-bg rounded-2xl p-8 border border-border">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-5 ${item.color}`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-heading font-bold text-lg text-gray-900 mb-3">{item.title}</h3>
                  <p className="text-muted text-sm leading-relaxed">{item.text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Milestones */}
      <section className="section-padding bg-bg">
        <div className="max-w-4xl mx-auto container-padding">
          <SectionHeader
            eyebrow="Our Journey"
            heading="AGS Timeline"
            subheading="From a small office in Banani to Bangladesh's leading study-abroad consultancy."
            align="center"
          />
          <ol className="mt-10 relative border-l-2 border-primary/20 ml-4 space-y-8">
            {MILESTONES.map((m, i) => (
              <li key={i} className="pl-8 relative">
                <div className="absolute -left-[17px] top-0 bg-primary text-white text-xs font-bold px-2 py-1 rounded-md">
                  {m.year}
                </div>
                <p className="text-gray-700 pt-0.5">{m.event}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Team */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto container-padding">
          <SectionHeader
            eyebrow="The People Behind AGS"
            heading="Meet Our Team"
            subheading="Expert counsellors who have helped hundreds of students achieve their study-abroad dreams."
            align="center"
          />
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {TEAM.map(member => (
              <TeamCard key={member.name} {...member} />
            ))}
          </div>
        </div>
      </section>

      {/* Why choose AGS */}
      <section className="section-padding bg-bg">
        <div className="max-w-7xl mx-auto container-padding">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <SectionHeader
                eyebrow="Why Choose Us"
                heading="What Sets AGS Apart"
                align="left"
              />
              <ul className="mt-6 space-y-4">
                {[
                  '100% free counselling — paid by university partners, not students',
                  '40+ official university partnerships across 12 countries',
                  'In-house visa team with 85–95% country-specific success rates',
                  'Offices in Banani, Mirpur, Dhanmondi, and Sylhet',
                  'Dedicated pre-departure orientation for every student',
                  'Post-arrival support and alumni community access',
                  'No pressure approach — we recommend what\'s right for you',
                ].map(point => (
                  <li key={point} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">{point}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {OFFICE_LOCATIONS.map(office => (
                <div key={office.id} className="bg-white rounded-xl p-5 border border-border">
                  <div className="w-9 h-9 bg-primary/10 rounded-lg flex items-center justify-center mb-3">
                    <Building2 className="w-4 h-4 text-primary" />
                  </div>
                  <p className="font-semibold text-gray-900 text-sm mb-1">
                    {office.name}
                    {office.isHeadOffice && <span className="text-accent text-xs ml-1">(HQ)</span>}
                  </p>
                  <p className="text-xs text-muted">{office.address}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Sister concerns */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto container-padding">
          <SectionHeader
            eyebrow="The Akashbari Group"
            heading="Our Sister Concerns"
            subheading="AGS is part of the Akashbari Group — a family of businesses serving Bangladeshis across travel, education, and tourism."
            align="center"
          />
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {SISTER_CONCERNS.map(c => (
              <div key={c.name} className="bg-bg rounded-xl p-5 border border-border hover:border-primary/30 transition-all">
                <h4 className="font-heading font-bold text-gray-900 mb-1">{c.name}</h4>
                <p className="text-sm text-muted">{c.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
