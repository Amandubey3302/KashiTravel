import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { getBlogImage } from '../../data/blogImages';

const dateFormat = new Intl.DateTimeFormat('en-IN', { dateStyle: 'medium', timeZone: 'UTC' });
export const formatBlogDate = (date) => dateFormat.format(new Date(date + 'T00:00:00Z'));
export const readingTime = (post) => Math.max(1, Math.ceil(post.wordCount / 225));

export function BlogImage({ post, priority = false, sizes = '(min-width: 1024px) 400px, 100vw', className }) {
  return <img {...getBlogImage(post)} sizes={sizes} loading={priority ? 'eager' : 'lazy'}
    fetchpriority={priority ? 'high' : undefined} decoding="async" className={className} />;
}

export default function BlogCard({ post, featured = false, heading: Heading = 'h2' }) {
  return (
    <article className={featured ? 'blog-feature' : 'blog-card'}>
      <Link to={'/blog/' + post.slug} className="blog-card-link">
        <BlogImage post={post} priority={featured} sizes={featured ? '(min-width: 900px) 680px, 100vw' : undefined} />
        <div className="blog-card-copy">
          <p className="blog-category">{post.category}</p>
          <Heading className="font-playfair text-xl font-bold text-maroon-950 sm:text-2xl">{post.title}</Heading>
          <p className="text-sm leading-relaxed text-stone-700">{post.excerpt}</p>
          <div className="blog-card-meta">
            <time dateTime={post.datePublished}>{formatBlogDate(post.datePublished)}</time>
            <span>{readingTime(post)} min read</span>
            <ArrowUpRight size={17} aria-hidden="true" />
          </div>
        </div>
      </Link>
    </article>
  );
}
