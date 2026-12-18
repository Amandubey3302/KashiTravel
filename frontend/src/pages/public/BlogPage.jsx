import React from 'react';
import { ArrowRight, BookOpen, Compass, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { blogPosts } from '../../data/blogPosts';

function formatDate(date) {
  return new Intl.DateTimeFormat('en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(date + 'T00:00:00Z'));
}

export default function BlogPage() {
  return (
    <div className="min-h-screen bg-[#FAF7F2] pb-16">
      <header className="bg-gradient-to-r from-maroon-950 via-maroon-900 to-maroon-950 text-cream-100">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-gold-300">
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              <span>Kashi Travel Journal</span>
            </div>
            <h1 className="mt-3 font-playfair text-3xl font-bold tracking-tight text-white sm:text-5xl">
              Kashi Travel Blog &amp; Pilgrimage Guides
            </h1>
            <p className="mt-5 text-base leading-relaxed text-stone-200 sm:text-lg">
              Practical planning guides for Varanasi, Sarnath, Ayodhya, Prayagraj and Kashi-Gaya journeys. Check official sources for changing visitor information, and use each package page for current routes, inclusions and availability.
            </p>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:px-8">
        <section aria-labelledby="latest-guides-heading">
          <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-gold-700">Research-led travel planning</p>
              <h2 id="latest-guides-heading" className="mt-2 font-playfair text-2xl font-bold text-maroon-900 sm:text-3xl">
                Guides for planning your Kashi trip
              </h2>
            </div>
            <span className="rounded-full border border-gold-300 bg-white px-4 py-2 text-sm text-stone-600">
              {blogPosts.length} practical guides
            </span>
          </div>

          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {blogPosts.map((post, index) => (
              <article key={post.slug} className="flex flex-col rounded-2xl border border-gold-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md">
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-gold-700">
                    {index % 2 === 0
                      ? <BookOpen className="h-4 w-4" aria-hidden="true" />
                      : <Compass className="h-4 w-4" aria-hidden="true" />}
                    {post.category}
                  </span>
                  <time className="text-xs text-stone-500" dateTime={post.datePublished}>
                    {formatDate(post.datePublished)}
                  </time>
                </div>
                <h3 className="mt-4 font-playfair text-xl font-bold leading-snug text-maroon-900">
                  <Link to={'/blog/' + post.slug} className="rounded-sm hover:text-maroon-700 focus:outline-none focus:ring-2 focus:ring-gold-500">
                    {post.title}
                  </Link>
                </h3>
                <p className="mt-3 flex-1 text-sm leading-6 text-stone-600">{post.excerpt}</p>
                <Link to={'/blog/' + post.slug} className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-maroon-800 hover:text-maroon-600">
                  Read the planning guide
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>
        </section>

        <section aria-labelledby="plan-next-heading" className="mt-12 grid gap-6 rounded-3xl border border-gold-300 bg-white p-6 shadow-sm sm:p-8 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <h2 id="plan-next-heading" className="font-playfair text-2xl font-bold text-maroon-900">
              Ready to compare an itinerary?
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-stone-600">
              Browse the current package catalogue for route, duration and listed inclusions, or ask the team to clarify travel arrangements for your dates.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link to="/packages" className="inline-flex items-center gap-2 rounded-xl bg-maroon-800 px-5 py-3 text-sm font-semibold text-gold-200 hover:bg-maroon-900">
              Browse packages <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link to="/contact" className="inline-flex items-center rounded-xl border border-maroon-800 px-5 py-3 text-sm font-semibold text-maroon-800 hover:bg-cream-100">
              Contact the team
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
