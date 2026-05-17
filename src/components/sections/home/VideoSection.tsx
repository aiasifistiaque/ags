const VIDEO_ID = 'dQw4w9WgXcQ';

export function VideoSection() {
  return (
    <section className="py-12 md:py-16 bg-stone-900">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <p className="text-accent font-semibold text-xs uppercase tracking-[0.15em] mb-3">Watch Our Story</p>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-white mb-4 leading-tight">
            See How AGS Changes Lives
          </h2>
          <p className="text-stone-400 text-base max-w-xl mx-auto">
            Hear directly from students who trusted AGS with their study abroad journey — and succeeded.
          </p>
        </div>

        {/* Video embed */}
        <div className="relative rounded-2xl overflow-hidden bg-black" style={{ paddingBottom: '56.25%' }}>
          <iframe
            className="absolute inset-0 w-full h-full"
            src={`https://www.youtube.com/embed/${VIDEO_ID}?rel=0&modestbranding=1`}
            title="AGS Student Success Stories"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            loading="lazy"
          />
        </div>

        {/* Below video CTA */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4 text-center">
          <p className="text-stone-400 text-sm">
            Ready to write your own success story?
          </p>
          <a
            href="/apply"
            className="inline-flex items-center gap-2 bg-accent text-white font-semibold text-sm px-6 py-2.5 rounded-lg hover:bg-accent-dark"
          >
            Book Free Consultation
          </a>
        </div>
      </div>
    </section>
  );
}
