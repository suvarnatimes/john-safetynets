import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ShieldCheck,
  MapPin,
  Phone,
  MessageCircle,
  CheckCircle2,
  Clock,
  Wrench,
  Layers,
  ChevronRight,
  ArrowRight,
  Building2,
  AlertTriangle,
  Calendar,
  ExternalLink,
  Sparkles,
} from "lucide-react";

import {
  getAreaBySlug,
  getServiceBySlug,
  getPublishableAreas,
  type CoimbatoreAreaData,
  type CoimbatoreService,
} from "@/lib/coimbatore-data";
import {
  brand,
  coimbatoreContact,
  defaultContact,
  pricing,
  isReady,
} from "@/lib/siteConfig";
import {
  FAQSchema,
  buildFAQSchema,
  type FAQSchemaItem,
} from "@/components/ui/faq-schema";
import { Button } from "@/components/ui/button";

const validAreaServices = [
  "balcony-safety-nets",
  "pigeon-safety-nets",
  "invisible-grills",
] as const;

type AreaServiceSlug = (typeof validAreaServices)[number];

function isAreaServiceSlug(slug: string): slug is AreaServiceSlug {
  return validAreaServices.includes(slug as AreaServiceSlug);
}

type Props = {
  params: Promise<{ area: string; service: string }>;
};

/**
 * Capitalizes a keyword phrase naturally for page titles.
 * Example: 'balcony safety nets in Saravanampatti Coimbatore'
 *       -> 'Balcony Safety Nets in Saravanampatti Coimbatore'
 */
function formatKeywordTitle(keyword: string): string {
  const lowercaseWords = new Set([
    "in",
    "on",
    "near",
    "at",
    "and",
    "for",
    "to",
    "of",
    "with",
  ]);
  return keyword
    .split(/\s+/)
    .map((word, index) => {
      const lower = word.toLowerCase();
      if (index > 0 && lowercaseWords.has(lower)) {
        return lower;
      }
      return word.charAt(0).toUpperCase() + word.slice(1);
    })
    .join(" ");
}

/**
 * Constructs an SEO meta description between 150 and 160 characters.
 */
function buildMetaDescription(
  areaName: string,
  serviceTitle: string,
  buildingTypes: string
): string {
  const base = `Professional ${serviceTitle.toLowerCase()} installation in ${areaName}, Coimbatore.`;
  const callToAction = ` Free site inspection & 5-yr warranty. Call now!`;
  const maxContextLen = 155 - base.length - callToAction.length;

  let context = ` Designed for ${buildingTypes}`;
  if (context.length > maxContextLen) {
    context = context.slice(0, Math.max(0, maxContextLen)).replace(/[\s,]+[^\s,]*$/, "");
  }

  let desc = `${base}${context}.${callToAction}`;

  if (desc.length < 150) {
    desc = `${base} Precision installation for ${buildingTypes}`;
    if (desc.length > 110) {
      desc = desc.slice(0, 108).replace(/[\s,]+[^\s,]*$/, "");
    }
    desc = `${desc}. Free site visit & 5-year warranty. Call today!`;
  }

  if (desc.length > 160) {
    desc = desc.slice(0, 157).replace(/[\s,]+[^\s,]*$/, "") + "...";
  }

  return desc;
}

/**
 * Returns service pricing specifications according to siteConfig.pricing.
 */
function getPricingForService(serviceSlug: AreaServiceSlug) {
  if (serviceSlug === "invisible-grills") {
    return {
      min: pricing.invisibleGrills.min,
      max: pricing.invisibleGrills.max,
      unit: pricing.invisibleGrills.unit,
      currency: pricing.invisibleGrills.currency,
      displayRate: `${pricing.invisibleGrills.currency}${pricing.invisibleGrills.min} – ${pricing.invisibleGrills.currency}${pricing.invisibleGrills.max} ${pricing.invisibleGrills.unit}`,
      materialNote: "316 Marine-Grade Stainless Steel (2 mm core, nylon coated to 2.5–3 mm)",
      frameNote: "High-grade aluminium track channel system with concealed tension turnbuckles",
      tensileNote: "400 kg+ breaking load per cable strand",
    };
  }

  // balcony-safety-nets & pigeon-safety-nets use balconyNets pricing
  return {
    min: pricing.balconyNets.min,
    max: pricing.balconyNets.max,
    unit: pricing.balconyNets.unit,
    currency: pricing.balconyNets.currency,
    displayRate: `${pricing.balconyNets.currency}${pricing.balconyNets.min} – ${pricing.balconyNets.currency}${pricing.balconyNets.max} ${pricing.balconyNets.unit}`,
    materialNote:
      serviceSlug === "pigeon-safety-nets"
        ? "UV-stabilised virgin HDPE monofilament (25 mm pigeon-exclusion square mesh)"
        : "UV-stabilised virgin HDPE monofilament (40 mm or 50 mm square mesh)",
    frameNote: "Stainless steel wire border rope with Hilti-grade expansion anchors",
    tensileNote: "High-tensile load-bearing HDPE twine with 5+ years UV weatherproofing",
  };
}

