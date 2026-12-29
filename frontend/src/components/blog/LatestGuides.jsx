import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import BlogCard from './BlogCard';
import { blogPosts } from '../../data/blogPosts';

export default function LatestGuides() {
  const guides = blogPosts.slice(0, 3);
  if (!guides.length) return null;
  return (
    <section className="blog-shell pt-8" aria-labelledby="latest-travel-guides">
      <div className="mb-6 flex flex-wrap items-baseline justify-between gap-4">
        <h2 id="latest-travel-guides" className="font-playfair text-3xl font-bold text-maroon-950">Latest Travel Guides</h2>
        <Link className="blog-text-link text-sm font-semibold" to="/blog">All travel guides <ArrowUpRight size={16} aria-hidden="true" /></Link>
      </div>
      <div className="blog-grid">{guides.map((post) => <BlogCard key={post.slug} post={post} heading="h3" />)}</div>
    </section>
  );
}
