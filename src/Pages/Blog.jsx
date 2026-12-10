import React from 'react';
import Seo from '../Component/Seo';
import { BLOG_POSTS } from '../data/blogPosts';
import { blogIndexJsonLd, BLOG_DESCRIPTION, BLOG_TITLE } from '../seo/site';
import BlogHero from '../Component/Blog/BlogHero';
import BlogGrid from '../Component/Blog/BlogGrid';

const Blog = () => {
  return (
    <div className="font-sans antialiased">
      <Seo
        title={BLOG_TITLE}
        description={BLOG_DESCRIPTION}
        path="/blog"
        jsonLd={blogIndexJsonLd(BLOG_POSTS)}
      />
      <BlogHero />
      <BlogGrid />
    </div>
  );
};

export default Blog;
