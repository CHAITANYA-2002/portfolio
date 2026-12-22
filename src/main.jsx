import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'

// The prerendered HTML carries static SEO tags for crawlers that don't run JavaScript.
// The app renders its own (components/SEO.jsx), so the static copies go first to avoid duplicates.
document.querySelectorAll('[data-seo]').forEach((node) => node.remove())

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
)
