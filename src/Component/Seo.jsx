import { useContext, useEffect } from 'react';
import { SsrContext } from '../ssr/SsrContext';
import { absoluteUrl, DEFAULT_OG_IMAGE, ROBOTS_META, SITE_NAME } from '../seo/site';

const upsertMeta = (name, content) => {
  if (!content) return;
  let el = document.head.querySelector(`meta[name="${name}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute('name', name);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
};

const upsertProperty = (property, content) => {
  if (!content) return;
  let el = document.head.querySelector(`meta[property="${property}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute('property', property);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
};

const upsertCanonical = (href) => {
  const existing = document.head.querySelectorAll('link[rel="canonical"]');
  const el = existing[0] || document.createElement('link');
  el.setAttribute('rel', 'canonical');
  el.setAttribute('href', href);
  if (!el.parentNode) document.head.appendChild(el);
  existing.forEach((node, index) => {
    if (index > 0) node.remove();
  });
};

const upsertJsonLd = (data) => {
  let el = document.getElementById('sims-jsonld');
  if (!data) {
    el?.remove();
    return;
  }
  if (!el) {
    el = document.createElement('script');
    el.id = 'sims-jsonld';
    el.type = 'application/ld+json';
    document.head.appendChild(el);
  }
  el.textContent = JSON.stringify(data);
};

const Seo = ({ title, description, path = '/', jsonLd }) => {
  // During the build-time prerender, hand the head values to the prerender script.
  const ssr = useContext(SsrContext);
  if (ssr.head) Object.assign(ssr.head, { title, description, path, jsonLd });

  useEffect(() => {
    const url = absoluteUrl(path);
    const image = DEFAULT_OG_IMAGE;
    const type = path.startsWith('/blog/') ? 'article' : 'website';
    if (title) document.title = title;
    upsertMeta('description', description);
    upsertMeta('robots', ROBOTS_META);
    upsertCanonical(url);
    upsertProperty('og:type', type);
    upsertProperty('og:site_name', SITE_NAME);
    upsertProperty('og:title', title);
    upsertProperty('og:description', description);
    upsertProperty('og:url', url);
    upsertProperty('og:image', image);
    upsertMeta('twitter:card', 'summary_large_image');
    upsertMeta('twitter:title', title);
    upsertMeta('twitter:description', description);
    upsertMeta('twitter:image', image);
    upsertJsonLd(jsonLd);
  }, [title, description, path, jsonLd]);

  return null;
};

export default Seo;
