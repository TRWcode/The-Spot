import { about, services, site, type ServicePage, type WorkItem } from "@/lib/content";
import { SITE_URL } from "@/lib/site-url";

function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

/**
 * Vertelt Google wie dit is: een bedrijf met een naam, adres en telefoonnummer.
 *
 * Staat alleen op de homepage. Er staat niets in wat niet ook zichtbaar op de
 * site staat, en bewust geen reviewscore: sterren die je jezelf geeft tonen
 * zoekmachines niet en kunnen een handmatige maatregel opleveren.
 */
export function StructuredData() {
  const businessId = `${SITE_URL}/#bedrijf`;

  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: `${SITE_URL}/`,
        name: site.name,
        alternateName: ["The SPOT Producties", "thespotproducties.nl"],
        inLanguage: "nl-NL",
        publisher: { "@id": businessId },
      },
      {
        "@type": "ProfessionalService",
        "@id": businessId,
        name: site.name,
        url: `${SITE_URL}/`,
        description: about.lead,
        logo: `${SITE_URL}/icon.png`,
        image: `${SITE_URL}/og.jpg`,
        email: site.email,
        telephone: site.phoneHref,
        address: {
          "@type": "PostalAddress",
          streetAddress: site.street,
          postalCode: site.postalCode,
          addressLocality: site.city,
          addressCountry: "NL",
        },
        areaServed: ["Zaanstreek", "Nederland"],
        founder: { "@type": "Person", name: about.portrait.name },
        sameAs: site.socials.map((s) => s.href),
        makesOffer: services.items.map((s) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: s.title, description: s.body },
        })),
      },
    ],
  };

  return <JsonLd data={data} />;
}

/** De film op een casepagina, plus het kruimelpad ernaartoe. */
export function CaseStructuredData({ item }: { item: WorkItem }) {
  const url = `${SITE_URL}/werk/${item.slug}`;

  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "VideoObject",
        "@id": `${url}#video`,
        name: `${item.project} - ${item.kind}`,
        description: item.intro,
        thumbnailUrl: `${SITE_URL}${item.poster}`,
        uploadDate: item.uploaded,
        duration: item.duration,
        embedUrl: `https://www.youtube-nocookie.com/embed/${item.youtube}`,
        inLanguage: "nl-NL",
        creator: {
          "@type": "ProfessionalService",
          "@id": `${SITE_URL}/#bedrijf`,
          name: site.name,
          url: `${SITE_URL}/`,
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: "Werk", item: `${SITE_URL}/werk` },
          { "@type": "ListItem", position: 3, name: item.project, item: url },
        ],
      },
    ],
  };

  return <JsonLd data={data} />;
}

/** De dienst op een dienstenpagina, plus het kruimelpad ernaartoe. */
export function ServiceStructuredData({ service }: { service: ServicePage }) {
  const url = `${SITE_URL}/diensten/${service.slug}`;

  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${url}#dienst`,
        name: service.title,
        serviceType: service.label,
        description: service.description,
        url,
        areaServed: ["Zaanstreek", "Nederland"],
        provider: {
          "@type": "ProfessionalService",
          "@id": `${SITE_URL}/#bedrijf`,
          name: site.name,
          url: `${SITE_URL}/`,
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: service.label, item: url },
        ],
      },
    ],
  };

  return <JsonLd data={data} />;
}
