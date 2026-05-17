import type { Metadata } from 'next';
import { Globe, Award, Users, MapPin, Phone, Clock, Heart, Shield, Lightbulb } from 'lucide-react';
import { STAT_NUMBERS, OFFICE_LOCATIONS } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'About Us',
  description:
    'Learn about Akashbari Global Services — Bangladesh\'s trusted study-abroad consultancy established in 2022 with offices across Dhaka and Sylhet.',
};

const TEAM = [
  { name: 'Md. Raihan Islam', title: 'Founder & CEO', initials: 'RI', specializations: ['UK', 'Canada', 'Australia'] },
  { name: 'Sumaiya Akter', title: 'Senior Counsellor', initials: 'SA', specializations: ['Malaysia', 'Cyprus', 'EU'] },
  { name: 'Farid Uddin', title: 'Visa Specialist', initials: 'FU', specializations: ['UK Visa', 'Canada Visa'] },
  { name: 'Taslima Begum', title: 'Admissions Officer', initials: 'TB', specializations: ['Applications', 'SOP'] },
  { name: 'Nahid Hossain', title: 'Branch Manager — Sylhet', initials: 'NH', specializations: ['Lithuania', 'Pre-Departure'] },
  { name: 'Runa Parvin', title: 'Student Support', initials: 'RP', specializations: ['Post-Arrival', 'Alumni'] },
];

const MILESTONES = [
  { year: '2022', event: 'AGS founded in Banani, Dhaka. First 10 students placed in Malaysia.' },
  { year: '2022', event: 'UK and Cyprus partnerships established. 50+ students placed.' },
  { year: '2023', event: 'Mirpur and Dhanmondi branches opened. 200+ cumulative placements.' },
  { year: '2023', event: 'Lithuania and Hungary added — EU study corridor established.' },
  { year: '2024', event: 'Sylhet branch opened. 500+ total student placements milestone reached.' },
  { year: '2024', event: '40+ official university partnerships across 12 countries.' },
];

const VALUES = [
  { icon: Heart, title: 'Student-First', desc: 'Every decision we make is guided by what\'s genuinely best for the student — not what earns us the highest commission.' },
  { icon: Shield, title: 'Transparency', desc: 'No hidden fees, no false promises. We tell you exactly what to expect at every stage of your journey.' },
  { icon: Lightbulb, title: 'Expertise', desc: 'Country-specific specialists — not generalists. Deep knowledge built through thousands of successful cases.' },
];

const SISTER_CONCERNS = [
  { name: 'Akashbari Holidays', desc: 'Tourism and travel services', icon: '✈️' },
  { name: 'Rupkotha Tour', desc: 'Group and corporate travel', icon: '🗺️' },
  { name: 'Rupkotha Eduworld', desc: 'Vocational training programs', icon: '📚' },
  { name: 'Pan Pacific', desc: 'Business consultancy services', icon: '🌏' },
  { name: 'Cholo Jai Tours', desc: 'Budget travel agency', icon: '🧳' },
  { name: 'AGS Education', desc: 'Language training & IELTS prep', icon: '🎓' },
];

