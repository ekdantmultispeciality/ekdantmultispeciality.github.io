import { clinicInfo, services } from "./data";
import { getBlogPosts } from "./blogData";

// Single source of truth for page metadata. Used in the browser (Seo.tsx) and
// at build time (entry-server.tsx) to write a real HTML file for every page.

export const SITE_URL = "https://ekdantmultispeciality.com";
const SITE_NAME = "Ekdant Multi Speciality and Implant Center";
const DEFAULT_IMAGE = "/images/brand/og-ekdant-clinic.jpg";
const CLINIC_ID = `${SITE_URL}/#clinic`;

export interface PageSeo {
  title: string;
  description: string;
  /** Absent for pages that must not be indexed */
  canonical?: string;
  type: "website" | "article";
  image: string;
  jsonLd: object[];
}

const absolute = (path: string) => (path.startsWith("http") ? path : `${SITE_URL}${path}`);

const clinicSchema = {
  "@context": "https://schema.org",
  "@type": ["Dentist", "MedicalClinic"],
  "@id": CLINIC_ID,
  name: SITE_NAME,
  alternateName: "Ekdant Multi Speciality Clinic",
  url: `${SITE_URL}/`,
  logo: absolute("/images/brand/logo-ekdant-new.jpg"),
  image: absolute(DEFAULT_IMAGE),
  telephone: clinicInfo.phoneNumber,
  email: clinicInfo.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Office No 8 and 9, 1st Floor, Gami Terra, Sector-6, Sanpada",
    addressLocality: "Navi Mumbai",
    addressRegion: "Maharashtra",
    postalCode: "400705",
    addressCountry: "IN",
  },
  areaServed: ["Sanpada", "Vashi", "Juinagar", "Nerul", "Navi Mumbai"],
  geo: { "@type": "GeoCoordinates", latitude: 19.0608842, longitude: 73.0151753 },
  hasMap: clinicInfo.googleBusinessUrl,
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "09:00",
      closes: "21:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Sunday",
      opens: "09:00",
      closes: "14:00",
    },
  ],
  sameAs: ["https://www.instagram.com/ekdantmultispecialitysanpada/"],
  employee: {
    "@type": "Person",
    name: "Dr. Reshma Rathod",
    jobTitle: "Prosthodontist & Implantologist",
    image: absolute("/images/doctors/reshma-rathod.jpg"),
  },
};

const breadcrumbs = (...items: [name: string, path: string][]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [["Home", "/"] as [string, string], ...items].map(([name, path], index) => ({
    "@type": "ListItem",
    position: index + 1,
    name,
    item: absolute(path),
  })),
});

// Leaves the clinic name off when it would make the title too long for search results
const serviceTitle = (heading: string) => {
  const withName = `${heading} | Ekdant`;
  return withName.length <= 62 ? withName : heading;
};

export const serviceHeading = (service: { seoTitle: string }) =>
  `${service.seoTitle} in Sanpada, Navi Mumbai`;

const page = (path: string, seo: Partial<PageSeo> & Pick<PageSeo, "title" | "description">): PageSeo => ({
  canonical: absolute(path),
  type: "website",
  jsonLd: [],
  ...seo,
  image: absolute(seo.image ?? DEFAULT_IMAGE),
});

