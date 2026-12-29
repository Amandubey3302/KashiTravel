import posts from './generated/blog.json' with { type: 'json' };

export const blogPosts = [...posts].sort((a, b) =>
  b.datePublished.localeCompare(a.datePublished) || (a.number ?? 100) - (b.number ?? 100) || a.slug.localeCompare(b.slug));
const postsBySlug = new Map(blogPosts.map((post) => [post.slug, post]));

export function getBlogPost(slug) {
  return postsBySlug.get(slug);
}
