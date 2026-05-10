import Link from 'next/link';
import Image from 'next/image';

const PHOTOS = [
  {
    url: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800&q=80',
    alt: 'University campus buildings',
    tall: false,
  },
  {
    url: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=800&q=80',
    alt: 'Students studying together in library',
    tall: true,
  },
  {
    url: 'https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?w=800&q=80',
    alt: 'Student life on campus',
    tall: false,
  },
  {
    url: 'https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?w=800&q=80',
    alt: 'Diverse group of students',
    tall: false,
  },
  {
    url: 'https://images.unsplash.com/photo-1519452635265-7b1fbfd1e4e0?w=800&q=80',
    alt: 'Campus architecture and grounds',
    tall: true,
  },
  {
    url: 'https://images.unsplash.com/photo-1562774053-701939374585?w=800&q=80',
    alt: 'University building in Malaysia',
    tall: false,
  },
  {
    url: 'https://images.unsplash.com/photo-1571260899304-425eee4c7efc?w=800&q=80',
    alt: 'Students group on campus',
    tall: false,
  },
  {
    url: 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=800&q=80',
    alt: 'Modern lecture hall',
    tall: false,
  },
];

export function PhotoGallery() {
  return (
    <section className="section-padding bg-white">
      <div className="max-w-7xl mx-auto container-padding">
        {/* Header */}
        <div className="text-center mb-12">
          <span className="inline-block text-accent font-semibold text-sm uppercase tracking-widest mb-3">
            Real Student Experiences
          </span>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Life Abroad with AGS
          </h2>
          <p className="text-muted text-lg max-w-xl mx-auto">
            Glimpses from our students studying across 12 countries
          </p>
        </div>

        {/* Masonry-style grid */}
        <div className="columns-2 md:columns-2 lg:columns-3 gap-4 space-y-4">
          {PHOTOS.map((photo, i) => (
            <div
              key={i}
              className="break-inside-avoid rounded-xl overflow-hidden group"
            >
              <div className={`relative w-full ${photo.tall ? 'h-72' : 'h-48'}`}>
                <Image
                  src={photo.url}
                  alt={photo.alt}
                  fill
                  sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
                  className="object-cover transition-transform duration-300 group-hover:scale-105 group-hover:brightness-105"
                  unoptimized
                />
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <p className="text-muted text-sm mb-3">
            <span className="font-semibold text-gray-900">500+ students</span> studying across{' '}
            <span className="font-semibold text-gray-900">12 countries</span>
          </p>
          <Link
            href="/success-stories"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary text-white font-semibold text-sm hover:bg-primary-hover transition-colors"
          >
            Read Their Stories
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
