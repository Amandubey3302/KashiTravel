import React, { useState } from 'react';
import { Search } from 'lucide-react';
import BlogCard from '../../components/blog/BlogCard';
import { blogPosts } from '../../data/blogPosts';

const categories = [...new Set(blogPosts.map((post) => post.category))].sort();
const featured = blogPosts.find((post) => post.number === 3) ?? blogPosts[0];
const searchable = new Map(blogPosts.map((post) => [post.slug,
  [post.title, post.excerpt, post.category, post.primaryKeyword, ...post.secondaryKeywords].join(' ').toLowerCase(),
]));

export default function BlogPage() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('');
  const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const showFeatured = !category && !terms.length;
  const results = blogPosts.filter((post) =>
    (!showFeatured || post !== featured) && (!category || category === post.category) &&
    terms.every((term) => searchable.get(post.slug).includes(term)));
  const count = results.length + Number(showFeatured && Boolean(featured));
  return (
    <div className="blog-shell">
      <header className="blog-index-head">
        <h1 className="font-playfair text-4xl font-bold text-maroon-950 sm:text-6xl">Varanasi Travel Guides for Kashi and Nearby Pilgrimage Routes</h1>
        <p>Practical guides to Varanasi’s temples and ghats, with travel budgets, family itineraries and routes to Ayodhya and Prayagraj.</p>
      </header>
      {showFeatured && featured && <BlogCard post={featured} featured />}
      <section aria-label="Find travel guides">
        <div className="blog-filters">
          <label>
            Search the blog
            <span className="blog-search"><Search size={19} aria-hidden="true" />
              <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Try Sarnath or boat rides" />
            </span>
          </label>
          <label>
            Category
            <select value={category} onChange={(event) => setCategory(event.target.value)}>
              <option value="">All categories</option>
              {categories.map((name) => <option key={name}>{name}</option>)}
            </select>
          </label>
        </div>
        <p aria-live="polite" className="my-5 text-sm text-stone-600">{count} {count === 1 ? 'guide' : 'guides'}</p>
        {results.length > 0
          ? <div className="blog-grid">{results.map((post) => <BlogCard key={post.slug} post={post} />)}</div>
          : <p>No guides match this search. <button type="button" className="underline" onClick={() => { setQuery(''); setCategory(''); }}>Clear filters</button></p>}
      </section>
    </div>
  );
}
