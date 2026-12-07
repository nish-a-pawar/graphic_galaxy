import { Helmet } from "react-helmet-async";

const DEFAULT_OG_IMAGE = "https://graphicgalaxystudio.netlify.app/logo.png";

const SEO = ({ title, description, canonical, ogTitle, ogDescription, ogUrl, ogImage, robots, schema }) => {
  const resolvedOgUrl = ogUrl || canonical;
  const resolvedOgImage = ogImage || DEFAULT_OG_IMAGE;

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="robots" content={robots || "index, follow"} />
      {canonical && <link rel="canonical" href={canonical} />}

      {/* Open Graph */}
      <meta property="og:type" content="website" />
      <meta property="og:title" content={ogTitle || title} />
      <meta property="og:description" content={ogDescription || description} />
      {resolvedOgUrl && <meta property="og:url" content={resolvedOgUrl} />}
      {resolvedOgImage && <meta property="og:image" content={resolvedOgImage} />}

      {/* Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={ogTitle || title} />
      <meta name="twitter:description" content={ogDescription || description} />
      {resolvedOgImage && <meta name="twitter:image" content={resolvedOgImage} />}

      {/* Schema JSON-LD */}
      {schema && (
        <script type="application/ld+json">
          {JSON.stringify(schema)}
        </script>
      )}
    </Helmet>
  );
};

export default SEO;