/**
 * Generates 4 highly specific, localized FAQs for each area and service pair.
 */
function getAreaServiceFAQs(
  area: CoimbatoreAreaData,
  service: CoimbatoreService
): FAQSchemaItem[] {
  const serviceSlug = service.slug as AreaServiceSlug;
  const servicePricing = getPricingForService(serviceSlug);
  const isGrill = serviceSlug === "invisible-grills";
  const isPigeon = serviceSlug === "pigeon-safety-nets";

  // 1. Pricing FAQ
  const smallBalconyMin = 50 * servicePricing.min;
  const smallBalconyMax = 70 * servicePricing.max;
  const pricingFAQ: FAQSchemaItem = {
    question: `What is the cost of ${service.title.toLowerCase()} installation in ${area.name}, Coimbatore?`,
    answer: `In ${area.name}, our professional ${service.title.toLowerCase()} installation costs between ${servicePricing.displayRate}. For typical residential layouts in ${area.name} (${area.buildingTypes}), a standard balcony measuring 50 to 70 sq.ft generally costs between ₹${smallBalconyMin.toLocaleString("en-IN")} and ₹${smallBalconyMax.toLocaleString("en-IN")} all-inclusive. This rate includes virgin materials, stainless steel mounting hardware, expert labour, and a 5-year written warranty. Our local team offers a free, no-obligation site measurement visit across ${area.landmarks}.`,
    tag: "Pricing & Quotes",
  };

  // 2. Society & HOA Aesthetics FAQ
  let aestheticDetail = "";
  if (isGrill) {
    aestheticDetail = `Our 316 marine-grade invisible grills use ultra-slim 2 mm stainless steel cables that provide less than 1% visual obstruction from the street. They are widely approved by gated communities and apartment associations in ${area.name} because they maintain the building's original elevation and architectural profile while ensuring complete child and pet safety.`;
  } else if (isPigeon) {
    aestheticDetail = `Our 25 mm pigeon nets are made from translucent, UV-treated HDPE monofilament that remains almost invisible from ground level. They preserve the external appearance of ${area.name} properties while maintaining over 95% natural daylight and completely unrestricted airflow.`;
  } else {
    aestheticDetail = `Unlike bulky metal fabrications that disrupt building elevations, our transparent and sleek HDPE balcony nets are accepted by virtually all resident welfare associations (RWAs) in ${area.name}. The thin monofilament twine and stainless perimeter wire preserve facade uniformity.`;
  }

  const hoaFAQ: FAQSchemaItem = {
    question: `Are ${service.title.toLowerCase()} permitted by apartment associations in ${area.name}?`,
    answer: `Yes. Apartment associations and gated societies throughout ${area.name} (${area.landmarks}) routinely approve our installations. ${aestheticDetail} We provide technical specification sheets and anchor safety details for your building management committee whenever needed.`,
    tag: "Apartment Compliance",
  };

  // 3. Local Problem Solution FAQ
  let localSolution = "";
  if (isGrill) {
    localSolution = `In ${area.name}, residents often contend with ${area.localProblem}. Our invisible grills resolve this by anchoring marine-grade 316 cables at 2-inch or 3-inch vertical intervals, each tensioned to resist over 400 kg of lateral force. This creates an unyielding physical barrier that stops toddlers from slipping through or climbing, keeps pets securely on the balcony, and resists external intrusions without trapping debris or darkening rooms.`;
  } else if (isPigeon) {
    localSolution = `Properties in ${area.name} are particularly affected by ${area.localProblem}. We solve this permanently by enclosing the entire opening with 25 mm pigeon-exclusion mesh. Our installers seal all perimeter gaps around AC outdoor units, plumbing lines, and structural beams so birds cannot perch, roost, or leave acidic droppings that corrode balcony tiles and compromise family hygiene.`;
  } else {
    localSolution = `To address ${area.localProblem} in ${area.name}, we install high-density virgin HDPE safety nets secured with stainless steel wire frames and heavy-duty expansion anchors. The nets are calibrated with precise tensioning to withstand upper-floor wind drafts common near ${area.landmarks}, ensuring toddlers and pets cannot fall or push past balcony railings.`;
  }

  const problemFAQ: FAQSchemaItem = {
    question: `How does John Enterprises solve ${area.localProblem} in ${area.name}?`,
    answer: `${localSolution} Every installation is custom-fitted to the concrete beams and railings of your specific building layout in ${area.name}.`,
    tag: "Localized Engineering",
  };

  // 4. Installation Timeline & Warranty FAQ
  const durationText = isGrill
    ? "4 to 6 hours for standard residential openings"
    : "2 to 4 hours per balcony";

  const timelineFAQ: FAQSchemaItem = {
    question: `How quickly can you install ${service.title.toLowerCase()} in ${area.name}, and what warranty do you provide?`,
    answer: `We provide same-day or next-day free site visits across ${area.name} and surrounding neighborhoods (${area.landmarks}). Once measurements are taken and confirmed, installation is completed in ${durationText}. Every installation includes an official 5-year written warranty covering UV degradation, cable or net integrity, and anchor pull-out, backed by prompt local service in Coimbatore.`,
    tag: "Timeline & 5-Yr Warranty",
  };

  return [pricingFAQ, hoaFAQ, problemFAQ, timelineFAQ];
}

