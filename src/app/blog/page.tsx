'use client';

import { useState, useMemo } from 'react';
import { BlogCard } from '@/components/blog/BlogCard';
import { BLOG_POSTS } from '@/data/blog-posts';

export default function BlogPage() {
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = useMemo(() => {
    const seen = new Set<string>();
    const list: string[] = [];
    BLOG_POSTS.forEach(p => { if (!seen.has(p.category)) { seen.add(p.category); list.push(p.category); } });
    return ['All', ...list];
  }, []);

  const filtered = useMemo(
    () => activeCategory === 'All' ? BLOG_POSTS : BLOG_POSTS.filter(p => p.category === activeCategory),
    [activeCategory],
  );

  const [featured, ...rest] = filtered;

  return (
    <main className="min-h-screen">
      {/* Hero */}
      <section className="bg-primary pt-32 pb-20 text-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="font-heading text-4xl md:text-5xl font-bold text-white mb-4">
            Study Abroad Blog
          </h1>
          <p className="text-white/75 text-lg max-w-2xl mx-auto">
            Guides, tips, and insights for Bangladeshi students planning to study internationally.
          </p>
        </div>
      </section>

      <section className="section-padding bg-bg">
        <div className="max-w-7xl mx-auto container-padding">
          {/* Category filter */}
          <div className="flex flex-wrap gap-2 mb-10 justify-center">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  activeCategory === cat
                    ? 'bg-primary text-white'
                    : 'bg-white border border-border text-gray-600 hover:border-primary/40'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Featured post */}
          {featured && (
            <div className="mb-8">
              <BlogCard post={featured} variant="featured" />
            </div>
          )}

          {/* Rest of posts */}
          {rest.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {rest.map(post => (
                <BlogCard key={post.slug} post={post} variant="grid" />
              ))}
            </div>
          )}

          {filtered.length === 0 && (
            <p className="text-center text-muted py-20">No posts found for this category.</p>
          )}
        </div>
      </section>
    </main>
  );
}
