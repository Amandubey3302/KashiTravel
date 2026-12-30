import React, { lazy, useEffect, useMemo, useState } from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';
import { ArrowUp, ArrowUpRight, MessageCircle } from 'lucide-react';
import PageSeo from '../../components/common/PageSeo';
import BlogCard, { BlogImage, formatBlogDate, readingTime } from '../../components/blog/BlogCard';
import BlogPackageLinks from '../../components/blog/BlogPackageLinks';
import { GhatSearch, TravelChecklist, TripBudget } from '../../components/blog/BlogTools';
import { blogEvent } from '../../lib/blogAnalytics';
import { getBlogWhatsAppUrl } from '../../lib/blogContact';
import { getBlogPost } from '../../data/blogPosts';
import { loadBlogDetails } from '../../data/blogDetails';
import { blogImages } from '../../data/blogImages';
import { getBlogPostSeo, getPageSeo } from '../../seo';

const origin = 'https://makeyoukashitrip.com';
const articleViews = new Map();

export function MissingBlogPost() {
  return (
    <section className="blog-shell py-20 text-center">
      <h1 className="font-playfair text-4xl font-bold text-maroon-950">Travel guide not found</h1>
      <p className="my-5 text-stone-700">Browse our guides to Kashi, Varanasi and nearby pilgrimage cities.</p>
      <Link className="blog-button" to="/blog">Back to the travel blog</Link>
    </section>
  );
}

class BlogArticleLoadBoundary extends React.Component {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error) {
    console.error('Failed to load a travel guide:', error);
  }

  render() {
    if (this.state.failed) {
      return (
        <section className="blog-shell py-20 text-center" role="alert">
          <h1 className="font-playfair text-4xl font-bold text-maroon-950">This travel guide could not be loaded</h1>
          <p className="my-5 text-stone-700">Please return to the travel blog and open the guide again.</p>
          <Link className="blog-button" to="/blog">Back to the travel blog</Link>
        </section>
      );
    }
    return this.props.children;
  }
}

function BlogShare({ post, url }) {
  const [feedback, setFeedback] = useState('');
  return (
    <div className="mt-4 flex flex-wrap items-center gap-3 text-sm">
      <button type="button" className="blog-secondary-button" onClick={async () => {
        try {
          await navigator.clipboard.writeText(url);
          setFeedback('Link copied.');
          blogEvent('blog_share', post.slug, { method: 'copy' });
        } catch {
          setFeedback(url);
        }
      }}>Copy link</button>
      <a className="blog-secondary-button" href={'https://wa.me/?text=' + encodeURIComponent(post.title + ' ' + url)}
        target="_blank" rel="noopener noreferrer" onClick={() => blogEvent('blog_share', post.slug, { method: 'whatsapp' })}>Share on WhatsApp</a>
      <span aria-live="polite" className="break-all">{feedback}</span>
    </div>
  );
}

function ArticleToc({ headings, hasFaqs, resource, expanded = false }) {
  return (
    <details className="blog-toc" open={expanded || undefined}>
      <summary>On this page</summary>
      <ul>
        {headings.map(({ id, label }) => <li key={id}><a href={'#' + id}>{label}</a></li>)}
        {resource === 'budget' && <li><a href="#budget-calculator">Trip budget calculator</a></li>}
        {['temple', 'family', 'senior'].includes(resource) && <li><a href="#travel-checklist">Printable checklist</a></li>}
        {hasFaqs && <li><a href="#faqs">Frequently asked questions</a></li>}
      </ul>
    </details>
  );
}

function ArticlePhoto({ image, priority = false }) {
  const credit = blogImages[image.imageKey]?.credit;
  return (
    <figure className={priority ? undefined : 'mt-8 max-w-sm'}>
      <BlogImage post={image} priority={priority} sizes={priority ? '(min-width: 1200px) 1120px, 100vw' : '(min-width: 420px) 384px, 100vw'}
        className={priority ? 'blog-hero-image' : 'rounded-xl'} />
      {credit && <figcaption className="mt-2 text-xs text-stone-600">
        {credit.caption && credit.caption + ' '}
        Photo by <a className="underline" href={credit.source}>{credit.author}</a> via Wikimedia Commons · <a className="underline" href={credit.license}>CC {credit.label} 4.0</a> · resized{priority && ' and cropped for display'}
      </figcaption>}
    </figure>
  );
}

