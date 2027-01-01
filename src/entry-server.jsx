/* global Buffer */
import { StrictMode } from 'react';
import { prerenderToNodeStream } from 'react-dom/static';
import { StaticRouter } from 'react-router';
import { AppRoutes } from './App.jsx';
import { SeoContext } from './Component/seoContext.js';

const streamToString = async (stream) => {
  const chunks = [];
  for await (const chunk of stream) chunks.push(Buffer.from(chunk));
  return Buffer.concat(chunks).toString('utf8');
};

// Renders one route to HTML, waiting for every lazy page to load.
// Returns the markup and the props the page passed to <Seo>.
export async function render(url) {
  const seo = {};
  const { prelude } = await prerenderToNodeStream(
    <StrictMode>
      <SeoContext.Provider value={seo}>
        <StaticRouter location={url}>
          <AppRoutes />
        </StaticRouter>
      </SeoContext.Provider>
    </StrictMode>,
  );
  return { html: await streamToString(prelude), seo };
}

// Site data for build-time files (llms.txt, ard.json), so they match the pages exactly.
export { SERVICES_CATALOG } from './data/servicesCatalog.js';
export { serviceHref } from './data/servicePaths.js';
export { DOCTORS, clinicianPath } from './data/doctors.js';
export { doctorOnCallAreas, areaPath } from './data/doctorOnCallAreas.js';
export { getServiceQuickFacts } from './data/serviceQuickFacts.js';
export { HOME_PAGE_FAQS } from './data/homePageContent.js';
export { BLOG_POSTS } from './data/blogPosts.js';
export { GOOGLE_RATING, GOOGLE_REVIEW_COUNT } from './data/googleReviews.js';
export * as site from './seo/site.js';
export { getPricedLabTests, formatAed } from './data/labTestCatalogue.js';
