// Serves the built site from Cloudflare static assets, plus one API route for the contact form.
// Requests to www.chaitanyakhurana.com get a permanent redirect to the bare domain,
// so search engines and visitors see one canonical address.
import { handleContact } from './contact.js';

const CANONICAL_HOST = 'chaitanyakhurana.com'

export default {
  async fetch(request, env) {
    const url = new URL(request.url)

    if (url.hostname === `www.${CANONICAL_HOST}`) {
      const target = new URL(url.pathname + url.search, `https://${CANONICAL_HOST}`)
      return Response.redirect(target.toString(), 301)
    }

    if (url.pathname === '/api/contact') return handleContact(request, env)

    // Unknown API paths answer 404 instead of falling through to the single-page app.
    if (url.pathname.startsWith('/api/')) {
      return new Response(JSON.stringify({ message: 'Not found' }), {
        status: 404,
        headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' },
      })
    }

    return env.ASSETS.fetch(request)
  },
}
