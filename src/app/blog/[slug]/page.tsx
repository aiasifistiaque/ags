import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { Clock, User, Tag, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { BlogCard } from '@/components/blog/BlogCard';
import { Button } from '@/components/ui/Button';
import { BLOG_POSTS } from '@/data/blog-posts';
import { WHATSAPP_URL } from '@/lib/constants';

interface PageProps {
  params: { slug: string };
}

export async function generateStaticParams() {
  return BLOG_POSTS.map(p => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const post = BLOG_POSTS.find(p => p.slug === params.slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      images: [{ url: post.coverImage, width: 800, height: 600 }],
    },
  };
}

export default function BlogPostPage({ params }: PageProps) {
  const post = BLOG_POSTS.find(p => p.slug === params.slug);
  if (!post) notFound();

  const related = BLOG_POSTS.filter(p => p.category === post.category && p.slug !== post.slug).slice(0, 3);

  return (
    <main className="min-h-screen">
      {/* Hero / Cover */}
      <div
        className="h-80 relative"
        style={{
          backgroundImage: `linear-gradient(to bottom, rgba(0,0,0,0.2), rgba(10,92,54,0.7)), url(${post.coverImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 flex items-end">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-10 pt-32 w-full">
            <Link href="/blog" className="inline-flex items-center gap-1.5 text-white/80 hover:text-white text-sm mb-4 transition-colors">
              <ArrowLeft className="w-4 h-4" />
              Back to Blog
            </Link>
            <span className="inline-block bg-accent text-white text-xs font-bold px-2.5 py-1 rounded-full mb-3">
              {post.category}
            </span>
            <h1 className="font-heading text-3xl md:text-4xl font-bold text-white leading-tight">
              {post.title}
            </h1>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid lg:grid-cols-3 gap-10">
          {/* Main article */}
          <div className="lg:col-span-2">
            {/* Meta */}
            <div className="flex flex-wrap items-center gap-4 text-sm text-muted mb-8 pb-6 border-b border-border">
              <span className="flex items-center gap-1.5"><User className="w-4 h-4" />{post.author}</span>
              <span className="flex items-center gap-1.5"><Clock className="w-4 h-4" />{post.readingTime} min read</span>
              <span>{new Date(post.publishedAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}</span>
            </div>

            {/* Content */}
            <div
              className="prose prose-sm sm:prose max-w-none prose-headings:font-heading prose-headings:font-bold prose-h2:text-xl prose-h2:text-primary prose-a:text-primary prose-strong:text-gray-900"
              dangerouslySetInnerHTML={{ __html: post.content }}
            />

            {/* Tags */}
            <div className="mt-8 pt-6 border-t border-border">
              <p className="text-xs text-muted mb-3 flex items-center gap-1.5"><Tag className="w-3.5 h-3.5" />Tags</p>
              <div className="flex flex-wrap gap-2">
                {post.tags.map(tag => (
                  <span key={tag} className="text-xs bg-bg border border-border rounded-full px-3 py-1 text-gray-600">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* CTA block */}
            <div className="mt-10 bg-primary rounded-2xl p-8 text-center">
              <h3 className="font-heading font-bold text-xl text-white mb-2">
                Ready to Start Your Journey?
              </h3>
              <p className="text-white/70 text-sm mb-5">Get free expert guidance from AGS counsellors.</p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <Button href="/apply" variant="accent">Apply Free</Button>
                <Button href={WHATSAPP_URL} variant="outline" target="_blank" rel="noopener noreferrer">WhatsApp Us</Button>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div>
            <div className="sticky top-24">
              <h3 className="font-heading font-bold text-base text-gray-900 mb-4">Related Articles</h3>
              <div className="space-y-3">
                {related.length > 0 ? related.map(p => (
                  <BlogCard key={p.slug} post={p} variant="list" />
                )) : (
                  <p className="text-sm text-muted">No related articles yet.</p>
                )}
              </div>

              <div className="mt-8 bg-primary/5 rounded-xl p-5 border border-primary/15">
                <h4 className="font-semibold text-gray-900 mb-2">Need Help?</h4>
                <p className="text-sm text-muted mb-4">Our counsellors can answer your specific questions for free.</p>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-center px-4 py-2.5 bg-primary text-white text-sm font-semibold rounded-lg hover:bg-primary-hover transition-colors"
                >
                  Chat on WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
