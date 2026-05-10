'use client';

import { useState } from 'react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';

const GALLERY_ITEMS = [
  { name: 'Rafiqul Islam', country: 'Malaysia 🇲🇾', label: 'Computer Science', color: 'from-blue-400 to-primary' },
  { name: 'Tasneem Akhter', country: 'Cyprus 🇨🇾', label: 'LLB Law', color: 'from-purple-400 to-pink-500', span: true },
  { name: 'Arif Hossain', country: 'UK 🇬🇧', label: 'International Business', color: 'from-primary to-green-400' },
  { name: 'Nusrat Jahan', country: 'Malaysia 🇲🇾', label: 'BBA', color: 'from-amber-400 to-orange-500' },
  { name: 'Sabbir Rahman', country: 'Canada 🇨🇦', label: 'Software Development', color: 'from-red-400 to-rose-500', span: true },
  { name: 'Fahmida Begum', country: 'Australia 🇦🇺', label: 'Data Analytics', color: 'from-cyan-400 to-blue-500' },
  { name: 'Imran Hasan', country: 'Lithuania 🇱🇹', label: 'International Business', color: 'from-green-400 to-teal-500' },
  { name: 'Riya Chakraborty', country: 'Cyprus 🇨🇾', label: 'Computer Science', color: 'from-violet-400 to-purple-500' },
  { name: 'Mizanur Rahman', country: 'UK 🇬🇧', label: 'MSc Finance', color: 'from-primary to-cyan-500', span: true },
  { name: 'Sumaya Khanam', country: 'Australia 🇦🇺', label: 'Nursing', color: 'from-pink-400 to-rose-400' },
];

interface GalleryItem {
  name: string;
  country: string;
  label: string;
  color: string;
  span?: boolean;
}

export function SuccessGallery() {
  const [selected, setSelected] = useState<GalleryItem | null>(null);

  return (
    <section className="section-padding bg-bg">
      <div className="max-w-7xl mx-auto container-padding">
        <SectionHeader
          eyebrow="Success Stories"
          heading="500+ Students Who Made It"
          subheading="Join hundreds of Bangladeshi students who've achieved their study-abroad dreams with AGS."
          className="mb-12"
        />

        {/* Masonry Grid */}
        <div className="columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4">
          {GALLERY_ITEMS.map((item, i) => (
            <div
              key={i}
              className={`break-inside-avoid rounded-2xl overflow-hidden cursor-pointer group relative ${item.span ? 'row-span-2' : ''}`}
              onClick={() => setSelected(item)}
            >
              <div
                className={`bg-gradient-to-br ${item.color} ${item.span ? 'h-48' : 'h-36'} flex items-end p-4`}
              >
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300" />
                <div className="relative z-10 translate-y-2 group-hover:translate-y-0 transition-transform">
                  <p className="text-white font-bold text-sm">{item.name}</p>
                  <p className="text-white/80 text-xs">{item.label} · {item.country}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <Button href="/success-stories" variant="secondary" size="lg">
            Read All Success Stories
          </Button>
        </div>
      </div>

      {/* Lightbox */}
      <Modal isOpen={!!selected} onClose={() => setSelected(null)} title={selected?.name}>
        {selected && (
          <div className="text-center">
            <div className={`w-24 h-24 rounded-full bg-gradient-to-br ${selected.color} flex items-center justify-center text-white font-bold text-3xl mx-auto mb-4`}>
              {selected.name[0]}
            </div>
            <h3 className="font-heading font-bold text-xl text-gray-900 mb-1">{selected.name}</h3>
            <p className="text-primary font-medium mb-1">{selected.label}</p>
            <p className="text-muted">{selected.country}</p>
          </div>
        )}
      </Modal>
    </section>
  );
}
