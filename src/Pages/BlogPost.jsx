import React, { use } from 'react';
import { useParams, Navigate } from 'react-router-dom';
import { getBlogPostBySlug, BLOG_SLUG_ALIASES } from '../data/blogPosts';
import { getBlogPostContent } from '../data/blogPostLoader';
import { cachedLoader } from '../utils/promiseCache';
import { getMedicalReview } from '../data/medicalReviews';
import BlogPostHero from '../Component/Blog/BlogPostHero';
import BlogPostBody from '../Component/Blog/BlogPostBody';
import BlogPostNav from '../Component/Blog/BlogPostNav';
import ServiceDetailFAQs from '../Component/Services/Detail/ServiceDetailFAQs';
import ServiceDetailCTA from '../Component/Services/Detail/ServiceDetailCTA';
import Seo from '../Component/Seo';
import { blogPostingJsonLd, clipText, sectionsToPlainText, SITE_NAME } from '../seo/site';

const loadBlogPostContent = cachedLoader(getBlogPostContent);

// A confirmed review in data/medicalReviews.js wins over the post's own reviewer fields.
const withReview = (post) => {
  const review = post && getMedicalReview(`/blog/${post.slug}`);
  if (!review) return post;
  return {
    ...post,
    reviewer: review.doctor.name,
    reviewerCredential: `${review.doctor.specialty}, DHA Professional License ${review.doctor.dhaLicense}`,
    reviewedDate: review.reviewedDate || post.reviewedDate,
  };
};

const BlogPost = () => {
  const { slug } = useParams();
  const resolvedSlug = BLOG_SLUG_ALIASES[slug] || slug;
  const post = withReview(getBlogPostBySlug(resolvedSlug));

  const content = post ? use(loadBlogPostContent(resolvedSlug)) : null;

  if (!post) {
    return <Navigate to="/blog" replace />;
  }

  if (!content) {
    return <Navigate to="/blog" replace />;
  }

  const articleBody = sectionsToPlainText(content.sections);
  const description = post.metaDescription || clipText(articleBody || post.excerpt);

  return (
    <div className="font-sans antialiased">
      <Seo
        title={post.metaTitle || `${post.title} | ${SITE_NAME}`}
        description={description}
        path={`/blog/${post.slug}`}
        jsonLd={blogPostingJsonLd({
          post,
          path: `/blog/${post.slug}`,
          articleBody,
          description,
          faqs: content.faqs,
        })}
      />
      <BlogPostHero post={post} />
      <div className="bg-white">
        <BlogPostBody sections={content.sections} />
      </div>
      {content.faqs?.length > 0 && (
        <ServiceDetailFAQs title={content.faqTitle || 'Frequently Asked Questions'} faqs={content.faqs} />
      )}
      {content.cta && (
        <div className="bg-[#FAFBFD] pb-20">
          <ServiceDetailCTA {...content.cta} />
        </div>
      )}
      <BlogPostNav previousSlug={content.previousSlug} nextSlug={content.nextSlug} />
    </div>
  );
};

export default BlogPost;
