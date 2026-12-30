import React from 'react';
import { renderToString } from 'react-dom/server';
import * as router from 'react-router-dom';
import Navbar from './components/common/Navbar';
import Footer from './components/common/Footer';
import BlogPage from './pages/public/BlogPage';
import { BlogArticle, MissingBlogPost } from './pages/public/BlogPostPage';
import { getBlogPost } from './data/blogPosts';
import { loadBlogDetails } from './data/blogDetails';

const StaticRouter = router.StaticRouter ?? router.default?.StaticRouter;

export async function renderBlog(pathname) {
  const post = getBlogPost(pathname.slice('/blog/'.length));
  const details = post && await loadBlogDetails(post.slug);
  return renderToString(
    <StaticRouter location={pathname}>
      <div className="flex flex-col min-h-screen relative">
        <Navbar />
        <main className="flex-1">
          {pathname === '/blog' ? <BlogPage /> : post ? <BlogArticle post={{ ...post, ...details }} /> : <MissingBlogPost />}
        </main>
        <Footer />
      </div>
    </StaticRouter>
  );
}
