import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { SsrContext } from './ssr/SsrContext'

const container = document.getElementById('root')
const app = (
  <StrictMode>
    <SsrContext.Provider value={{ data: window.__SIMS_DATA__ || {}, head: null }}>
      <App />
    </SsrContext.Provider>
  </StrictMode>
)

// Production pages arrive prerendered (scripts/prerender-routes.mjs): attach to that HTML.
// The dev server serves an empty root, so render from scratch there.
if (window.__SIMS_PRERENDERED__ && container.firstElementChild) hydrateRoot(container, app)
else createRoot(container).render(app)
