import { Star } from 'lucide-react';
import type { Testimonial } from '@/types/testimonial';

interface SuccessStoryCardProps {
  testimonial: Testimonial;
}

export function SuccessStoryCard({ testimonial }: SuccessStoryCardProps) {
  return (
    <div className="bg-white rounded-2xl border border-border overflow-hidden hover:shadow-md transition-all group">
      {/* Country accent top bar */}
      <div className="h-1.5 bg-primary" />

      <div className="p-6">
        {/* Stars */}
        <div className="flex items-center gap-0.5 mb-4">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              className={`w-4 h-4 ${i < testimonial.rating ? 'fill-accent text-accent' : 'text-gray-200 fill-gray-200'}`}
            />
          ))}
        </div>

        {/* Quote */}
        <blockquote className="text-gray-700 text-sm leading-relaxed mb-5 italic">
          &ldquo;{testimonial.quote}&rdquo;
        </blockquote>

        {/* Divider */}
        <div className="border-t border-border pt-4">
          <div className="flex items-center gap-3">
            {/* Avatar */}
            <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-white text-sm font-bold flex-shrink-0">
              {testimonial.name.charAt(0)}
            </div>
            <div className="min-w-0">
              <p className="font-semibold text-gray-900 text-sm truncate">{testimonial.name}</p>
              <p className="text-xs text-muted truncate">{testimonial.course}</p>
            </div>
          </div>

          {/* University + Country */}
          <div className="mt-3 flex items-center justify-between">
            <div>
              <p className="text-xs font-medium text-primary">{testimonial.university}</p>
              <p className="text-xs text-muted">{testimonial.country} · {testimonial.year}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
