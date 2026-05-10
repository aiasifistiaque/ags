import { UNIVERSITIES } from '@/data/universities';

export function AffiliationsMarquee() {
  const partners = UNIVERSITIES.filter(u => u.isPartner);
  const allUnis = UNIVERSITIES.slice(0, 16);

  // Duplicate for seamless loop
  const row1 = [...partners, ...allUnis.slice(0, 8)];
  const row2 = [...allUnis.slice(8, 16), ...partners];

  return (
    <section className="py-14 bg-white overflow-hidden border-y border-border">
      <div className="max-w-7xl mx-auto container-padding mb-8">
        <p className="text-center text-muted text-sm font-medium uppercase tracking-widest">
          Our 40+ University Partners
        </p>
      </div>

      {/* Row 1 — scrolls left */}
      <div className="flex gap-6 mb-4 group">
        <div className="flex gap-6 animate-marquee group-hover:[animation-play-state:paused]" style={{ minWidth: 'max-content' }}>
          {[...row1, ...row1].map((uni, i) => (
            <div
              key={`r1-${i}`}
              className="flex items-center gap-3 bg-gray-50 rounded-xl px-5 py-3 border border-border whitespace-nowrap flex-shrink-0"
            >
              <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center text-primary font-bold text-sm flex-shrink-0">
                {uni.name[0]}
              </div>
              <span className="text-sm font-medium text-gray-700">{uni.name}</span>
              <span className="text-xs text-muted">{uni.country}</span>
              {uni.isPartner && (
                <span className="text-xs bg-accent/15 text-accent-dark rounded-full px-2 py-0.5 font-medium">Partner</span>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Row 2 — scrolls right */}
      <div className="flex gap-6 group">
        <div className="flex gap-6 animate-marquee-reverse group-hover:[animation-play-state:paused]" style={{ minWidth: 'max-content' }}>
          {[...row2, ...row2].map((uni, i) => (
            <div
              key={`r2-${i}`}
              className="flex items-center gap-3 bg-gray-50 rounded-xl px-5 py-3 border border-border whitespace-nowrap flex-shrink-0"
            >
              <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center text-primary font-bold text-sm flex-shrink-0">
                {uni.name[0]}
              </div>
              <span className="text-sm font-medium text-gray-700">{uni.name}</span>
              <span className="text-xs text-muted">{uni.country}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
