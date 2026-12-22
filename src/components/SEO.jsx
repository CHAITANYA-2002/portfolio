import { Helmet } from 'react-helmet-async';
import { useLocation } from 'react-router-dom';
import { SITE_NAME, canonicalFor, getRouteMeta } from '../seo/routeMeta';

// Title, description, canonical, share cards and structured data for the current route.
// The same data is written into the static HTML at build time (scripts/prerender.mjs).
const SEO = () => {
  const { pathname } = useLocation();
  const meta = getRouteMeta(pathname);
  const canonical = canonicalFor(meta);

  return (
    <Helmet>
      <title>{meta.title}</title>
      <meta name="description" content={meta.description} />
      <meta name="robots" content={meta.noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large'} />
      <link rel="canonical" href={canonical} />
      <meta property="og:type" content={meta.type} />
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:locale" content="en_IN" />
      <meta property="og:url" content={canonical} />
      <meta property="og:title" content={meta.title} />
      <meta property="og:description" content={meta.description} />
      <meta property="og:image" content={meta.image.url} />
      <meta property="og:image:alt" content={meta.image.alt} />
      {meta.image.width && <meta property="og:image:width" content={String(meta.image.width)} />}
      {meta.image.height && <meta property="og:image:height" content={String(meta.image.height)} />}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={meta.title} />
      <meta name="twitter:description" content={meta.description} />
      <meta name="twitter:image" content={meta.image.url} />
      <meta name="twitter:image:alt" content={meta.image.alt} />
      <script type="application/ld+json">{JSON.stringify(meta.jsonLd)}</script>
    </Helmet>
  );
};

export default SEO;