export default function AboutPage() {
  return (
    <main>
      {/* Hero */}
      <section className="bg-primary pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-block text-white/50 text-xs font-semibold uppercase tracking-[0.2em] mb-5">
              Established 2022 · Banani, Dhaka
            </span>
            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-5 leading-tight">
              About Akashbari<br />Global Services
            </h1>
            <p className="text-white/65 text-lg leading-relaxed max-w-xl">
              We are Bangladesh&apos;s fastest-growing study-abroad consultancy — with a proven track record of 500+ student placements across 12 countries since 2022.
            </p>
          </div>

          {/* Stat chips */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-12">
            {STAT_NUMBERS.map(stat => (
              <div key={stat.label} className="bg-white/8 border border-white/10 rounded-xl py-5 px-4 text-center">
                <p className="font-heading font-bold text-3xl text-accent mb-1">{stat.value}{stat.suffix}</p>
                <p className="text-white/55 text-xs">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <div>
              <p className="text-primary font-semibold text-xs uppercase tracking-[0.15em] mb-4">Our Story</p>
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-stone-900 leading-tight mb-5">
                Built to Make Quality<br />Education Accessible
              </h2>
              <p className="text-stone-600 leading-relaxed mb-4">
                AGS was founded with a straightforward belief: every ambitious Bangladeshi student deserves honest, expert guidance for studying abroad — regardless of their financial background or social connections.
              </p>
              <p className="text-stone-600 leading-relaxed mb-4">
                What started as a small office in Banani with a handful of university partnerships has grown into Bangladesh&apos;s leading study-abroad consultancy, with 4 offices, 40+ university partnerships, and 500+ student success stories across 12 countries.
              </p>
              <p className="text-stone-600 leading-relaxed">
                Our counsellors are not just advisors — many are former international students themselves who understand exactly what it takes to succeed abroad. This lived experience is at the heart of the genuine guidance we offer.
              </p>
            </div>

            <div className="space-y-4">
              {VALUES.map(({ icon: Icon, title, desc }) => (
                <div key={title} className="flex items-start gap-4 p-5 bg-bg border border-stone-200 rounded-xl">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Icon className="w-4.5 h-4.5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-heading font-bold text-stone-900 text-sm mb-1">{title}</h3>
                    <p className="text-stone-500 text-xs leading-relaxed">{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Mission / Vision */}
      <section className="py-20 md:py-28 bg-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-primary font-semibold text-xs uppercase tracking-[0.15em] mb-3">Who We Are</p>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-stone-900">Mission &amp; Vision</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-5">
            {[
              { icon: Globe, label: 'Our Mission', text: 'To democratise international education for Bangladeshi students by providing expert, honest, and genuinely free guidance — regardless of background or financial situation.' },
              { icon: Award, label: 'Our Vision', text: 'To be the most trusted study-abroad consultancy in Bangladesh, enabling 10,000+ students to study globally by 2030.' },
              { icon: Users, label: 'Our Values', text: 'Honesty, transparency, and student-first advice. We recommend programs that genuinely suit each student — never based on commission alone.' },
            ].map(item => {
              const Icon = item.icon;
              return (
                <div key={item.label} className="bg-white border border-stone-200 rounded-xl p-7">
                  <div className="w-11 h-11 bg-primary/10 rounded-xl flex items-center justify-center mb-5">
                    <Icon className="w-5 h-5 text-primary" />
                  </div>
                  <h3 className="font-heading font-bold text-stone-900 text-base mb-3">{item.label}</h3>
                  <p className="text-stone-500 text-sm leading-relaxed">{item.text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-primary font-semibold text-xs uppercase tracking-[0.15em] mb-3">Our Journey</p>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-stone-900">AGS Timeline</h2>
            <p className="mt-3 text-stone-500 text-sm">From a Banani office to Bangladesh&apos;s leading study-abroad consultancy.</p>
          </div>

          <div className="relative border-l-2 border-stone-200 ml-4 space-y-8">
            {MILESTONES.map((m, i) => (
              <div key={i} className="pl-8 relative">
                <div className="absolute -left-[17px] top-0">
                  <span className="bg-primary text-white text-xs font-bold px-2.5 py-1 rounded-md">{m.year}</span>
                </div>
                <p className="text-stone-700 text-sm leading-relaxed pt-0.5">{m.event}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 md:py-28 bg-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-primary font-semibold text-xs uppercase tracking-[0.15em] mb-3">Our People</p>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-stone-900">The Team Behind AGS</h2>
            <p className="mt-3 text-stone-500 text-sm max-w-lg mx-auto">Experienced counsellors, visa specialists, and student support professionals dedicated to your success.</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {TEAM.map(member => (
              <div key={member.name} className="bg-white border border-stone-200 rounded-xl p-5 text-center">
                <div className="w-14 h-14 rounded-full bg-primary flex items-center justify-center text-white text-lg font-bold mx-auto mb-3">
                  {member.initials}
                </div>
                <p className="font-heading font-bold text-stone-900 text-xs mb-0.5">{member.name}</p>
                <p className="text-stone-400 text-xs mb-3">{member.title}</p>
                <div className="flex flex-wrap gap-1 justify-center">
                  {member.specializations.map(s => (
                    <span key={s} className="text-[10px] bg-primary/8 text-primary px-1.5 py-0.5 rounded font-medium">{s}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Offices */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-primary font-semibold text-xs uppercase tracking-[0.15em] mb-3">4 Locations</p>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-stone-900">Visit Us</h2>
            <p className="mt-3 text-stone-500 text-sm">Free walk-in counselling available Sunday to Thursday at all offices.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            {OFFICE_LOCATIONS.map(office => (
              <div key={office.id} className={`rounded-xl border p-5 ${office.isHeadOffice ? 'border-primary/30 bg-primary/5' : 'border-stone-200 bg-white'}`}>
                {office.isHeadOffice && (
                  <span className="inline-block bg-primary text-white text-xs font-semibold px-2.5 py-0.5 rounded-full mb-3">Head Office</span>
                )}
                <h3 className="font-heading font-bold text-stone-900 text-sm mb-4">{office.name}</h3>
                <div className="space-y-2.5">
                  <div className="flex items-start gap-2">
                    <MapPin className="w-3.5 h-3.5 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-stone-500 text-xs leading-relaxed">{office.address}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone className="w-3.5 h-3.5 text-primary flex-shrink-0" />
                    <a href={`tel:${office.phone.replace(/\s/g, '')}`} className="text-stone-500 text-xs hover:text-primary">{office.phone}</a>
                  </div>
                  <div className="flex items-start gap-2">
                    <Clock className="w-3.5 h-3.5 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-stone-400 text-xs">{office.hours}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sister Concerns */}
      <section className="py-20 md:py-28 bg-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-primary font-semibold text-xs uppercase tracking-[0.15em] mb-3">Our Network</p>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-stone-900">Sister Concerns</h2>
            <p className="mt-3 text-stone-500 text-sm max-w-md mx-auto">AGS is part of the Akashbari group — a family of companies serving Bangladeshi travellers and students.</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {SISTER_CONCERNS.map(c => (
              <div key={c.name} className="bg-white border border-stone-200 rounded-xl p-5 text-center">
                <div className="text-3xl mb-3">{c.icon}</div>
                <p className="font-heading font-bold text-stone-900 text-xs mb-1">{c.name}</p>
                <p className="text-stone-400 text-xs">{c.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-primary text-center">
        <div className="max-w-2xl mx-auto px-4">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Start Your Journey?
          </h2>
          <p className="text-white/60 mb-8 text-sm">
            Book a free consultation with one of our expert counsellors today.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a href="/apply" className="inline-flex items-center justify-center gap-2 bg-accent text-white font-semibold text-sm px-8 py-3.5 rounded-lg hover:bg-accent-dark">
              Book Free Consultation
            </a>
            <a href="/contact" className="inline-flex items-center justify-center gap-2 bg-white/10 text-white font-semibold text-sm px-8 py-3.5 rounded-lg hover:bg-white/20 border border-white/15">
              Contact Us
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
