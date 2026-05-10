import Link from 'next/link';
import { Clock, User } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { BlogPost } from '@/types/blog';

interface BlogCardProps {
  post: BlogPost;
  variant?: 'grid' | 'featured' | 'list';
}

export function BlogCard({ post, variant = 'grid' }: BlogCardProps) {
  if (variant === 'featured') {
    return (
      <Link
        href={`/blog/${post.slug}`}
        className="block bg-white rounded-2xl overflow-hidden border border-border hover:shadow-lg transition-all group"
      >
        <div
          className="h-64 relative"
          style={{
            backgroundImage: `linear-gradient(to bottom, transparent 40%, rgba(10,92,54,0.85)), url(${post.coverImage})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        >
          <div className="absolute bottom-0 left-0 right-0 p-6">
            <span className="inline-block bg-accent text-white text-xs font-bold px-2.5 py-1 rounded-full mb-3">
              {post.category}
            </span>
            <h2 className="font-heading font-bold text-xl text-white leading-tight group-hover:underline">
              {post.title}
            </h2>
          </div>
        </div>
        <div className="p-5">
          <p className="text-muted text-sm leading-relaxed mb-4 line-clamp-2">{post.excerpt}</p>
          <div className="flex items-center gap-4 text-xs text-muted">
            <span className="flex items-center gap-1"><User className="w-3 h-3" />{post.author}</span>
            <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{post.readingTime} min read</span>
            <span>{new Date(post.publishedAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
          </div>
        </div>
      </Link>
    );
  }

  if (variant === 'list') {
    return (
      <Link
        href={`/blog/${post.slug}`}
        className="flex gap-4 bg-white rounded-xl border border-border p-4 hover:border-primary/30 hover:shadow-md transition-all group"
      >
        <div
          className="w-24 h-20 rounded-lg flex-shrink-0"
          style={{
            backgroundImage: `url(${post.coverImage})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
        <div className="min-w-0">
          <span className="text-xs font-medium text-accent">{post.category}</span>
          <h3 className="font-semibold text-gray-900 text-sm leading-tight mt-0.5 mb-1 line-clamp-2 group-hover:text-primary transition-colors">
            {post.title}
          </h3>
          <div className="flex items-center gap-2 text-xs text-muted">
            <Clock className="w-3 h-3" />
            <span>{post.readingTime} min</span>
            <span>{new Date(post.publishedAt).toLocaleDateString('en-GB', { month: 'short', year: 'numeric' })}</span>
          </div>
        </div>
      </Link>
    );
  }

  // grid variant
  return (
    <Link
      href={`/blog/${post.slug}`}
      className={cn(
        'block bg-white rounded-2xl overflow-hidden border border-border hover:shadow-md hover:border-primary/30 transition-all group'
      )}
    >
      <div
        className="h-44 relative"
        style={{
          backgroundImage: `url(${post.coverImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute top-3 left-3">
          <span className="bg-white text-primary text-xs font-bold px-2.5 py-1 rounded-full">
            {post.category}
          </span>
        </div>
      </div>
      <div className="p-5">
        <h3 className="font-heading font-bold text-gray-900 text-base leading-tight mb-2 group-hover:text-primary transition-colors line-clamp-2">
          {post.title}
        </h3>
        <p className="text-sm text-muted line-clamp-2 mb-4">{post.excerpt}</p>
        <div className="flex items-center justify-between text-xs text-muted">
          <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{post.readingTime} min read</span>
          <span>{new Date(post.publishedAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })}</span>
        </div>
      </div>
    </Link>
  );
}
