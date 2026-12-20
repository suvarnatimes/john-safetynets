import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  MapPin,
  Phone,
  MessageCircle,
  ShieldCheck,
  CheckCircle2,
  Building2,
  AlertTriangle,
  ChevronRight,
  ArrowRight,
  Home,
  ExternalLink,
} from "lucide-react";
import {
  coimbatoreServices,
  getAreaBySlug,
  getNearbyAreas,
  getPriorityAreaHubs,
  PRIORITY_AREA_HUB_SLUGS,
} from "@/lib/coimbatore-data";
import {
  brand,
  coimbatoreContact,
  defaultContact,
  isReady,
} from "@/lib/siteConfig";
import {
  FAQSchema,
  buildFAQSchema,
  type FAQSchemaItem,
} from "@/components/ui/faq-schema";
import { CoimbatorePriceCard } from "@/components/ui/coimbatore-price-card";
import { CoimbatoreCostEstimator } from "@/components/ui/coimbatore-cost-estimator";
import { CoimbatoreEnquiryForm } from "@/components/ui/coimbatore-enquiry-form";
import { ProjectGallery } from "@/components/ui/project-gallery";

type Props = {
  params: Promise<{ area: string }>;
};

export async function generateStaticParams() {
  return PRIORITY_AREA_HUB_SLUGS.map((area) => ({ area }));
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { area: areaSlug } = await props.params;
  const area = getAreaBySlug(areaSlug);

  if (!area) {
    return { title: "Area Not Found | John Enterprises" };
  }

  const title = `Safety Nets & Invisible Grills in ${area.name}, Coimbatore`;
  const description = `Balcony safety nets (₹18–₹28/sq.ft), pigeon nets & 316 invisible grills (₹110–₹160/sq.ft) in ${area.name}, Coimbatore. Free site visit: +91 72000 92393.`;
  const canonicalUrl = `${brand.baseUrl}/location/coimbatore/areas/${area.slug}`;

  return {
    title,
    description:
      description.length > 160
        ? description.slice(0, 157).replace(/\s+\S*$/, "") + "..."
        : description,
    alternates: {
      canonical: canonicalUrl,
    },
    robots: {
      index: true,
      follow: true,
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: brand.name,
      locale: "en_IN",
      type: "website",
      images: [
        {
          url: `${brand.baseUrl}/Invisible%20Grill%20Balcony%20Safety%20Nets.jpg`,
          alt: title,
        },
      ],
    },
  };
}