const pages: Record<string, PageSeo> = {
  "/": page("/", {
    title: "Dentist in Sanpada, Navi Mumbai | Ekdant Dental Clinic",
    description:
      "Dental clinic in Sanpada, close to Vashi, Juinagar and Nerul, led by Dr. Reshma Rathod. Dental implants, root canal, braces and more. Open on Sundays too.",
    jsonLd: [clinicSchema],
  }),
  "/services/": page("/services/", {
    title: "Dental & Medical Services in Sanpada, Navi Mumbai | Ekdant",
    description:
      "Explore dental and medical services at Ekdant in Sanpada, Navi Mumbai: implants, root canal, orthodontics, laser dentistry, diabetes care and physiotherapy.",
    jsonLd: [breadcrumbs(["Services", "/services/"])],
  }),
  "/blog/": page("/blog/", {
    title: "Dental & Health Tips from Our Doctors | Ekdant, Navi Mumbai",
    description:
      "Practical advice on flossing, dental anxiety, diabetes, blood pressure and oral health from the doctors at Ekdant Multi Speciality, Sanpada, Navi Mumbai.",
    jsonLd: [breadcrumbs(["Health Tips", "/blog/"])],
  }),
  "/dental-anxiety-resources/": page("/dental-anxiety-resources/", {
    title: "Dental Anxiety Help: Self-Test & Coping Tips | Ekdant",
    description:
      "Nervous about the dentist? Take a short dental anxiety self-assessment, learn simple relaxation techniques and find out how to talk to your dentist about it.",
    jsonLd: [breadcrumbs(["Dental Anxiety Support", "/dental-anxiety-resources/"])],
  }),
};

for (const service of services) {
  const path = `/services/${service.slug}/`;
  pages[path] = page(path, {
    title: serviceTitle(serviceHeading(service)),
    description: service.seoDescription,
    image: service.image.startsWith("/") ? service.image : undefined,
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "Service",
        name: service.title,
        description: service.seoDescription,
        url: absolute(path),
        areaServed: "Navi Mumbai",
        provider: { "@type": "Dentist", "@id": CLINIC_ID, name: SITE_NAME, url: `${SITE_URL}/` },
      },
      breadcrumbs(["Services", "/services/"], [service.title, path]),
    ],
  });
}

for (const post of getBlogPosts()) {
  const path = `/blog/${post.slug}/`;
  pages[path] = page(path, {
    title: `${post.title} | Ekdant`,
    description: post.summary,
    type: "article",
    image: post.imageUrl ?? undefined,
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "BlogPosting",
        headline: post.title,
        description: post.summary,
        image: absolute(post.imageUrl ?? DEFAULT_IMAGE),
        datePublished: post.publishedAt,
        dateModified: post.updatedAt,
        author: { "@type": "Person", name: post.authorName },
        publisher: { "@type": "Organization", "@id": CLINIC_ID, name: SITE_NAME, url: `${SITE_URL}/` },
        mainEntityOfPage: absolute(path),
      },
      breadcrumbs(["Health Tips", "/blog/"], [post.title, path]),
    ],
  });
}

const notFound: PageSeo = {
  title: `Page Not Found | ${SITE_NAME}`,
  description: "This page could not be found.",
  type: "website",
  image: absolute(DEFAULT_IMAGE),
  jsonLd: [],
};

/** Every indexable path, in sitemap order */
export const indexablePaths = Object.keys(pages);

export function getSeo(path: string): PageSeo {
  return pages[path.endsWith("/") ? path : `${path}/`] ?? notFound;
}

const escapeHtml = (value: string) =>
  value.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** Head tags for a page. Each one is marked data-seo so that navigation can replace it. */
export function renderSeoTags(seo: PageSeo): string {
  const meta = (attribute: "name" | "property", key: string, content: string) =>
    `<meta data-seo ${attribute}="${key}" content="${escapeHtml(content)}">`;

  return [
    meta("name", "description", seo.description),
    seo.canonical
      ? `<link data-seo rel="canonical" href="${escapeHtml(seo.canonical)}">`
      : meta("name", "robots", "noindex"),
    meta("property", "og:site_name", SITE_NAME),
    meta("property", "og:locale", "en_IN"),
    meta("property", "og:type", seo.type),
    meta("property", "og:title", seo.title),
    meta("property", "og:description", seo.description),
    ...(seo.canonical ? [meta("property", "og:url", seo.canonical)] : []),
    meta("property", "og:image", seo.image),
    meta("name", "twitter:card", "summary_large_image"),
    ...seo.jsonLd.map(
      (data) =>
        `<script data-seo type="application/ld+json">${JSON.stringify(data).replace(/</g, "\\u003c")}</script>`,
    ),
  ].join("\n    ");
}
