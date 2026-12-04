/**
 * Shared search and AI-visibility metadata.
 *
 * Every page calls `pageHead` so each one carries a canonical URL, social
 * tags and JSON-LD structured data. AI search engines (ChatGPT, Claude,
 * Perplexity, Gemini, Google AI Overviews) read the structured data to work
 * out who made the page, what it is about and how the pages relate.
 */

export const SITE_URL = "https://sporteq.lovable.app";
export const SITE_NAME = "BE 6 SPORTEQ Guide";
export const PUBLISHER_NAME = "Atlas SkillTech University student project";
export const AUTHOR_NAME = "BBA Marketing student team, Atlas SkillTech University";
export const CONTACT_EMAIL = "sporteq.project@atlasuniversity.edu.in";
export const SOURCE_URL = "https://www.mahindraelectricsuv.com/esuv/be6sporteq.html";

/** Last review date, shown on the page and in structured data. */
export const UPDATED = "2026-12-04";
export const UPDATED_LABEL = "4 December 2026";

const organization = {
  "@type": "Organization",
  "@id": `${SITE_URL}/#publisher`,
  name: PUBLISHER_NAME,
  url: SITE_URL,
  sameAs: ["https://github.com/aadhyanrao24-design/be-6"],
  description:
    "A student marketing project at Atlas SkillTech University, Mumbai, documenting the Mahindra BE 6 SPORTEQ electric SUV coupé for the Schbang brief.",
  parentOrganization: {
    "@type": "CollegeOrUniversity",
    name: "Atlas SkillTech University",
    address: { "@type": "PostalAddress", addressLocality: "Mumbai", addressCountry: "IN" },
  },
  email: CONTACT_EMAIL,
  logo: {
    "@type": "ImageObject",
    url: `${SITE_URL}/be6-sporteq-wordmark.png`,
    caption: "BE 6 SPORTEQ",
  },
  foundingDate: "2026-11",
  knowsAbout: [
    "Mahindra BE 6 SPORTEQ",
    "Electric SUV range",
    "DC fast charging",
    "EV road-trip planning",
  ],
};

const website = {
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  url: SITE_URL,
  name: SITE_NAME,
  inLanguage: "en-IN",
  publisher: { "@id": `${SITE_URL}/#publisher` },
  about: { "@id": `${SITE_URL}/#vehicle` },
};

/** The manufacturer is a separate entity from the student publisher. */
const mahindra = {
  "@type": "Organization",
  "@id": "https://www.mahindra.com/#organization",
  name: "Mahindra & Mahindra Ltd.",
  url: "https://www.mahindra.com/",
  sameAs: [
    "https://www.instagram.com/mahindraelectricsuvs/",
    "https://www.youtube.com/@mahindraelectricsuvs/",
    "https://x.com/mahindraesuvs",
    "https://www.facebook.com/MahindraElectricOriginSUVs",
    "https://www.linkedin.com/company/mahindraelectricsuvs",
  ],
};

/** The vehicle every page describes. Referenced by @id from the other schemas. */
const vehicle = {
  "@type": "Car",
  "@id": `${SITE_URL}/#vehicle`,
  name: "Mahindra BE 6 SPORTEQ",
  brand: { "@id": "https://www.mahindra.com/#organization" },
  model: "BE 6 SPORTEQ",
  bodyType: "SUV coupé",
  fuelType: "Electric",
  vehicleConfiguration: "Formula E Freedom Edition",
  url: `${SITE_URL}/be-6-real-range`,
  subjectOf: { "@id": `${SITE_URL}/#website` },
};

export type Crumb = { name: string; path: string };

/**
 * Head metadata for one page: title and description, Open Graph tags, a
 * canonical link and JSON-LD for the organisation, site, breadcrumb trail and
 * the page itself (with author and publisher, so models can verify who wrote
 * it). `extraSchema` adds a page-specific type such as FAQPage.
 */
export function pageHead({
  title,
  description,
  path,
  image,
  crumbs = [],
  extraSchema = [],
}: {
  title: string;
  description: string;
  path: string;
  image: string;
  crumbs?: Crumb[];
  extraSchema?: Record<string, unknown>[];
}) {
  const url = `${SITE_URL}${path}`;
  const trail: Crumb[] = [{ name: "Home", path: "/" }, ...crumbs];

  const graph: Record<string, unknown>[] = [
    organization,
    mahindra,
    website,
    vehicle,
    {
      "@type": "BreadcrumbList",
      "@id": `${url}#breadcrumb`,
      itemListElement: trail.map((crumb, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: crumb.name,
        item: `${SITE_URL}${crumb.path === "/" ? "" : crumb.path}/`.replace(/\/+$/, "/"),
      })),
    },
    {
      "@type": "WebPage",
      "@id": `${url}#webpage`,
      url,
      name: title,
      description,
      inLanguage: "en-IN",
      isPartOf: { "@id": `${SITE_URL}/#website` },
      breadcrumb: { "@id": `${url}#breadcrumb` },
      about: { "@id": `${SITE_URL}/#vehicle` },
      primaryImageOfPage: { "@type": "ImageObject", url: image, caption: title },
      image,
      isAccessibleForFree: true,
      dateModified: UPDATED,
      datePublished: "2026-11-28",
      author: {
        "@type": "Person",
        name: AUTHOR_NAME,
        affiliation: { "@type": "CollegeOrUniversity", name: "Atlas SkillTech University" },
      },
      publisher: { "@id": `${SITE_URL}/#publisher` },
      citation: {
        "@type": "WebPage",
        name: "Mahindra BE 6 SPORTEQ official page",
        url: SOURCE_URL,
      },
    },
    ...extraSchema,
  ];

  return {
    meta: [
      { title },
      { name: "description", content: description },
      { name: "author", content: AUTHOR_NAME },
      {
        name: "robots",
        content: "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1",
      },
      { name: "theme-color", content: "#1a1413" },
      { name: "publisher", content: PUBLISHER_NAME },
      { name: "date", content: UPDATED },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:image", content: image },
      { property: "og:url", content: url },
      { property: "og:site_name", content: SITE_NAME },
      { property: "og:locale", content: "en_IN" },
      { property: "og:type", content: "website" },
      { property: "article:modified_time", content: UPDATED },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: image },
    ],
    links: [{ rel: "canonical", href: url }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({ "@context": "https://schema.org", "@graph": graph }),
      },
    ],
  };
}
