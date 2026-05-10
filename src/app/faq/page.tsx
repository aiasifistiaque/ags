'use client';

import { useState, useMemo } from 'react';
import { Search } from 'lucide-react';
import { Accordion } from '@/components/ui/Accordion';
import { FAQ_CATEGORIES } from '@/data/faq';

export default function FAQPage() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const allItems = useMemo(
    () => FAQ_CATEGORIES.flatMap(cat => cat.items),
    [],
  );

  const displayedItems = useMemo(() => {
    let items = activeCategory === 'all'
      ? allItems
      : FAQ_CATEGORIES.find(c => c.id === activeCategory)?.items ?? [];

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      items = items.filter(
        item => item.question.toLowerCase().includes(q) || item.answer.toLowerCase().includes(q),
      );
    }
    return items;
  }, [activeCategory, searchQuery, allItems]);

  return (
    <main className="min-h-screen">
      {/* Hero */}
      <section className="bg-primary pt-32 pb-20">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h1 className="font-heading text-4xl md:text-5xl font-bold text-white mb-4">
            Frequently Asked Questions
          </h1>
          <p className="text-white/75 text-lg mb-8">
            Everything you need to know about studying abroad with AGS.
          </p>
          {/* Search */}
          <div className="relative max-w-xl mx-auto">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted" />
            <input
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              type="text"
              placeholder="Search questions..."
              className="w-full pl-12 pr-4 py-3.5 rounded-xl text-gray-900 text-sm focus:outline-none focus:ring-2 focus:ring-accent"
            />
          </div>
        </div>
      </section>

      <section className="section-padding bg-bg">
        <div className="max-w-4xl mx-auto container-padding">
          {/* Category tabs */}
          <div className="flex flex-wrap gap-2 mb-8 justify-center">
            <button
              onClick={() => setActiveCategory('all')}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                activeCategory === 'all'
                  ? 'bg-primary text-white'
                  : 'bg-white border border-border text-gray-600 hover:border-primary/40'
              }`}
            >
              All ({allItems.length})
            </button>
            {FAQ_CATEGORIES.map(cat => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  activeCategory === cat.id
                    ? 'bg-primary text-white'
                    : 'bg-white border border-border text-gray-600 hover:border-primary/40'
                }`}
              >
                {cat.label} ({cat.items.length})
              </button>
            ))}
          </div>

          {/* Results count */}
          <p className="text-sm text-muted text-center mb-6">
            {displayedItems.length} question{displayedItems.length !== 1 ? 's' : ''}
            {searchQuery && ` matching "${searchQuery}"`}
          </p>

          {/* Accordion */}
          {displayedItems.length > 0 ? (
            <Accordion items={displayedItems} allowMultiple />
          ) : (
            <div className="text-center py-12">
              <p className="text-muted">No questions found. Try a different search or category.</p>
            </div>
          )}

          {/* Still have questions */}
          <div className="mt-12 bg-primary rounded-2xl p-8 text-center">
            <h3 className="font-heading font-bold text-xl text-white mb-2">
              Still have questions?
            </h3>
            <p className="text-white/70 mb-5">
              Our counsellors are happy to answer any question — no matter how specific.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <a href="/contact" className="px-6 py-2.5 bg-white text-primary font-semibold rounded-xl hover:bg-gray-50 transition-colors text-sm">
                Send a Message
              </a>
              <a href="https://wa.me/8801701294451" target="_blank" rel="noopener noreferrer" className="px-6 py-2.5 border-2 border-white text-white font-semibold rounded-xl hover:bg-white/10 transition-colors text-sm">
                WhatsApp Us
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
