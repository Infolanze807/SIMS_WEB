import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

const container = document.getElementById('root')
const app = (
  <StrictMode>
    <App />
  </StrictMode>
)

// Prerendered pages carry real markup in #root: hydrate it instead of replacing it.
if (container.hasAttribute('data-ssr')) hydrateRoot(container, app)
else createRoot(container).render(app)
