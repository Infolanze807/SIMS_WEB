import React, { useEffect, useState } from 'react';
import { useParams, Navigate } from 'react-router-dom';
import { getBlogPostBySlug, BLOG_SLUG_ALIASES } from '../data/blogPosts';
import { getBlogPostContent } from '../data/blogPostLoader';
import PageLoader from '../Component/PageLoader';
import BlogPostHero from '../Component/Blog/BlogPostHero';
import BlogPostBody from '../Component/Blog/BlogPostBody';
import BlogPostNav from '../Component/Blog/BlogPostNav';
import ServiceDetailFAQs from '../Component/Services/Detail/ServiceDetailFAQs';
import ServiceDetailCTA from '../Component/Services/Detail/ServiceDetailCTA';
import Seo from '../Component/Seo';
import { getDoctorByName, MEDICAL_REVIEWER, teamPath } from '../data/doctors';
import { useSsrData } from '../ssr/SsrContext';
import { blogPostingJsonLd, clipText, sectionsToPlainText, SITE_NAME } from '../seo/site';

// The profile details the BlogPosting schema needs for an author or reviewer.
const clinicianRef = (doctor) =>
  doctor ? { name: doctor.name, specialty: doctor.specialty, dhaLicense: doctor.dhaLicense, path: teamPath(doctor.id) } : undefined;

const BlogPost = () => {
  const { slug } = useParams();
  const resolvedSlug = BLOG_SLUG_ALIASES[slug] || slug;
  const post = getBlogPostBySlug(resolvedSlug);

  const preloaded = useSsrData('blog', resolvedSlug);
  const [content, setContent] = useState(preloaded || null);
  const [loading, setLoading] = useState(!preloaded);
  const [loadedSlug, setLoadedSlug] = useState(preloaded ? resolvedSlug : null);

  useEffect(() => {
    // Prerendered page: the article is already in the HTML, so don't reload it.
    if (loadedSlug === resolvedSlug) return undefined;
    let active = true;
    setLoading(true);

    getBlogPostContent(resolvedSlug).then((result) => {
      if (!active) return;
      setContent(result);
      setLoadedSlug(resolvedSlug);
      setLoading(false);
    });

    return () => {
      active = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- reload only when the slug changes
  }, [resolvedSlug]);

  if (!post) {
    return <Navigate to="/blog" replace />;
  }

  if (loading) {
    return <PageLoader label="Loading article…" />;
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
          author: clinicianRef(getDoctorByName(post.author)),
          reviewer: clinicianRef(MEDICAL_REVIEWER),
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
