import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Privacy Policy' };

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 pt-32 pb-20">
        <h1 className="font-heading text-4xl font-bold text-gray-900 mb-8">Privacy Policy</h1>
        <div className="prose prose-sm sm:prose max-w-none prose-headings:font-heading prose-headings:font-bold prose-h2:text-primary text-gray-700">
          <p><strong>Last updated:</strong> January 2025</p>
          <h2>1. Information We Collect</h2>
          <p>Akashbari Global Services collects information you provide directly to us when you submit a contact form, application form, or use our University Finder tool. This includes name, email address, phone number, and academic information.</p>
          <h2>2. How We Use Your Information</h2>
          <p>We use your information to provide counselling services, communicate with you about your application, and send you relevant updates about study opportunities. We do not sell your data to third parties.</p>
          <h2>3. Data Sharing</h2>
          <p>We may share your information with our partner universities solely for the purpose of processing your application, and only with your explicit consent.</p>
          <h2>4. Data Security</h2>
          <p>We implement appropriate technical and organisational measures to protect your personal data against unauthorised access or disclosure.</p>
          <h2>5. Contact</h2>
          <p>For privacy-related enquiries, contact us at akashbariglobalservices@gmail.com or visit our Banani head office.</p>
        </div>
      </div>
    </main>
  );
}