export default async function CoimbatoreAreaHubPage(props: Props) {
  const { area: areaSlug } = await props.params;
  const area = getAreaBySlug(areaSlug);

  if (
    !area ||
    !PRIORITY_AREA_HUB_SLUGS.includes(
      area.slug as (typeof PRIORITY_AREA_HUB_SLUGS)[number]
    )
  ) {
    notFound();
  }

  const phone = isReady(coimbatoreContact.phone)
    ? coimbatoreContact.phone
    : defaultContact.phone;
  const phoneHref = isReady(coimbatoreContact.phoneHref)
    ? coimbatoreContact.phoneHref
    : defaultContact.phoneHref;
  const whatsappNumber = isReady(coimbatoreContact.whatsapp)
    ? coimbatoreContact.whatsapp
    : defaultContact.whatsapp;
  const whatsappHref = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    `Hi John Enterprises, I need a free site visit for safety nets / invisible grills in ${area.name}, Coimbatore.`
  )}`;

  const nearbyAreas = getNearbyAreas(area);
  const allPriorityHubs = getPriorityAreaHubs().filter(
    (h) => h.slug !== area.slug
  );

  // Determine the most relevant extra services for this neighbourhood
  const featuredSlugs =
    area.slug === "vadavalli" || area.slug === "kovaipudur"
      ? [
          "balcony-safety-nets",
          "invisible-grills",
          "monkey-safety-nets",
          "coconut-tree-safety-nets",
          "pigeon-safety-nets",
          "mosquito-nets",
        ]
      : area.slug === "peelamedu" || area.slug === "saravanampatti"
        ? [
            "balcony-safety-nets",
            "invisible-grills",
            "pigeon-safety-nets",
            "child-safety-nets",
            "duct-area-nets",
            "mosquito-nets",
            "industrial-safety-nets",
            "cloth-hanger-services",
          ]
        : [
            "balcony-safety-nets",
            "pigeon-safety-nets",
            "invisible-grills",
            "bird-spikes",
            "terrace-top-safety-nets",
            "coconut-tree-safety-nets",
            "duct-area-nets",
            "staircase-invisible-grills",
          ];

  const featuredServices = featuredSlugs
    .map((slug) => coimbatoreServices.find((s) => s.slug === slug))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));

  const areaFaqs: FAQSchemaItem[] = [
    {
      question: `How much do balcony safety nets cost in ${area.name}, Coimbatore?`,
      answer: `Standard UV-stabilised HDPE balcony safety nets and pigeon nets in ${area.name} cost ₹18 to ₹28 per sq.ft, all-inclusive of netting, stainless steel border rope, expansion anchors, and installation. A typical 60 sq.ft balcony costs ₹1,080 to ₹1,680 total.`,
    },
    {
      question: `Do you charge extra travel fees for a site visit in ${area.name}?`,
      answer: `No. Our Coimbatore technicians offer free, zero-obligation site visits and written quotes across ${area.name} (${area.landmarks}) with zero travel surcharge.`,
    },
    {
      question: `What safety solutions are most requested in ${area.name}?`,
      answer: `Because ${area.name} features ${area.buildingTypes}, residents most commonly call us for ${area.localProblem}. We inspect your exact balcony, duct, terrace, or window layout before recommending the right mesh or SS 316 invisible grill spec.`,
    },
    {
      question: `What is the price of 316 invisible grills in ${area.name}, Coimbatore?`,
      answer: `SS 316 marine-grade invisible grills in ${area.name} range between ₹110 and ₹160 per sq.ft, including 400kg+ tensile tested nylon-coated cables, powder-coated track channels, anchoring, and a 5-year written warranty.`,
    },
    {
      question: `Can apartment associations in ${area.name} approve safety nets and invisible grills?`,
      answer: `Yes. Translucent HDPE nets and vertical SS 316 invisible grills preserve the building elevation and can be cut during fire emergencies, making them widely accepted across residential apartments and gated communities in ${area.name}.`,
    },
  ];

  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    name: `${brand.name} — ${area.name}, Coimbatore`,
    url: `${brand.baseUrl}/location/coimbatore/areas/${area.slug}`,
    telephone: phone,
    email: defaultContact.email,
    priceRange: "₹₹",
    areaServed: [
      { "@type": "Place", name: `${area.name}, Coimbatore` },
      { "@type": "City", name: "Coimbatore" },
    ],
    ...(area.coordinates && {
      geo: {
        "@type": "GeoCoordinates",
        latitude: area.coordinates.lat,
        longitude: area.coordinates.lng,
      },
    }),
    ...(isReady(coimbatoreContact.address) && {
      address: {
        "@type": "PostalAddress",
        streetAddress: coimbatoreContact.address,
        addressLocality: "Coimbatore",
        addressRegion: "Tamil Nadu",
        addressCountry: "IN",
      },
    }),
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: brand.baseUrl,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Coimbatore",
        item: `${brand.baseUrl}/location/coimbatore`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: area.name,
        item: `${brand.baseUrl}/location/coimbatore/areas/${area.slug}`,
      },
    ],
  };

  const faqSchema = buildFAQSchema(areaFaqs);

  return (
    <div className="min-h-screen bg-slate-50 pt-28 lg:pt-20 pb-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(localBusinessSchema),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <div className="container-large space-y-10">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb">
          <ol className="flex items-center gap-1.5 text-xs font-semibold text-slate-500 flex-wrap">
            <li>
              <Link
                href="/"
                className="flex items-center gap-1 text-slate-600 hover:text-blue-600"
              >
                <Home className="w-3.5 h-3.5" />
                <span>Home</span>
              </Link>
            </li>
            <li>
              <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            </li>
            <li>
              <Link
                href="/location/coimbatore"
                className="text-slate-600 hover:text-blue-600"
              >
                Coimbatore
              </Link>
            </li>
            <li>
              <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            </li>
            <li className="text-slate-900 font-bold" aria-current="page">
              {area.name}
            </li>
          </ol>
        </nav>

        {/* Hero */}
        <section className="bg-white border-2 border-slate-300 rounded-[3px] p-6 sm:p-8 md:p-10 shadow-xs">
          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-[2px] bg-blue-100 border border-blue-200 text-blue-800 text-xs font-black uppercase tracking-wider mb-4">
              <MapPin className="w-3.5 h-3.5" />
              Coimbatore Local Service Hub
            </div>

            <h1 className="text-2xl sm:text-4xl md:text-5xl font-black text-slate-900 tracking-tight leading-tight mb-4">
              Safety Nets &amp; Invisible Grills in {area.name}, Coimbatore
            </h1>

            <p className="text-sm sm:text-base text-slate-700 font-medium leading-relaxed mb-6">
              {area.intro}
            </p>

            <div className="flex flex-wrap gap-3">
              <a
                href={phoneHref}
                className="inline-flex items-center gap-2 h-11 px-5 rounded-[3px] bg-red-600 hover:bg-red-700 text-white text-xs sm:text-sm font-black uppercase tracking-wider transition-colors shadow-xs"
              >
                <Phone className="w-4 h-4 fill-white" />
                <span>Call {phone}</span>
              </a>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 h-11 px-5 rounded-[3px] bg-[#25D366] hover:bg-[#20bd5a] text-white text-xs sm:text-sm font-black uppercase tracking-wider transition-colors shadow-xs"
              >
                <MessageCircle className="w-4 h-4 fill-white" />
                <span>WhatsApp Free Quote</span>
              </a>
              <Link
                href="/location/coimbatore"
                className="inline-flex items-center gap-2 h-11 px-5 rounded-[3px] bg-slate-100 hover:bg-slate-200 border border-slate-300 text-slate-900 text-xs sm:text-sm font-black uppercase tracking-wider transition-colors"
              >
                <span>All 16 Coimbatore Services</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>

        {/* Local Context Cards */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="bg-white border-2 border-slate-200 rounded-[3px] p-5 shadow-xs">
            <Building2 className="w-5 h-5 text-blue-600 mb-2" />
            <h2 className="text-sm font-black text-slate-900 uppercase tracking-wider mb-1.5">
              Typical Buildings in {area.name}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 font-medium leading-relaxed capitalize-first">
              {area.buildingTypes}.
            </p>
          </div>

          <div className="bg-white border-2 border-slate-200 rounded-[3px] p-5 shadow-xs">
            <MapPin className="w-5 h-5 text-green-600 mb-2" />
            <h2 className="text-sm font-black text-slate-900 uppercase tracking-wider mb-1.5">
              Key Landmarks &amp; Corridors
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 font-medium leading-relaxed mb-3">
              Serving properties {area.landmarks} and all adjoining residential lanes.
            </p>
            {area.coordinates && (
              <a
                href={`https://maps.google.com/?q=${area.coordinates.lat},${area.coordinates.lng}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-black text-blue-600 hover:underline"
              >
                <span>Open {area.name} on Google Maps</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
          </div>

          <div className="bg-white border-2 border-slate-200 rounded-[3px] p-5 shadow-xs">
            <AlertTriangle className="w-5 h-5 text-amber-600 mb-2" />
            <h2 className="text-sm font-black text-slate-900 uppercase tracking-wider mb-1.5">
              Common Local Challenges
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 font-medium leading-relaxed">
              {area.localProblem}.
            </p>
          </div>
        </section>

        {/* Recommended Services for This Area */}
        <section>
          <div className="mb-5">
            <span className="text-xs font-black text-blue-600 uppercase tracking-widest block mb-1">
              Most Requested in {area.name}
            </span>
            <h2 className="text-xl sm:text-3xl font-black text-slate-900 tracking-tight">
              Safety Services We Install in {area.name}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {featuredServices.map((srv) => {
              const priceLabel =
                srv.slug === "invisible-grills" ||
                srv.slug === "staircase-invisible-grills"
                  ? "₹110–₹160 / sq.ft"
                  : srv.slug === "balcony-safety-nets" ||
                      srv.slug === "pigeon-safety-nets" ||
                      srv.slug === "child-safety-nets" ||
                      srv.slug === "pet-safety-nets" ||
                      srv.slug === "duct-area-nets"
                    ? "₹18–₹28 / sq.ft"
                    : "Free site quote";

              return (
                <Link
                  key={srv.slug}
                  href={`/location/coimbatore/${srv.slug}`}
                  className="bg-white border-2 border-slate-200 hover:border-blue-600 rounded-[3px] p-4 shadow-xs transition-all flex flex-col justify-between group"
                >
                  <div>
                    <div className="text-[10px] font-black uppercase tracking-wider text-blue-700 mb-1">
                      {priceLabel}
                    </div>
                    <h3 className="text-sm sm:text-base font-black text-slate-900 group-hover:text-blue-600 transition-colors mb-1.5">
                      {srv.title}
                    </h3>
                    <p className="text-xs text-slate-600 font-medium line-clamp-3 leading-relaxed">
                      {srv.shortAnswer}
                    </p>
                  </div>
                  <div className="mt-3 pt-2 border-t border-slate-100 text-xs font-black text-blue-600 inline-flex items-center gap-1">
                    <span>View full specs</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        {/* Price Card */}
        <section>
          <CoimbatorePriceCard
            heading={`Current Pricing for ${area.name}, Coimbatore`}
          />
        </section>

        {/* Interactive Cost Estimator */}
        <section>
          <CoimbatoreCostEstimator
            defaultArea={area.name}
            pagePath={`/location/coimbatore/areas/${area.slug}`}
          />
        </section>

        {/* Gallery Slot */}
        <section className="bg-white border-2 border-slate-300 rounded-[3px] p-6 sm:p-8 shadow-xs">
          <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight mb-4">
            Recent Installations in {area.name}
          </h2>
          <ProjectGallery serviceTitle={`Installations in ${area.name}`} />
        </section>

        {/* FAQs */}
        <section className="bg-white border-2 border-slate-300 rounded-[3px] p-6 sm:p-8 shadow-xs">
          <div className="mb-5">
            <span className="text-xs font-black text-blue-600 uppercase tracking-widest block mb-1">
              Local FAQs
            </span>
            <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
              Questions From {area.name} Residents
            </h2>
          </div>
          <FAQSchema items={areaFaqs} />
        </section>

        {/* Nearby Hubs & Enquiry Form */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7">
            <CoimbatoreEnquiryForm defaultServiceSlug="balcony-safety-nets" />
          </div>

          <div className="lg:col-span-5 space-y-5">
            <div className="bg-white border-2 border-slate-200 rounded-[3px] p-5 shadow-xs">
              <h3 className="text-sm font-black uppercase tracking-wider text-slate-900 mb-3 flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-blue-600" />
                Nearby Coimbatore Areas We Serve
              </h3>
              <ul className="space-y-2 mb-4">
                {nearbyAreas.map((nearby) => {
                  const hasHub = PRIORITY_AREA_HUB_SLUGS.includes(
                    nearby.slug as (typeof PRIORITY_AREA_HUB_SLUGS)[number]
                  );
                  return (
                    <li key={nearby.slug}>
                      <Link
                        href={
                          hasHub
                            ? `/location/coimbatore/areas/${nearby.slug}`
                            : `/location/coimbatore`
                        }
                        className="flex items-center justify-between p-2.5 bg-slate-50 border border-slate-200 hover:border-blue-600 rounded-[2px] text-xs font-bold text-slate-800 hover:text-blue-600 transition-colors"
                      >
                        <span>
                          {nearby.name}
                          {!hasHub && " (Service Coverage)"}
                        </span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </li>
                  );
                })}
              </ul>

              <h4 className="text-[11px] font-black uppercase tracking-wider text-slate-500 mb-2">
                Other Priority Coimbatore Hubs
              </h4>
              <div className="flex flex-wrap gap-2">
                {allPriorityHubs.map((hub) => (
                  <Link
                    key={hub.slug}
                    href={`/location/coimbatore/areas/${hub.slug}`}
                    className="px-2.5 py-1 bg-slate-100 hover:bg-blue-600 hover:text-white border border-slate-200 rounded-[2px] text-xs font-bold text-slate-700 transition-colors"
                  >
                    {hub.name}
                  </Link>
                ))}
              </div>
            </div>

            <div className="bg-slate-900 text-white rounded-[3px] p-5 border-2 border-slate-800 space-y-2 text-xs">
              <div className="font-black text-yellow-400 uppercase tracking-wider">
                Every {area.name} Installation Includes
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-green-400 shrink-0 mt-0.5" />
                <span>Free on-site measurement &amp; written quote</span>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-green-400 shrink-0 mt-0.5" />
                <span>Virgin UV-stabilised HDPE &amp; SS 316 marine cables</span>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-green-400 shrink-0 mt-0.5" />
                <span>5-year written warranty on standard nets &amp; grills</span>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
