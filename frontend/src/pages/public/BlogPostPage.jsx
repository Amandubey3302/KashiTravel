import React from 'react';
import { ArrowLeft, ArrowRight, BookOpen, ExternalLink } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import PageSeo from '../../components/common/PageSeo';
import { getBlogPost } from '../../data/blogPosts';
import { getBlogPostSeo } from '../../seo';

const missingPostSeo = {
  title: 'Article Not Found | Kashi Travel Blog',
  description: 'This article is unavailable. Browse current Kashi and Varanasi travel guides.',
  robots: 'noindex, follow',
};

function formatDate(date) {
  return new Intl.DateTimeFormat('en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(date + 'T00:00:00Z'));
}

export default function BlogPostPage() {
  const { slug } = useParams();
  const post = getBlogPost(slug);

  if (!post) {
    return (
      <div className="min-h-[60vh] bg-[#FAF7F2] px-4 py-20">
        <PageSeo seo={missingPostSeo} />
        <div className="mx-auto max-w-2xl rounded-3xl border border-gold-200 bg-white p-8 text-center shadow-sm">
          <BookOpen className="mx-auto h-10 w-10 text-gold-600" aria-hidden="true" />
          <h1 className="mt-4 font-playfair text-3xl font-bold text-maroon-900">Article not found</h1>
          <p className="mt-3 text-stone-600">This article may have moved. Browse the latest Kashi and Varanasi travel guides.</p>
          <Link to="/blog" className="mt-6 inline-flex items-center gap-2 rounded-xl bg-maroon-800 px-5 py-3 text-sm font-semibold text-gold-200">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to the travel blog
          </Link>
        </div>
      </div>
    );
  }

  const relatedPosts = post.relatedSlugs
    .map((relatedSlug) => getBlogPost(relatedSlug))
    .filter(Boolean);

  return (
    <article className="min-h-screen bg-[#FAF7F2] pb-16">
      <PageSeo seo={getBlogPostSeo(post)} />

      <header className="bg-gradient-to-r from-maroon-950 via-maroon-900 to-maroon-950 text-cream-100">
        <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-8 text-sm text-stone-300">
            <ol className="flex flex-wrap items-center gap-2">
              <li><Link className="hover:text-gold-300" to="/">Home</Link></li>
              <li aria-hidden="true">/</li>
              <li><Link className="hover:text-gold-300" to="/blog">Travel blog</Link></li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-gold-300">{post.category}</li>
            </ol>
          </nav>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-300">{post.category}</p>
          <h1 className="mt-3 font-playfair text-3xl font-bold leading-tight text-white sm:text-5xl">{post.title}</h1>
          <p className="mt-5 max-w-3xl text-base leading-relaxed text-stone-200">{post.intro}</p>
          <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-stone-300">
            <span>By Make You Kashi Trip</span>
            <span aria-hidden="true">|</span>
            <time dateTime={post.datePublished}>{formatDate(post.datePublished)}</time>
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 pt-10 sm:px-6 lg:grid-cols-[minmax(0,1fr)_18rem] lg:px-8">
        <div className="min-w-0">
          <div className="space-y-9">
            {post.sections.map((section) => {
              const sectionId = section.heading.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
              return (
                <section key={section.heading} aria-labelledby={sectionId}>
                  <h2 id={sectionId} className="font-playfair text-2xl font-bold text-maroon-900 sm:text-3xl">
                    {section.heading}
                  </h2>
                  <div className="mt-4 space-y-4 text-base leading-7 text-stone-700">
                    {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                  </div>
                  {section.links.length > 0 && (
                    <ul className="mt-5 flex flex-wrap gap-3">
                      {section.links.map((link) => (
                        <li key={link.href}>
                          <Link to={link.href} className="inline-flex items-center gap-2 rounded-xl border border-gold-300 bg-white px-4 py-2.5 text-sm font-semibold text-maroon-800 transition-colors hover:border-maroon-700 hover:text-maroon-700">
                            {link.label}
                            <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </section>
              );
            })}
          </div>

          <section aria-labelledby="sources-heading" className="mt-12 rounded-2xl border border-gold-200 bg-white p-6 sm:p-8">
            <h2 id="sources-heading" className="font-playfair text-xl font-bold text-maroon-900">Official and reference sources</h2>
            <p className="mt-2 text-sm leading-6 text-stone-600">
              Check these sources for current destination and temple information. Details can change, so verify them again close to your visit.
            </p>
            <ul className="mt-4 space-y-2">
              {post.sources.map((source) => (
                <li key={source.href}>
                  <a href={source.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm font-semibold text-maroon-800 underline decoration-gold-400 underline-offset-4 hover:text-maroon-600">
                    {source.label}
                    <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </section>

          {relatedPosts.length > 0 && (
            <section aria-labelledby="related-heading" className="mt-12">
              <h2 id="related-heading" className="font-playfair text-2xl font-bold text-maroon-900">Related Kashi travel guides</h2>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                {relatedPosts.map((related) => (
                  <Link key={related.slug} to={'/blog/' + related.slug} className="group rounded-2xl border border-gold-200 bg-white p-5 transition-shadow hover:shadow-md">
                    <p className="text-xs font-semibold uppercase tracking-wider text-gold-700">{related.category}</p>
                    <h3 className="mt-2 font-playfair text-lg font-bold text-maroon-900 group-hover:text-maroon-700">{related.title}</h3>
                    <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-maroon-800">
                      Read this guide <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </div>

        <aside className="lg:sticky lg:top-8 lg:self-start">
          <div className="rounded-2xl border border-gold-200 bg-white p-6 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-wider text-gold-700">Planning your journey?</p>
            <h2 className="mt-2 font-playfair text-xl font-bold text-maroon-900">Compare the details before you book</h2>
            <p className="mt-3 text-sm leading-6 text-stone-600">Check available routes, durations, listed inclusions and booking information on the package pages.</p>
            <Link to="/packages" className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-maroon-800 px-4 py-3 text-sm font-semibold text-gold-200 hover:bg-maroon-900">
              Browse yatra packages <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link to="/contact" className="mt-3 inline-flex w-full items-center justify-center rounded-xl border border-maroon-800 px-4 py-3 text-sm font-semibold text-maroon-800 hover:bg-cream-100">
              Ask about your travel plan
            </Link>
          </div>
        </aside>
      </div>

      <div className="mx-auto mt-12 max-w-7xl px-4 sm:px-6 lg:px-8">
        <Link to="/blog" className="inline-flex items-center gap-2 text-sm font-semibold text-maroon-800 hover:text-maroon-600">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          All Kashi travel guides
        </Link>
      </div>
    </article>
  );
}
