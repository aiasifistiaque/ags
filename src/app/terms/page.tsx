import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Terms of Service' };

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 pt-32 pb-20">
        <h1 className="font-heading text-4xl font-bold text-gray-900 mb-8">Terms of Service</h1>
        <div className="prose prose-sm sm:prose max-w-none prose-headings:font-heading prose-headings:font-bold prose-h2:text-primary text-gray-700">
          <p><strong>Last updated:</strong> January 2025</p>
          <h2>1. Service Description</h2>
          <p>Akashbari Global Services (AGS) provides study-abroad consultancy services including counselling, university application assistance, visa support, and pre-departure guidance. Our counselling services are provided free of charge to students.</p>
          <h2>2. Use of Our Services</h2>
          <p>By using our services, you agree to provide accurate information. Providing false information may result in visa refusal and termination of our services.</p>
          <h2>3. No Guarantee of Admission or Visa</h2>
          <p>While AGS provides expert guidance, we cannot guarantee university admission or visa approval. Final decisions rest with universities and immigration authorities.</p>
          <h2>4. Fees</h2>
          <p>Counselling services are free. Any fees for specific services will be communicated transparently before they are charged. We never charge hidden fees.</p>
          <h2>5. Limitation of Liability</h2>
          <p>AGS shall not be liable for any visa refusals, university rejections, or any consequential losses arising from use of our services, provided we have acted in good faith.</p>
          <h2>6. Contact</h2>
          <p>For any enquiries regarding these terms, contact akashbariglobalservices@gmail.com.</p>
        </div>
      </div>
    </main>
  );
}
