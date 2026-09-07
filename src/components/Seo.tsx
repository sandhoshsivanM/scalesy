import { Head } from 'vite-react-ssg';
import { asset, SITE_ORIGIN, SITE_NAME } from '@/lib/paths';

interface SeoProps {
  title: string;
  description: string;
  /** path only, e.g. "/work" — canonical is built from SITE_ORIGIN + base + path */
  path?: string;
  /**
   * One schema.org object, or several. Several is the common case: a page
   * usually carries its own type plus a BreadcrumbList, and the homepage
   * carries the organisation and its FAQ. Emitted as separate <script> tags,
   * which Google treats exactly like one combined block.
   */
  jsonLd?: object | object[];
  /** Keep the page out of search results. For conversion and utility pages. */
  noindex?: boolean;
  /** og:type — "article" for insights, "website" everywhere else. */
  type?: 'website' | 'article';
  /** Absolute or site-relative override for the share image. */
  image?: string;
}

// Per-route head — applied during prerender so meta lands in the static HTML.
export function Seo({
  title,
  description,
  path = '/',
  jsonLd,
  noindex = false,
  type = 'website',
  image,
}: SeoProps) {
  const ogImage = image?.startsWith('http')
    ? image
    : `${SITE_ORIGIN}${asset(image ?? '/brand/og-image.jpg')}`;
  const canonical = `${SITE_ORIGIN}${asset(path)}`;
  const blocks = jsonLd ? (Array.isArray(jsonLd) ? jsonLd : [jsonLd]) : [];

  return (
    <Head>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={canonical} />
      {noindex && <meta name="robots" content="noindex, follow" />}
      <meta property="og:type" content={type} />
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:url" content={canonical} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImage} />
      {blocks.map((block, i) => (
        // eslint-disable-next-line react/no-array-index-key -- schema blocks are positional and static
        <script type="application/ld+json" key={i}>
          {JSON.stringify(block)}
        </script>
      ))}
    </Head>
  );
}
