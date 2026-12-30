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
