'use client';

import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useSearchParams } from 'next/navigation';
import { CheckCircle2 } from 'lucide-react';
import { applySchema, type ApplyFormData } from '@/lib/validations';
import { Button } from '@/components/ui/Button';
import { COUNTRIES } from '@/data/countries';
import { UNIVERSITIES } from '@/data/universities';
import { WHATSAPP_URL } from '@/lib/constants';

const INTAKES = ['January 2025', 'March 2025', 'July 2025', 'September 2025', 'January 2026', 'September 2026'];
const IELTS_OPTIONS = ['Not taken yet', '4.5', '5.0', '5.5', '6.0', '6.5', '7.0', '7.5+'];

export function ApplyForm() {
  const searchParams = useSearchParams();
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');
  const [selectedCountry, setSelectedCountry] = useState('');

  const { register, handleSubmit, setValue, watch, formState: { errors } } = useForm<ApplyFormData>({
    resolver: zodResolver(applySchema),
    defaultValues: {
      studyLevel: 'Bachelor',
    },
  });

  const watchCountry = watch('countryOfInterest');

  useEffect(() => {
    const uniSlug = searchParams.get('university');
    const countrySlug = searchParams.get('country');
    if (uniSlug) {
      const uni = UNIVERSITIES.find(u => u.slug === uniSlug);
      if (uni) setValue('universityOfInterest', uni.name);
    }
    if (countrySlug) {
      const country = COUNTRIES.find(c => c.slug === countrySlug);
      if (country) {
        setValue('countryOfInterest', country.name);
        setSelectedCountry(country.name);
      }
    }
  }, [searchParams, setValue]);

  useEffect(() => {
    setSelectedCountry(watchCountry || '');
  }, [watchCountry]);

  const filteredUniversities = selectedCountry
    ? UNIVERSITIES.filter(u => u.country === selectedCountry)
    : UNIVERSITIES;

  const onSubmit = async (data: ApplyFormData) => {
    setStatus('submitting');
    try {
      const res = await fetch('/api/apply', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error('Server error');
      setStatus('success');
    } catch {
      setStatus('error');
      setErrorMsg('Submission failed. Please contact us via WhatsApp.');
    }
  };

  if (status === 'success') {
    return (
      <div className="bg-green-50 border border-green-200 rounded-2xl p-10 text-center">
        <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
          <CheckCircle2 className="w-8 h-8 text-primary" />
        </div>
        <h3 className="font-heading font-bold text-2xl text-gray-900 mb-3">Application Received!</h3>
        <p className="text-muted mb-6">
          Thank you! Our counsellor will contact you within 24 hours to discuss your study plans and next steps.
        </p>
        <div className="bg-white rounded-xl p-5 border border-border text-left mb-6">
          <h4 className="font-semibold text-gray-900 mb-3">What happens next?</h4>
          <ul className="space-y-2">
            {[
              'Counsellor reviews your profile (within a few hours)',
              'You receive a call or WhatsApp message within 24 hours',
              'We shortlist 3-5 universities matching your profile',
              'Application process begins — guided step by step by AGS',
            ].map((step, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
                <CheckCircle2 className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                {step}
              </li>
            ))}
          </ul>
        </div>
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-white font-semibold rounded-xl hover:bg-primary-hover transition-colors"
        >
          Chat on WhatsApp
        </a>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6" noValidate>
      {/* Personal Details */}
      <div>
        <h3 className="font-heading font-bold text-base text-gray-900 mb-4 pb-2 border-b border-border">
          Personal Details
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">First Name *</label>
            <input {...register('firstName')} className="w-full rounded-xl border border-border px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary" placeholder="First name" />
            {errors.firstName && <p className="text-red-600 text-xs mt-1">{errors.firstName.message}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Last Name *</label>
            <input {...register('lastName')} className="w-full rounded-xl border border-border px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary" placeholder="Last name" />
            {errors.lastName && <p className="text-red-600 text-xs mt-1">{errors.lastName.message}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email Address *</label>
            <input {...register('email')} type="email" className="w-full rounded-xl border border-border px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary" placeholder="your@email.com" />
            {errors.email && <p className="text-red-600 text-xs mt-1">{errors.email.message}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number *</label>
            <input {...register('phone')} type="tel" className="w-full rounded-xl border border-border px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary" placeholder="+880 1XXX XXXXXX" />
            {errors.phone && <p className="text-red-600 text-xs mt-1">{errors.phone.message}</p>}
          </div>
        </div>
      </div>

      {/* Study Preferences */}
      <div>
        <h3 className="font-heading font-bold text-base text-gray-900 mb-4 pb-2 border-b border-border">
          Study Preferences
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Destination Country *</label>
            <select {...register('countryOfInterest')} className="w-full rounded-xl border border-border px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary bg-white">
              <option value="">Select country</option>
              {COUNTRIES.map(c => <option key={c.slug} value={c.name}>{c.flagEmoji} {c.name}</option>)}
            </select>
            {errors.countryOfInterest && <p className="text-red-600 text-xs mt-1">{errors.countryOfInterest.message}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">University of Interest</label>
            <select {...register('universityOfInterest')} className="w-full rounded-xl border border-border px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary bg-white">
              <option value="">Any / Let AGS decide</option>
              {filteredUniversities.map(u => <option key={u.slug} value={u.name}>{u.name}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Study Level *</label>
            <select {...register('studyLevel')} className="w-full rounded-xl border border-border px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary bg-white">
              <option value="Bachelor">Bachelor&apos;s Degree</option>
              <option value="Master">Master&apos;s Degree</option>
              <option value="PhD">PhD / Doctorate</option>
              <option value="Foundation">Foundation Program</option>
              <option value="Diploma">Diploma</option>
            </select>
            {errors.studyLevel && <p className="text-red-600 text-xs mt-1">{errors.studyLevel.message}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Preferred Intake *</label>
            <select {...register('preferredIntake')} className="w-full rounded-xl border border-border px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary bg-white">
              <option value="">Select intake</option>
              {INTAKES.map(i => <option key={i} value={i}>{i}</option>)}
            </select>
            {errors.preferredIntake && <p className="text-red-600 text-xs mt-1">{errors.preferredIntake.message}</p>}
          </div>
        </div>
      </div>

      {/* Academic Background */}
      <div>
        <h3 className="font-heading font-bold text-base text-gray-900 mb-4 pb-2 border-b border-border">
          Academic Background
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="sm:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-1">Highest Qualification *</label>
            <input {...register('currentQualification')} className="w-full rounded-xl border border-border px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary" placeholder="e.g. HSC (2024), BSc Engineering (2023)" />
            {errors.currentQualification && <p className="text-red-600 text-xs mt-1">{errors.currentQualification.message}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">IELTS Score</label>
            <select {...register('ieltsScore')} className="w-full rounded-xl border border-border px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary bg-white">
              <option value="">Select score</option>
              {IELTS_OPTIONS.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>
        </div>
      </div>

      {/* Notes */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Additional Notes</label>
        <textarea {...register('message')} rows={4} className="w-full rounded-xl border border-border px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary resize-none" placeholder="Any specific requirements, questions, or information you'd like us to know..." />
      </div>

      {status === 'error' && (
        <p className="text-red-600 text-sm bg-red-50 rounded-xl p-3">{errorMsg}</p>
      )}

      <Button
        type="submit"
        variant="accent"
        size="lg"
        isLoading={status === 'submitting'}
        className="w-full"
      >
        {status === 'submitting' ? 'Submitting...' : 'Submit Application'}
      </Button>

      <p className="text-xs text-muted text-center">
        By submitting, you agree to be contacted by AGS counsellors. We never share your data with third parties.
      </p>
    </form>
  );
}
