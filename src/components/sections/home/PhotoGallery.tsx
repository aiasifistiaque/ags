import Link from 'next/link';
import Image from 'next/image';

const PHOTOS = [
  {
    url: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=900&q=80',
    alt: 'Students on campus',
    className: 'md:col-span-2',
    height: 'h-56 md:h-72',
  },
  {
    url: 'https://images.unsplash.com/photo-1571260899304-425eee4c7efc?auto=format&fit=crop&w=600&q=80',
    alt: 'University campus life',
    className: 'md:col-span-1',
    height: 'h-56 md:h-72',
  },
  {
    url: 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=600&q=80',
    alt: 'Modern lecture hall',
    className: 'md:col-span-1',
    height: 'h-56 md:h-72',
  },
  {
    url: 'https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?auto=format&fit=crop&w=600&q=80',
    alt: 'Group of international students',
    className: 'md:col-span-1',
    height: 'h-48 md:h-56',
  },
  {
    url: 'https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?auto=format&fit=crop&w=600&q=80',
    alt: 'Students in library',
    className: 'md:col-span-1',
    height: 'h-48 md:h-56',
  },
  {
    url: 'https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=900&q=80',
    alt: 'University building exterior',
    className: 'md:col-span-2',
    height: 'h-48 md:h-56',
  },
];

export function PhotoGallery() {
  return (
    <section className="py-12 md:py-16 bg-[#F8F7F4]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-8">
          <div>
            <p className="label-tag">Student Life</p>
            <h2 className="section-heading">
              Life Abroad<br />with AGS
            </h2>
          </div>
          <Link href="/success-stories" className="hidden md:inline-flex text-sm text-stone-600 font-semibold hover:text-stone-900">
            Success Stories →
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5">
          {PHOTOS.map((photo, i) => (
            <div
              key={i}
              className={`relative rounded-xl overflow-hidden ${photo.height} ${photo.className}`}
            >
              <Image
                src={photo.url}
                alt={photo.alt}
                fill
                sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
                className="object-cover"
                unoptimized
              />
            </div>
          ))}
        </div>

        <div className="mt-5 md:hidden">
          <Link href="/success-stories" className="text-sm text-stone-600 font-semibold hover:text-stone-900">
            Success Stories →
          </Link>
        </div>
      </div>
    </section>
  );
}
