// Build-time renderer used by scripts/prerender-routes.mjs. It renders the real app for one URL
// and waits for lazy-loaded pages, so every prerendered page ships its full content and links.
import { StrictMode } from 'react';
import { prerenderToNodeStream } from 'react-dom/static';
import { StaticRouter } from 'react-router';
import { AppLayout } from './App.jsx';
import { SsrContext, ssrDataKey } from './ssr/SsrContext';
import { getServiceDetail } from './data/serviceDetailContent';
import { getBlogPostContent } from './data/blogPostLoader';
import { BLOG_SLUG_ALIASES } from './data/blogPosts';

// Load the data a page would otherwise fetch after mounting.
const loadData = async (url) => {
  const data = {};
  const service = url.match(/^\/services\/([^/]+)$/)?.[1];
  if (service) data[ssrDataKey('service', service)] = await getServiceDetail(service);
  if (url === '/std-test-at-home-dubai') {
    data[ssrDataKey('service', 'std-test-at-home')] = await getServiceDetail('std-test-at-home');
  }
  const blog = url.match(/^\/blog\/([^/]+)$/)?.[1];
  if (blog) {
    const slug = BLOG_SLUG_ALIASES[blog] || blog;
    data[ssrDataKey('blog', slug)] = await getBlogPostContent(slug);
  }
  return data;
};

const streamToString = async (stream) => {
  let html = '';
  for await (const chunk of stream) html += chunk;
  return html;
};

export const render = async (url) => {
  const data = await loadData(url);
  const head = {};
  const { prelude } = await prerenderToNodeStream(
    <StrictMode>
      <SsrContext.Provider value={{ data, head }}>
        <StaticRouter location={url}>
          <AppLayout />
        </StaticRouter>
      </SsrContext.Provider>
    </StrictMode>,
  );
  return { html: await streamToString(prelude), head, data };
};