export function BlogArticle({ post }) {
  const whatsapp = getBlogWhatsAppUrl(post);
  const url = origin + '/blog/' + post.slug;
  const related = post.relatedSlugs.map(getBlogPost).filter(Boolean);
  const { hash } = useLocation();
  // This HTML comes only from repository Markdown rendered with raw HTML disabled.
  const markup = useMemo(() => ({ __html: post.html }), [post.html]);
  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView();
  }, [hash, post.slug]);

  function trackEditorialLink(event) {
    const path = event.target.closest('a')?.getAttribute('href');
    if (path?.startsWith('/packages/')) blogEvent('blog_package_click', post.slug, { package_slug: path.split('/')[2] });
    if (path === '/contact') blogEvent('blog_contact_click', post.slug);
  }

  return (
    <article className="blog-shell blog-article" id="article-top">
      <header className="blog-article-head">
        <nav className="blog-breadcrumb" aria-label="Breadcrumb">
          <Link to="/">Home</Link><span aria-hidden="true">/</span>
          <Link to="/blog">Travel blog</Link><span aria-hidden="true">/</span>
          <span aria-current="page">{post.title}</span>
        </nav>
        <p className="blog-category">{post.category}</p>
        <h1>{post.title}</h1>
        <p className="blog-dek">{post.excerpt}</p>
        <div className="blog-byline">
          <Link to="/about">{post.author}</Link>
          <span>Published <time dateTime={post.datePublished}>{formatBlogDate(post.datePublished)}</time></span>
          <span>Updated <time dateTime={post.dateModified}>{formatBlogDate(post.dateModified)}</time></span>
          <span>{readingTime(post)} min read</span>
        </div>
      </header>
      <ArticlePhoto image={post} priority />
      <div className="blog-article-grid">
        <div className="min-w-0">
          <div className="blog-toc-mobile"><ArticleToc headings={post.headings} hasFaqs={post.faqs.length > 0} resource={post.resource} /></div>
          {post.resource === 'ghats' && <GhatSearch />}
          <div className="blog-prose" dangerouslySetInnerHTML={markup} onClick={trackEditorialLink} />
          {post.contextImageKey && <ArticlePhoto image={{ imageKey: post.contextImageKey }} />}
          {post.resource === 'budget' && <TripBudget slug={post.slug} />}
          <TravelChecklist type={post.resource} />
          {post.faqs.length > 0 && <section className="blog-tool blog-faqs" aria-labelledby="faqs">
            <h2 id="faqs">Frequently asked questions</h2>
            {post.faqs.map(({ question, answer }) => <details name="article-faq" key={question}><summary>{question}</summary><p>{answer}</p></details>)}
          </section>}
          <BlogPackageLinks key={post.slug} post={post} />
          <section className="blog-enquiry">
            <h2 className="font-playfair text-2xl font-bold">Plan your trip with our Varanasi team</h2>
            <div className="mt-4 flex flex-wrap items-center gap-4">
              <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="blog-button" onClick={() => blogEvent('blog_whatsapp_click', post.slug)}>
                <MessageCircle size={17} aria-hidden="true" /> Enquire on WhatsApp
              </a>
              <Link className="underline underline-offset-4" to="/contact" onClick={() => blogEvent('blog_contact_click', post.slug)}>Contact the team</Link>
            </div>
          </section>
          <section className="blog-tool" aria-labelledby="references">
            <h2 id="references">Editorial references</h2>
            <ul className="mt-3 space-y-2">
              {post.sources.map(({ href, label }) => <li key={href}><a className="blog-text-link" href={href}>{label} <ArrowUpRight size={15} aria-hidden="true" /></a></li>)}
            </ul>
          </section>
          <BlogShare post={post} url={url} />
        </div>
        <aside aria-label="Article contents" className="blog-toc-desktop">
          <ArticleToc headings={post.headings} hasFaqs={post.faqs.length > 0} resource={post.resource} expanded />
        </aside>
      </div>
      {related.length > 0 && <section className="mt-12" aria-labelledby="related-guides">
        <h2 id="related-guides" className="mb-5 font-playfair text-3xl font-bold text-maroon-950">Related travel guides</h2>
        <div className="blog-grid">{related.map((entry) => <BlogCard key={entry.slug} post={entry} heading="h3" />)}</div>
      </section>}
      <a href="#article-top" className="blog-text-link mt-8"><ArrowUp size={16} aria-hidden="true" /> Back to top</a>
    </article>
  );
}

export default function BlogPostPage() {
  const { slug } = useParams();
  const post = getBlogPost(slug);
  if (!post) return <><PageSeo seo={getPageSeo('/blog/article-not-found')} /><MissingBlogPost /></>;
  if (!articleViews.has(slug)) {
    articleViews.set(slug, lazy(async () => {
      const details = await loadBlogDetails(slug);
      return { default: () => <BlogArticle post={{ ...post, ...details }} /> };
    }));
  }
  const ArticleView = articleViews.get(slug);
  return <>
    <PageSeo seo={getBlogPostSeo(post)} />
    <BlogArticleLoadBoundary key={slug}>
      <ArticleView key={slug} />
    </BlogArticleLoadBoundary>
  </>;
}
