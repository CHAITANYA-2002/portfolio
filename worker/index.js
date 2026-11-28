// Serves the built site from Cloudflare static assets.
// Requests to www.chaitanyakhurana.com get a permanent redirect to the bare domain,
// so search engines and visitors see one canonical address.
const CANONICAL_HOST = 'chaitanyakhurana.com'

export default {
  async fetch(request, env) {
    const url = new URL(request.url)

    if (url.hostname === `www.${CANONICAL_HOST}`) {
      const target = new URL(url.pathname + url.search, `https://${CANONICAL_HOST}`)
      return Response.redirect(target.toString(), 301)
    }

    return env.ASSETS.fetch(request)
  },
}
