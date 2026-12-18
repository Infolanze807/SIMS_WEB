import { createContext, useContext } from 'react';

// Shared between the build-time prerender (src/entry-server.jsx) and the browser (src/main.jsx).
//   data: page data loaded before rendering, keyed by ssrDataKey(). The prerender embeds it in
//         the page as window.__SIMS_DATA__ so the browser's first render matches the HTML.
//   head: only set during prerender. <Seo> writes its title, description and JSON-LD here so the
//         prerendered <head> carries exactly what the page component renders.
export const SsrContext = createContext({ data: {}, head: null });

export const ssrDataKey = (kind, slug) => `${kind}:${slug}`;

export const useSsrData = (kind, slug) => useContext(SsrContext).data[ssrDataKey(kind, slug)];