/**
 * 1. ONLY generate params for areas where isPublishable === true.
 * Use getPublishableAreas() from coimbatore-data.ts.
 * For each publishable area, generate all 3 service slugs.
 */
export async function generateStaticParams() {
  const publishableAreas = getPublishableAreas();
  const services: AreaServiceSlug[] = [
    "balcony-safety-nets",
    "pigeon-safety-nets",
    "invisible-grills",
  ];

  const params: { area: string; service: string }[] = [];
  for (const area of publishableAreas) {
    for (const service of services) {
      params.push({
        area: area.slug,
        service: service,
      });
    }
  }
  return params;
}

/**
 * 2. generateMetadata:
 * - If area not found OR !area.isPublishable: return { robots: { index: false } }
 * - If service not found: return { title: 'Not Found' }
 * - Build a unique title: e.g. 'Balcony Safety Nets in Saravanampatti Coimbatore | John Enterprises'
 * - Use the service's primaryKeyword from the area's services array as the basis
 * - Description: 150-160 chars
 * - canonical: /location/coimbatore/areas/[area]/[service]
 * - robots: index=true only if area.isPublishable
 */
export async function generateMetadata(props: Props): Promise<Metadata> {
  const { area: areaSlug, service: serviceSlug } = await props.params;
  const area = getAreaBySlug(areaSlug);
  const service = getServiceBySlug(serviceSlug);

  if (!area || !area.isPublishable) {
    return {
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  if (!service || !isAreaServiceSlug(serviceSlug)) {
    return {
      title: "Not Found",
    };
  }

  const areaService = area.services.find((s) => s.slug === serviceSlug);
  const primaryKw =
    areaService?.primaryKeyword ||
    `${service.title} in ${area.name} Coimbatore`;

  const formattedKw = formatKeywordTitle(primaryKw);
  const title = `${formattedKw} | ${brand.name}`;
  const description = buildMetaDescription(
    area.name,
    service.title,
    area.buildingTypes
  );
  const canonicalUrl = `${brand.baseUrl}/location/coimbatore/areas/${area.slug}/${service.slug}`;

  const imageUrl = `${brand.baseUrl}/Invisible%20Grill%20Balcony%20Safety%20Nets.jpg`;

  const isIndexableVariant = Boolean(area.isPublishable && area.hasPhoto);
  const consolidatedHubUrl = `${brand.baseUrl}/location/coimbatore/areas/${area.slug}`;
  const isPriorityHub = [
    "saravanampatti",
    "rs-puram",
    "peelamedu",
    "gandhipuram",
    "vadavalli",
    "kovaipudur",
  ].includes(area.slug);

  return {
    title,
    description,
    alternates: {
      canonical: isIndexableVariant
        ? canonicalUrl
        : isPriorityHub
          ? consolidatedHubUrl
          : `${brand.baseUrl}/location/coimbatore/${service.slug}`,
    },
    robots: {
      index: isIndexableVariant,
      follow: true,
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      type: "article",
      images: [{ url: imageUrl, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [imageUrl],
    },
  };
}

export default async function CoimbatoreAreaServicePage(props: Props) {
  const { area: areaSlug, service: serviceSlug } = await props.params;
  const area = getAreaBySlug(areaSlug);
  const service = getServiceBySlug(serviceSlug);

  // Validate existence and supported service slug
  if (!area || !service || !isAreaServiceSlug(serviceSlug)) {
    notFound();
  }

  // If !area.isPublishable: render noindex page with minimal content and return early
  if (!area.isPublishable) {
    return (
      <div className="min-h-screen bg-slate-50 pt-28 lg:pt-24 pb-16">
        <div className="container-large max-w-2xl text-center py-16 bg-white border-2 border-slate-200 rounded-[3px] p-8 shadow-xs">
          <h1 className="text-2xl font-black text-slate-900 mb-3">
            Service Location Coming Soon
          </h1>
          <p className="text-sm text-slate-600 mb-6 font-medium">
            Our safety net and invisible grill service page for {area.name} is
            currently being compiled with verified local specifications.
          </p>
          <Button variant="primary" asChild>
            <Link href="/location/coimbatore">
              Explore All Coimbatore Services
            </Link>
          </Button>
        </div>
      </div>
    );
  }

  // Safe Contact Information Resolution
  const phone = isReady(coimbatoreContact.phone)
    ? coimbatoreContact.phone
    : defaultContact.phone;
  const phoneHref = isReady(coimbatoreContact.phoneHref)
    ? coimbatoreContact.phoneHref
    : defaultContact.phoneHref;
  const whatsappNumber = isReady(coimbatoreContact.whatsapp)
    ? coimbatoreContact.whatsapp
    : defaultContact.whatsapp;
  const email = isReady(coimbatoreContact.email)
    ? coimbatoreContact.email
    : defaultContact.email;

  const servicePricing = getPricingForService(serviceSlug);
  const faqs = getAreaServiceFAQs(area, service);

  // JSON-LD Schemas (No AggregateRating or Reviews)
  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "HomeAndConstructionBusiness"],
    name: `John Enterprises - ${area.name}`,
    image: `${brand.baseUrl}/logo.png`,
    url: `${brand.baseUrl}/location/coimbatore/areas/${area.slug}/${service.slug}`,
    telephone: phone,
    email: email,
    priceRange: "₹₹",
    address: {
      "@type": "PostalAddress",
      addressLocality: area.name,
      addressRegion: "Tamil Nadu",
      addressCountry: "IN",
    },
    ...(area.coordinates && {
      geo: {
        "@type": "GeoCoordinates",
        latitude: area.coordinates.lat,
        longitude: area.coordinates.lng,
      },
    }),
    areaServed: [
      {
        "@type": "AdministrativeArea",
        name: `${area.name}, Coimbatore`,
      },
      {
        "@type": "City",
        name: "Coimbatore",
      },
    ],
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      opens: "08:00",
      closes: "20:00",
    },
  };

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `${service.title} in ${area.name}, Coimbatore`,
    serviceType: service.title,
    provider: {
      "@type": "LocalBusiness",
      name: `John Enterprises - ${area.name}`,
    },
    areaServed: {
      "@type": "AdministrativeArea",
      name: `${area.name}, Coimbatore`,
    },
    description: `Professional ${service.title.toLowerCase()} installation in ${area.name}, Coimbatore. 5-year warranty, free measurement and fast installation for ${area.buildingTypes}.`,
    offers: {
      "@type": "Offer",
      priceCurrency: "INR",
      price: servicePricing.min,
      priceSpecification: {
        "@type": "UnitPriceSpecification",
        price: servicePricing.min,
        priceCurrency: "INR",
        unitText: servicePricing.unit,
      },
    },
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
        name: service.title,
        item: `${brand.baseUrl}/location/coimbatore/${service.slug}`,
      },
      {
        "@type": "ListItem",
        position: 4,
        name: area.name,
        item: `${brand.baseUrl}/location/coimbatore/areas/${area.slug}/${service.slug}`,
      },
    ],
  };

  const faqSchemaData = buildFAQSchema(faqs);

  // Service tailored intro sentences
  let serviceSpecificIntro = "";
  if (serviceSlug === "balcony-safety-nets") {
    serviceSpecificIntro = `Our heavy-duty, UV-stabilised HDPE balcony safety nets are tailored for ${area.name} homes, providing certified fall protection for children and pets without restricting the pleasant breeze from the Nilgiri foothills.`;
  } else if (serviceSlug === "pigeon-safety-nets") {
    serviceSpecificIntro = `Our 25 mm translucent pigeon safety nets provide an impermeable bird barrier for ${area.name} apartment balconies and AC compressor ledges, eliminating nesting mess and health concerns while keeping 95%+ natural daylight intact.`;
  } else {
    serviceSpecificIntro = `Our 316 marine-grade invisible grills provide an uncompromised blend of structural safety and unobstructed open views, satisfying the strict aesthetic guidelines of gated societies and apartment associations across ${area.name}.`;
  }

  return (
    <div className="min-h-screen bg-slate-50 pt-28 lg:pt-20 pb-16">
      {/* JSON-LD Schemas */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchemaData) }}
      />

      <div className="container-large">
        {/* Breadcrumb Trail */}
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-1.5 text-xs text-slate-500 font-semibold mb-5 bg-white border border-slate-200 rounded-[3px] px-3.5 py-2 shadow-2xs"
        >
          <Link
            href="/"
            className="hover:text-blue-600 transition-colors flex items-center gap-1"
          >
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
          <Link
            href="/location/coimbatore"
            className="hover:text-blue-600 transition-colors"
          >
            Coimbatore
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
          <Link
            href={`/location/coimbatore/${service.slug}`}
            className="hover:text-blue-600 transition-colors"
          >
            {service.title}
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
          <span className="text-slate-900 font-bold">{area.name}</span>
        </nav>

        {/* Hero Card */}
        <div className="bg-white border-2 border-slate-200 rounded-[3px] p-6 sm:p-8 md:p-10 mb-8 shadow-xs">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[2px] bg-blue-100 border border-blue-200 text-blue-800 text-xs font-black uppercase tracking-wider mb-4">
            <MapPin className="w-3.5 h-3.5" />
            <span>
              {area.name}, Coimbatore • Professional Installation
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl md:text-5xl font-black text-slate-900 tracking-tight leading-tight mb-4">
            {service.title} in {area.name}, Coimbatore
          </h1>

          <p className="text-xs sm:text-sm md:text-base text-slate-700 font-medium max-w-3xl leading-relaxed mb-4">
            {area.intro}
          </p>

          <p className="text-xs sm:text-sm md:text-base text-slate-600 font-medium max-w-3xl leading-relaxed mb-6">
            {serviceSpecificIntro}
          </p>

          {/* Quick Specification Pills */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mb-6 pt-4 border-t border-slate-100">
            <div className="flex items-center gap-2 p-2.5 bg-slate-50 border border-slate-200 rounded-[3px]">
              <ShieldCheck className="w-4 h-4 text-blue-600 shrink-0" />
              <span className="text-xs font-bold text-slate-800">
                5-Year Warranty
              </span>
            </div>
            <div className="flex items-center gap-2 p-2.5 bg-slate-50 border border-slate-200 rounded-[3px]">
              <Sparkles className="w-4 h-4 text-blue-600 shrink-0" />
              <span className="text-xs font-bold text-slate-800">
                {servicePricing.displayRate}
              </span>
            </div>
            <div className="flex items-center gap-2 p-2.5 bg-slate-50 border border-slate-200 rounded-[3px]">
              <Wrench className="w-4 h-4 text-blue-600 shrink-0" />
              <span className="text-xs font-bold text-slate-800">
                Free Site Visit
              </span>
            </div>
            <div className="flex items-center gap-2 p-2.5 bg-slate-50 border border-slate-200 rounded-[3px]">
              <Clock className="w-4 h-4 text-blue-600 shrink-0" />
              <span className="text-xs font-bold text-slate-800">
                Same-Day Available
              </span>
            </div>
          </div>

          {/* CTAs */}
          <div className="flex flex-wrap gap-3 pt-2">
            <Button
              variant="call"
              size="sm"
              asChild
              className="h-9 sm:h-10 text-xs sm:text-sm font-black"
            >
              <a href={phoneHref} className="flex items-center gap-2">
                <Phone className="w-4 h-4" />
                <span>Call {phone}</span>
              </a>
            </Button>
            <Button
              variant="whatsapp"
              size="sm"
              asChild
              className="h-9 sm:h-10 text-xs sm:text-sm font-black"
            >
              <a
                href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
                  `Hi John Enterprises, I would like to get a quote for ${service.title} in ${area.name}, Coimbatore.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp Quote</span>
              </a>
            </Button>
            <Button
              variant="primary"
              size="sm"
              asChild
              className="h-9 sm:h-10 text-xs sm:text-sm font-black"
            >
              <Link href="/contact" className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                <span>Book Free Site Visit</span>
              </Link>
            </Button>
          </div>
        </div>

        {/* Local Context & Architecture Section */}
        <div className="bg-white border-2 border-slate-200 rounded-[3px] p-6 sm:p-8 mb-8 shadow-xs">
          <div className="flex items-center gap-2 text-xs font-black text-blue-700 uppercase tracking-wider mb-2">
            <Building2 className="w-4 h-4" />
            <span>Local Context & Environmental Factors in {area.name}</span>
          </div>

          <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight mb-4">
            Custom Safety Engineering for {area.name} Properties
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div className="border border-slate-200 rounded-[3px] p-4 bg-slate-50">
              <h3 className="text-xs font-black uppercase text-slate-700 tracking-wider mb-1.5 flex items-center gap-1.5">
                <Building2 className="w-3.5 h-3.5 text-blue-600" />
                Building Types Served
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 font-medium leading-relaxed">
                Specialized installations for {area.buildingTypes}. Every fixture
                is anchored cleanly into structural concrete or reinforced beams
                to maintain masonry integrity.
              </p>
            </div>

            <div className="border border-slate-200 rounded-[3px] p-4 bg-slate-50">
              <h3 className="text-xs font-black uppercase text-slate-700 tracking-wider mb-1.5 flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-blue-600" />
                Neighborhood Landmarks
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 font-medium leading-relaxed">
                Fast dispatch covering residential layouts {area.landmarks}.
                Our local technicians arrive with all necessary tools for quick
                measurement and on-site evaluation.
              </p>
            </div>

            <div className="border border-slate-200 rounded-[3px] p-4 bg-slate-50">
              <h3 className="text-xs font-black uppercase text-slate-700 tracking-wider mb-1.5 flex items-center gap-1.5">
                <AlertTriangle className="w-3.5 h-3.5 text-amber-600" />
                Common Local Challenge
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 font-medium leading-relaxed">
                Engineered specifically to solve {area.localProblem}. We use
                heavy-duty tensioning and tight boundary anchors to prevent gaps
                and resist localized weather strain.
              </p>
            </div>
          </div>

          {/* Why Residents Choose Us */}
          <div className="border-t border-slate-100 pt-5">
            <h3 className="text-sm sm:text-base font-black text-slate-900 mb-3">
              Why {area.name} Residents Choose John Enterprises
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm text-slate-700">
              <div className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-blue-600 mt-0.5 shrink-0" />
                <span>
                  <strong>Rapid Response Across {area.name}:</strong> Same-day
                  site visits and measurements throughout {area.landmarks} with
                  zero call-out fees.
                </span>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-blue-600 mt-0.5 shrink-0" />
                <span>
                  <strong>Apartment Association Compliant:</strong> Sleek,
                  non-intrusive installations that preserve building elevation
                  and fulfill society safety rules.
                </span>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-blue-600 mt-0.5 shrink-0" />
                <span>
                  <strong>Engineered for {area.localProblem}:</strong> Tailored
                  mesh gauge and anchoring calibrated for {area.name}&apos;s wind
                  conditions and pest patterns.
                </span>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-blue-600 mt-0.5 shrink-0" />
                <span>
                  <strong>Transparent Direct Pricing:</strong> Clear square-foot
                  rates from {servicePricing.displayRate} with no hidden labor,
                  hardware, or travel costs.
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Pricing & Technical Specifications Section */}
        <div className="bg-white border-2 border-slate-200 rounded-[3px] p-6 sm:p-8 mb-8 shadow-xs">
          <div className="flex items-center gap-2 text-xs font-black text-blue-700 uppercase tracking-wider mb-2">
            <Sparkles className="w-4 h-4" />
            <span>Transparent Square-Foot Pricing</span>
          </div>

          <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight mb-2">
            Pricing for {service.title} in {area.name}
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 font-medium mb-6">
            All prices are based on actual net square footage installed. No
            surprise fees or hidden surcharges.
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Price Highlight Card */}
            <div className="lg:col-span-1 bg-blue-50 border-2 border-blue-200 rounded-[3px] p-5 flex flex-col justify-between">
              <div>
                <span className="text-[11px] font-black uppercase text-blue-700 tracking-wider">
                  Standard Installed Rate
                </span>
                <div className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight mt-1 mb-2">
                  {servicePricing.displayRate}
                </div>
                <p className="text-xs text-slate-600 font-medium mb-4">
                  Includes raw materials, perimeter frame, stainless steel
                  anchors, expert drilling, tensioning, and 5-year replacement
                  warranty.
                </p>
              </div>

              <div className="pt-3 border-t border-blue-200/80">
                <Button
                  variant="primary"
                  size="sm"
                  asChild
                  className="w-full text-xs font-black h-9"
                >
                  <Link href="/contact">Book Free Site Measurement</Link>
                </Button>
              </div>
            </div>

            {/* Specifications & Inclusions */}
            <div className="lg:col-span-2 border border-slate-200 rounded-[3px] p-5 bg-white">
              <h3 className="text-sm font-black text-slate-900 mb-3 flex items-center gap-2">
                <Layers className="w-4 h-4 text-blue-600" />
                Technical Specifications & Inclusions
              </h3>
              <ul className="space-y-2.5 text-xs sm:text-sm text-slate-700">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                  <span>
                    <strong>Material:</strong> {servicePricing.materialNote}
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                  <span>
                    <strong>Framework:</strong> {servicePricing.frameNote}
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                  <span>
                    <strong>Load Testing:</strong> {servicePricing.tensileNote}
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                  <span>
                    <strong>Warranty:</strong> 5-year written certificate
                    covering degradation, tears, and anchor stability.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                  <span>
                    <strong>Site Visit:</strong> 100% free measurement in{" "}
                    {area.name} with exact quote before starting work.
                  </span>
                </li>
              </ul>
            </div>
          </div>

          {/* Typical Cost Estimates for Homeowners */}
          <div className="mt-6 pt-5 border-t border-slate-100">
            <h4 className="text-xs font-black uppercase text-slate-700 tracking-wider mb-3">
              Estimated Total Cost for Common Balcony Sizes in {area.name}
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <div className="p-3 bg-slate-50 border border-slate-200 rounded-[3px]">
                <div className="font-bold text-slate-900 mb-1">
                  Compact Balcony (40–60 sq.ft)
                </div>
                <div className="text-slate-600">
                  Approx. ₹{(40 * servicePricing.min).toLocaleString("en-IN")} – ₹
                  {(60 * servicePricing.max).toLocaleString("en-IN")} total
                </div>
              </div>
              <div className="p-3 bg-slate-50 border border-slate-200 rounded-[3px]">
                <div className="font-bold text-slate-900 mb-1">
                  Standard Flat Balcony (60–90 sq.ft)
                </div>
                <div className="text-slate-600">
                  Approx. ₹{(60 * servicePricing.min).toLocaleString("en-IN")} – ₹
                  {(90 * servicePricing.max).toLocaleString("en-IN")} total
                </div>
              </div>
              <div className="p-3 bg-slate-50 border border-slate-200 rounded-[3px]">
                <div className="font-bold text-slate-900 mb-1">
                  Large Balcony / Utility (90–140 sq.ft)
                </div>
                <div className="text-slate-600">
                  Approx. ₹{(90 * servicePricing.min).toLocaleString("en-IN")} – ₹
                  {(140 * servicePricing.max).toLocaleString("en-IN")} total
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 4-Step Installation Process */}
        <div className="bg-white border-2 border-slate-200 rounded-[3px] p-6 sm:p-8 mb-8 shadow-xs">
          <div className="flex items-center gap-2 text-xs font-black text-blue-700 uppercase tracking-wider mb-2">
            <Wrench className="w-4 h-4" />
            <span>Installation Workflow</span>
          </div>

          <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight mb-2">
            4-Step {service.title} Installation Process in {area.name}
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 font-medium mb-6">
            Our systematic approach ensures swift execution, zero structural
            damage, and complete compliance with local building requirements.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-4 bg-slate-50 border border-slate-200 rounded-[3px]">
              <div className="w-7 h-7 bg-blue-600 text-white text-xs font-black flex items-center justify-center rounded-[2px] mb-3">
                1
              </div>
              <h3 className="text-sm font-black text-slate-900 mb-1.5">
                Free Site Visit in {area.name}
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed font-medium">
                Our local technician visits your home in {area.name} ({area.landmarks})
                at your convenient time to inspect opening dimensions, railing
                points, and wall strength.
              </p>
            </div>

            <div className="p-4 bg-slate-50 border border-slate-200 rounded-[3px]">
              <div className="w-7 h-7 bg-blue-600 text-white text-xs font-black flex items-center justify-center rounded-[2px] mb-3">
                2
              </div>
              <h3 className="text-sm font-black text-slate-900 mb-1.5">
                Laser Measurement
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed font-medium">
                We take precise laser and tape measurements to compute the exact
                net square footage. We explain material specifications, mesh
                sizes, and aesthetic choices.
              </p>
            </div>

            <div className="p-4 bg-slate-50 border border-slate-200 rounded-[3px]">
              <div className="w-7 h-7 bg-blue-600 text-white text-xs font-black flex items-center justify-center rounded-[2px] mb-3">
                3
              </div>
              <h3 className="text-sm font-black text-slate-900 mb-1.5">
                Fixed Written Quote
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed font-medium">
                You receive a clear, itemised quote based on {servicePricing.displayRate}.
                Price is confirmed before installation begins, with no unexpected
                add-ons.
              </p>
            </div>

            <div className="p-4 bg-slate-50 border border-slate-200 rounded-[3px]">
              <div className="w-7 h-7 bg-blue-600 text-white text-xs font-black flex items-center justify-center rounded-[2px] mb-3">
                4
              </div>
              <h3 className="text-sm font-black text-slate-900 mb-1.5">
                Installation & Testing
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed font-medium">
                Our team drills stainless steel anchors, installs the border
                system, tensions the barrier, and executes manual load tests
                before handing over the 5-year warranty certificate.
              </p>
            </div>
          </div>
        </div>

        {/* Localized FAQ Section */}
        <div className="bg-white border-2 border-slate-200 rounded-[3px] p-6 sm:p-8 mb-8 shadow-xs">
          <div className="mb-6">
            <div className="flex items-center gap-2 text-xs font-black text-blue-700 uppercase tracking-wider mb-2">
              <ShieldCheck className="w-4 h-4" />
              <span>Got Questions?</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
              Frequently Asked Questions in {area.name}
            </h2>
            <p className="text-xs text-slate-500 font-medium mt-1">
              Clear, transparent answers tailored to {area.name} homeowners and
              residents.
            </p>
          </div>

          <FAQSchema items={faqs} />
        </div>

        {/* Embedded Map / Coverage Card */}
        {area.coordinates && (
          <div className="bg-white border-2 border-slate-200 rounded-[3px] p-6 sm:p-8 mb-8 shadow-xs">
            <div className="flex items-center gap-2 text-xs font-black text-blue-700 uppercase tracking-wider mb-2">
              <MapPin className="w-4 h-4" />
              <span>Service Coverage Map</span>
            </div>

            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h2 className="text-xl font-black text-slate-900 tracking-tight mb-1">
                  Serving {area.name} & Adjacent Coimbatore Localities
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 font-medium">
                  Covering residential communities {area.landmarks}.
                  Geographic center: {area.coordinates.lat}° N,{" "}
                  {area.coordinates.lng}° E.
                </p>
              </div>

              <div className="shrink-0">
                <Button variant="outlinePrimary" size="sm" asChild>
                  <a
                    href={`https://maps.google.com/?q=${area.coordinates.lat},${area.coordinates.lng}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>Open in Google Maps</span>
                  </a>
                </Button>
              </div>
            </div>
          </div>
        )}

        {/* Nearby Areas Section */}
        <div className="bg-white border-2 border-slate-200 rounded-[3px] p-6 sm:p-8 mb-8 shadow-xs">
          <div className="flex items-center justify-between mb-4 pb-2 border-b border-slate-100">
            <div>
              <h2 className="text-xl font-black text-slate-900 tracking-tight">
                Nearby Areas in Coimbatore
              </h2>
              <p className="text-xs text-slate-500 font-medium">
                We also offer {service.title.toLowerCase()} installation across
                neighboring Coimbatore localities:
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {area.nearbyAreas.map((nearbySlug) => {
              const nearby = getAreaBySlug(nearbySlug);
              if (!nearby) return null;
              return (
                <Link
                  key={nearby.slug}
                  href={`/location/coimbatore/areas/${nearby.slug}/${service.slug}`}
                  className="group p-4 bg-slate-50 border border-slate-200 rounded-[3px] hover:border-blue-600 hover:shadow-xs transition-all"
                >
                  <div className="text-xs font-black uppercase text-blue-700 tracking-wider mb-1">
                    {nearby.name}
                  </div>
                  <div className="text-sm font-black text-slate-900 group-hover:text-blue-600 transition-colors flex items-center justify-between">
                    <span>
                      {service.title} in {nearby.name}
                    </span>
                    <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-blue-600 transition-colors shrink-0" />
                  </div>
                  <p className="text-xs text-slate-500 font-medium mt-1.5 line-clamp-2">
                    Serving residential properties {nearby.landmarks}.
                  </p>
                </Link>
              );
            })}
          </div>
        </div>

        {/* Navigation & Hub Links */}
        <div className="bg-slate-900 text-white rounded-[3px] p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-sm">
          <div>
            <div className="text-xs font-black uppercase tracking-wider text-blue-400 mb-1">
              Explore More of John Enterprises
            </div>
            <h3 className="text-xl font-black text-white tracking-tight mb-2">
              Looking for Other Safety Net Services in Coimbatore?
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 max-w-xl font-medium">
              We provide bird protection, child safety nets, invisible grills,
              cloth drying hangers, and sports practice nets across all Coimbatore
              neighborhoods.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 shrink-0 w-full md:w-auto">
            <Button
              variant="white"
              size="sm"
              asChild
              className="text-xs font-bold"
            >
              <Link href="/location/coimbatore">
                View all Coimbatore services →
              </Link>
            </Button>
            <Button
              variant="primary"
              size="sm"
              asChild
              className="text-xs font-black"
            >
              <Link href={`/location/coimbatore/${service.slug}`}>
                Learn more about {service.title} in Coimbatore →
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
