import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  Phone,
  MessageCircle,
  ShieldCheck,
  CheckCircle2,
  Clock,
  MapPin,
  ArrowRight,
  ChevronRight,
  Home,
  Award,
  Camera,
  ExternalLink,
} from "lucide-react";
import {
  coimbatoreServices,
  getServiceBySlug,
  getPriorityAreaHubs,
  type CoimbatoreService,
} from "@/lib/coimbatore-data";
import { CoimbatoreCostEstimator } from "@/components/ui/coimbatore-cost-estimator";
import {
  isReady,
  defaultContact,
  coimbatoreContact,
  brand,
} from "@/lib/siteConfig";
import { FAQSchema, buildFAQSchema } from "@/components/ui/faq-schema";
import { tamilContent, tamilContentApproved } from "@/lib/tamil-content";
import { CoimbatoreEnquiryForm } from "@/components/ui/coimbatore-enquiry-form";
import { ProjectGallery } from "@/components/ui/project-gallery";

type Props = {
  params: Promise<{ service: string }>;
};

// ─── Static Generation ────────────────────────────────────────────────────────
export async function generateStaticParams() {
  return coimbatoreServices.map((service) => ({
    service: service.slug,
  }));
}

// ─── Metadata ─────────────────────────────────────────────────────────────────
export async function generateMetadata(props: Props): Promise<Metadata> {
  const params = await props.params;
  const service = getServiceBySlug(params.service);

  if (!service) {
    return {
      title: "Service Not Found | John Enterprises",
    };
  }

  const imageUrl = `${brand.baseUrl}/Invisible%20Grill%20Balcony%20Safety%20Nets.jpg`;

  return {
    title: service.metaTitle,
    description: service.metaDescription,
    alternates: {
      canonical: `${brand.baseUrl}/location/coimbatore/${service.slug}`,
    },
    openGraph: {
      title: service.metaTitle,
      description: service.metaDescription,
      url: `${brand.baseUrl}/location/coimbatore/${service.slug}`,
      siteName: brand.name,
      locale: "en_IN",
      type: "website",
      images: [{ url: imageUrl, alt: service.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: service.metaTitle,
      description: service.metaDescription,
      images: [imageUrl],
    },
  };
}

// ─── Tamil Mapping ────────────────────────────────────────────────────────────
const tamilSlugMap: Record<string, "balconyNets" | "pigeonNets" | "invisibleGrills"> = {
  "balcony-safety-nets": "balconyNets",
  "pigeon-safety-nets": "pigeonNets",
  "invisible-grills": "invisibleGrills",
};

export default async function CoimbatoreServicePage(props: Props) {
  const params = await props.params;
  const service = getServiceBySlug(params.service);

  if (!service) {
    notFound();
  }

  // Contact resolution using siteConfig isReady()
  const phone = isReady(coimbatoreContact.phone) ? coimbatoreContact.phone : defaultContact.phone;
  const phoneHref = isReady(coimbatoreContact.phoneHref) ? coimbatoreContact.phoneHref : defaultContact.phoneHref;
  const whatsappNumber = isReady(coimbatoreContact.whatsapp) ? coimbatoreContact.whatsapp : defaultContact.whatsapp;
  const whatsappHref = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    `Hi John Enterprises, I want to inquire about ${service.title} in Coimbatore. Please provide details.`
  )}`;

  // Related services lookup
  const relatedServices = service.relatedSlugs
    .map((slug) => coimbatoreServices.find((s) => s.slug === slug))
    .filter((s): s is CoimbatoreService => Boolean(s));

  // Tamil content resolution
  const tamilKey = tamilSlugMap[service.slug];
  const tamilData = tamilKey ? tamilContent[tamilKey] : null;

  // Comparison alternative label fallback
  const altHeaderLabel = service.comparisonRows[0]?.altLabel || "Alternative";

  // ─── JSON-LD Structured Data (Unified @id Graph + Offer + HowTo) ──────────
  const businessId = `${brand.baseUrl}/location/coimbatore#business`;
  const pageUrl = `${brand.baseUrl}/location/coimbatore/${service.slug}`;
  const isNetPriced = [
    "balcony-safety-nets",
    "pigeon-safety-nets",
    "child-safety-nets",
    "pet-safety-nets",
    "duct-area-nets",
    "terrace-top-safety-nets",
  ].includes(service.slug);
  const isGrillPriced = [
    "invisible-grills",
    "staircase-invisible-grills",
  ].includes(service.slug);
  const priceRangeObj = isGrillPriced
    ? { min: 110, max: 160 }
    : isNetPriced
      ? { min: 18, max: 28 }
      : null;

  const localBusinessSchema: Record<string, any> = {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    "@id": businessId,
    name: brand.name,
    url: `${brand.baseUrl}/location/coimbatore`,
    image: brand.logoUrl,
    priceRange: "₹₹",
    telephone: phone,
    email: defaultContact.email,
    areaServed: {
      "@type": "City",
      name: "Coimbatore",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: coimbatoreContact.coordinates.lat,
      longitude: coimbatoreContact.coordinates.lng,
    },
  };

  if (isReady(coimbatoreContact.address)) {
    localBusinessSchema.address = {
      "@type": "PostalAddress",
      streetAddress: coimbatoreContact.address,
      addressLocality: "Coimbatore",
      addressRegion: "Tamil Nadu",
      addressCountry: "IN",
    };
  }

  const serviceSchema: Record<string, any> = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${pageUrl}#service`,
    name: `${service.title} in Coimbatore`,
    serviceType: service.title,
    description: service.shortAnswer,
    url: pageUrl,
    provider: { "@id": businessId },
    areaServed: [
      { "@type": "City", name: "Coimbatore" },
      ...getPriorityAreaHubs().map((a) => ({
        "@type": "Place",
        name: `${a.name}, Coimbatore`,
      })),
    ],
    ...(priceRangeObj && {
      offers: {
        "@type": "Offer",
        url: pageUrl,
        priceCurrency: "INR",
        availability: "https://schema.org/InStock",
        priceSpecification: {
          "@type": "UnitPriceSpecification",
          priceCurrency: "INR",
          minPrice: service.slug === "pet-safety-nets" ? priceRangeObj.max : priceRangeObj.min,
          maxPrice: priceRangeObj.max,
          unitText: "per square foot",
        },
      },
    }),
  };

  const howToSchema = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: `How ${service.title} Are Installed in Coimbatore`,
    description: `Step-by-step installation process for ${service.title.toLowerCase()} by John Enterprises in Coimbatore.`,
    step: service.installSteps.map((s, idx) => ({
      "@type": "HowToStep",
      position: idx + 1,
      name: s.step,
      text: s.desc,
    })),
  };

  const priorityAreaHubs = getPriorityAreaHubs();
  const showEstimator = [
    "balcony-safety-nets",
    "invisible-grills",
    "pigeon-safety-nets",
    "child-safety-nets",
    "pet-safety-nets",
  ].includes(service.slug);
  const estimatorDefaultKey = showEstimator
    ? (service.slug as
        | "balcony-safety-nets"
        | "invisible-grills"
        | "pigeon-safety-nets"
        | "child-safety-nets"
        | "pet-safety-nets")
    : "balcony-safety-nets";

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
    ],
  };

  const faqSchema = buildFAQSchema(service.faqs);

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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }}
      />

      <div className="container-large">
        {/* 1. Breadcrumb Navigation */}
        <nav aria-label="Breadcrumb" className="mb-4">
          <ol className="flex items-center gap-1.5 text-xs font-semibold text-slate-500 flex-wrap">
            <li>
              <Link
                href="/"
                className="flex items-center gap-1 text-slate-600 hover:text-blue-600 transition-colors"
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
                className="text-slate-600 hover:text-blue-600 transition-colors"
              >
                Coimbatore
              </Link>
            </li>
            <li>
              <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            </li>
            <li className="text-slate-900 font-bold" aria-current="page">
              {service.title}
            </li>
          </ol>
        </nav>

        {/* ─── Hero Card ──────────────────────────────────────────────────────── */}
        <div className="bg-white border-2 border-slate-300 rounded-[3px] p-6 sm:p-8 md:p-10 mb-8 shadow-xs">
          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-[2px] bg-blue-100 border border-blue-200 text-blue-800 text-xs font-black uppercase tracking-wider mb-4">
              <MapPin className="w-3.5 h-3.5" />
              Coimbatore Installation Service
            </div>

            {/* 2. H1 */}
            <h1 className="text-2xl sm:text-4xl md:text-5xl font-black text-slate-900 tracking-tight leading-tight mb-4">
              {service.h1}
            </h1>

            {/* 3. Short Answer Paragraph in Highlighted Box */}
            <div className="bg-blue-50 border-l-4 border-blue-600 p-4 sm:p-5 rounded-[2px] mb-6">
              <p className="text-sm sm:text-base font-semibold text-slate-800 leading-relaxed">
                {service.shortAnswer}
              </p>
            </div>

            {/* Mobile-First Primary Call & WhatsApp CTAs */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6 sm:max-w-lg">
              <a
                href={phoneHref}
                className="h-12 px-6 rounded-[3px] bg-red-600 hover:bg-red-700 active:bg-red-800 text-white font-black text-xs sm:text-sm uppercase tracking-wider flex items-center justify-center gap-2.5 shadow-sm transition-all"
                aria-label={`Call John Enterprises at ${phone}`}
              >
                <Phone className="w-4 h-4 fill-white" />
                <span>Call {phone}</span>
              </a>

              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="h-12 px-6 rounded-[3px] bg-[#25D366] hover:bg-[#20bd5a] active:bg-[#1fa851] text-white font-black text-xs sm:text-sm uppercase tracking-wider flex items-center justify-center gap-2.5 shadow-sm transition-all"
                aria-label="Chat with John Enterprises on WhatsApp"
              >
                <MessageCircle className="w-4 h-4 fill-white" />
                <span>WhatsApp Quote</span>
              </a>
            </div>

            {/* Quick Guarantees */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-6 border-t border-slate-200">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-blue-600 shrink-0" />
                <span className="text-xs sm:text-sm font-bold text-slate-800">5-Year Written Warranty</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0" />
                <span className="text-xs sm:text-sm font-bold text-slate-800">Free Site Visit</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-blue-600 shrink-0" />
                <span className="text-xs sm:text-sm font-bold text-slate-800">2–4 Hr Installation</span>
              </div>
              <div className="flex items-center gap-2">
                <Award className="w-4 h-4 text-blue-600 shrink-0" />
                <span className="text-xs sm:text-sm font-bold text-slate-800">High-Tensile Hardware</span>
              </div>
            </div>
          </div>
        </div>

        {/* ─── Main Content Grid ──────────────────────────────────────────────── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-12">
          <div className="lg:col-span-8 space-y-10">
            {/* 4. 'Why Coimbatore homes need this' section */}
            <section className="bg-white border-2 border-slate-300 rounded-[3px] p-6 sm:p-8 shadow-xs">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-[2px] bg-slate-100 text-slate-700 text-xs font-black uppercase tracking-wider mb-2">
                Local Context
              </div>
              <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight mb-4">
                Why Coimbatore Homes Need {service.title}
              </h2>
              <p className="text-sm sm:text-base text-slate-700 font-medium leading-relaxed">
                {service.whyCoimbatore}
              </p>
            </section>

            {/* 5. Materials & Specifications Table */}
            <section className="bg-white border-2 border-slate-300 rounded-[3px] p-6 sm:p-8 shadow-xs">
              <div className="mb-4">
                <span className="text-xs font-black text-blue-600 uppercase tracking-widest block mb-1">
                  Engineered Durability
                </span>
                <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
                  Materials &amp; Technical Specifications
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 font-medium mt-1">
                  Genuine industrial-grade components installed with precision hardware.
                </p>
              </div>

              <div className="border border-slate-200 rounded-[3px] overflow-hidden">
                <table className="w-full text-left border-collapse text-xs sm:text-sm">
                  <tbody>
                    {service.materials.map((mat, i) => (
                      <tr
                        key={i}
                        className={i % 2 === 0 ? "bg-slate-50" : "bg-white"}
                      >
                        <th
                          scope="row"
                          className="py-3 px-4 sm:px-5 font-black text-slate-900 border-b border-slate-200 w-1/3 sm:w-2/5"
                        >
                          {mat.label}
                        </th>
                        <td className="py-3 px-4 sm:px-5 font-semibold text-slate-700 border-b border-slate-200">
                          {mat.value}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            {/* 6. Pricing Table & Note */}
            <section className="bg-white border-2 border-slate-300 rounded-[3px] p-6 sm:p-8 shadow-xs">
              <div className="mb-4">
                <span className="text-xs font-black text-blue-600 uppercase tracking-widest block mb-1">
                  Transparent Pricing
                </span>
                <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
                  Installation Rates &amp; Packages in Coimbatore
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 font-medium mt-1 leading-relaxed">
                  {service.pricingNote}
                </p>
              </div>

              <div className="border border-slate-200 rounded-[3px] overflow-hidden mb-4">
                <table className="w-full text-left border-collapse text-xs sm:text-sm">
                  <thead>
                    <tr className="bg-slate-900 text-white">
                      <th className="py-3 px-4 sm:px-5 font-black uppercase tracking-wider text-xs">
                        Installation Type
                      </th>
                      <th className="py-3 px-4 sm:px-5 font-black uppercase tracking-wider text-xs">
                        Price Range
                      </th>
                      <th className="py-3 px-4 sm:px-5 font-black uppercase tracking-wider text-xs hidden sm:table-cell">
                        Included Features
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {service.pricingRows.map((row, i) => (
                      <tr
                        key={i}
                        className={`border-b border-slate-200 ${
                          i % 2 === 0 ? "bg-white" : "bg-slate-50"
                        }`}
                      >
                        <td className="py-3.5 px-4 sm:px-5 font-black text-slate-900">
                          {row.type}
                          <div className="text-[11px] text-slate-500 font-normal sm:hidden mt-0.5">
                            {row.notes}
                          </div>
                        </td>
                        <td className="py-3.5 px-4 sm:px-5 font-black text-blue-700 whitespace-nowrap">
                          {row.priceRange}
                        </td>
                        <td className="py-3.5 px-4 sm:px-5 font-medium text-slate-600 hidden sm:table-cell">
                          {row.notes}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <p className="text-[11px] text-slate-500 font-medium">
                * Note: Final total cost is calculated strictly on measured square footage with zero hidden labour fees. Book a free site measurement to get an accurate written quote.
              </p>
            </section>

            {/* 7. Installation Process Steps */}
            <section className="bg-white border-2 border-slate-300 rounded-[3px] p-6 sm:p-8 shadow-xs">
              <div className="mb-6">
                <span className="text-xs font-black text-blue-600 uppercase tracking-widest block mb-1">
                  Step-by-Step Procedure
                </span>
                <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
                  How We Install {service.title} in Coimbatore
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 font-medium mt-1">
                  Strict safety protocols with industrial-grade tools and zero structural wall damage.
                </p>
              </div>

              <div className="space-y-4">
                {service.installSteps.map((step, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-4 p-4 rounded-[3px] border border-slate-200 bg-slate-50"
                  >
                    <div className="w-8 h-8 rounded-[2px] bg-blue-600 text-white font-black text-xs flex items-center justify-center shrink-0">
                      {idx + 1}
                    </div>
                    <div>
                      <h3 className="text-sm font-black text-slate-900 mb-1">
                        {step.step}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-600 font-medium leading-relaxed">
                        {step.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* 8. Warranty Note */}
            <section className="bg-blue-50 border-2 border-blue-200 rounded-[3px] p-6 sm:p-8">
              <div className="flex items-start gap-3 sm:gap-4">
                <Award className="w-6 h-6 text-blue-700 shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-base sm:text-lg font-black text-blue-950 mb-1.5">
                    Written Warranty Protection
                  </h3>
                  <p className="text-xs sm:text-sm text-blue-900 font-medium leading-relaxed">
                    {service.warrantyNote}
                  </p>
                </div>
              </div>
            </section>

            {/* 9. Comparison Section */}
            <section className="bg-white border-2 border-slate-300 rounded-[3px] p-6 sm:p-8 shadow-xs">
              <div className="mb-4">
                <span className="text-xs font-black text-blue-600 uppercase tracking-widest block mb-1">
                  Product Comparison
                </span>
                <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
                  {service.comparisonTitle}
                </h2>
              </div>

              <div className="border border-slate-200 rounded-[3px] overflow-hidden">
                <table className="w-full text-left border-collapse text-xs sm:text-sm">
                  <thead>
                    <tr className="bg-slate-900 text-white">
                      <th className="py-3 px-4 sm:px-5 font-black uppercase tracking-wider text-xs">
                        Feature
                      </th>
                      <th className="py-3 px-4 sm:px-5 font-black uppercase tracking-wider text-xs text-blue-300">
                        {service.title}
                      </th>
                      <th className="py-3 px-4 sm:px-5 font-black uppercase tracking-wider text-xs text-slate-300">
                        {altHeaderLabel}
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {service.comparisonRows.map((row, idx) => (
                      <tr
                        key={idx}
                        className={`border-b border-slate-200 ${
                          idx % 2 === 0 ? "bg-white" : "bg-slate-50"
                        }`}
                      >
                        <th
                          scope="row"
                          className="py-3 px-4 sm:px-5 font-black text-slate-900"
                        >
                          {row.feature}
                        </th>
                        <td className="py-3 px-4 sm:px-5 font-bold text-blue-700">
                          {row.thisProduct}
                        </td>
                        <td className="py-3 px-4 sm:px-5 font-medium text-slate-600">
                          {row.alternative}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            {/* 10. Gallery Placeholder */}
            <section className="bg-white border-2 border-slate-300 rounded-[3px] p-6 sm:p-8 shadow-xs">
              <div className="mb-4">
                <span className="text-xs font-black text-blue-600 uppercase tracking-widest block mb-1">
                  Installation Gallery
                </span>
                <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
                  Recent Installations in Coimbatore
                </h2>
              </div>

              <ProjectGallery serviceTitle={service.title} />
            </section>

            {/* 11. FAQs Section */}
            <section className="bg-white border-2 border-slate-300 rounded-[3px] p-6 sm:p-8 shadow-xs">
              <div className="mb-6">
                <span className="text-xs font-black text-blue-600 uppercase tracking-widest block mb-1">
                  Frequently Asked Questions
                </span>
                <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
                  Questions About {service.title} in Coimbatore
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 font-medium mt-1">
                  Everything you need to know about pricing, measurements, installation, and maintenance.
                </p>
              </div>

              <FAQSchema items={service.faqs} />
            </section>

            {/* Tamil Content Block (Only for balcony-safety-nets, pigeon-safety-nets, invisible-grills) */}
            {tamilContentApproved && tamilData && (
              <section lang="ta" className="bg-blue-50 border-2 border-blue-200 rounded-[3px] p-6 sm:p-8">
                <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-[2px] bg-blue-600 text-white text-[11px] font-black uppercase tracking-wider mb-3">
                  தமிழ் தகவல்
                </div>
                <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight mb-3">
                  {tamilData.heading}
                </h2>
                <p className="text-xs sm:text-sm text-slate-700 font-medium leading-relaxed mb-6">
                  {tamilData.body}
                </p>

                <div className="space-y-3 pt-4 border-t border-blue-200">
                  {tamilData.faqs.map((faq, i) => (
                    <div key={i} className="bg-white p-3.5 rounded-[2px] border border-blue-100">
                      <p className="text-xs sm:text-sm font-black text-slate-900 mb-1">
                        {faq.question}
                      </p>
                      <p className="text-xs text-slate-600 font-medium leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* 11b. Interactive Cost Estimator on Core Money Pages */}
            {showEstimator && (
              <section>
                <CoimbatoreCostEstimator
                  defaultService={estimatorDefaultKey}
                  pagePath={`/location/coimbatore/${service.slug}`}
                />
              </section>
            )}

            {/* 11c. Priority Coimbatore Area Hubs (Internal Link Loop) */}
            <section className="bg-white border-2 border-slate-300 rounded-[3px] p-6 sm:p-8 shadow-xs">
              <div className="mb-4">
                <span className="text-xs font-black text-blue-600 uppercase tracking-widest block mb-1">
                  Local Coverage in Coimbatore
                </span>
                <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
                  Areas We Serve for {service.title} in Coimbatore
                </h2>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {priorityAreaHubs.map((hub) => (
                  <Link
                    key={hub.slug}
                    href={`/location/coimbatore/areas/${hub.slug}`}
                    className="p-3 bg-slate-50 border border-slate-200 hover:border-blue-600 hover:bg-blue-50 rounded-[3px] transition-all group flex items-center justify-between"
                  >
                    <span className="text-xs sm:text-sm font-black text-slate-900 group-hover:text-blue-700">
                      {hub.name}
                    </span>
                    <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-blue-600" />
                  </Link>
                ))}
              </div>
            </section>

            {/* 12. Related Services Links */}
            {relatedServices.length > 0 && (
              <section className="bg-white border-2 border-slate-300 rounded-[3px] p-6 sm:p-8 shadow-xs">
                <div className="mb-4">
                  <span className="text-xs font-black text-blue-600 uppercase tracking-widest block mb-1">
                    Related Solutions
                  </span>
                  <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
                    Other Coimbatore Safety Services Homeowners Choose
                  </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {relatedServices.map((rel) => (
                    <Link
                      key={rel.slug}
                      href={`/location/coimbatore/${rel.slug}`}
                      className="p-3.5 border border-slate-200 hover:border-blue-600 rounded-[3px] transition-all group block"
                    >
                      <div className="flex items-center justify-between gap-1 mb-1">
                        <span className="text-sm font-black text-slate-900 group-hover:text-blue-600 transition-colors">
                          {rel.title}
                        </span>
                        <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-blue-600 group-hover:translate-x-0.5 transition-all" />
                      </div>
                      <p className="text-xs text-slate-500 line-clamp-2">
                        {rel.shortAnswer}
                      </p>
                    </Link>
                  ))}
                </div>
              </section>
            )}

            {/* 13. Link to generic service page */}
            <div className="bg-slate-100 border border-slate-300 rounded-[3px] p-4 flex items-center justify-between">
              <span className="text-xs sm:text-sm font-black text-slate-800">
                Looking for technical specifications outside Coimbatore?
              </span>
              <Link
                href={`/services/${service.genericServiceSlug}`}
                className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-blue-700 hover:text-blue-800 hover:underline shrink-0"
              >
                <span>See our {service.title} service details</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* ─── Right Sticky Sidebar: 14. Enquiry Form & CTAs ─────────────────── */}
          <div className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
            {/* Enquiry Form Pre-selecting this service */}
            <CoimbatoreEnquiryForm
              defaultServiceSlug={service.slug}
            />

            {/* Direct Contact Card */}
            <div className="bg-white border-2 border-slate-300 rounded-[3px] p-5 shadow-sm space-y-3">
              <h3 className="text-sm font-black uppercase tracking-wider text-slate-900">
                Speak With an Expert
              </h3>
              <p className="text-xs text-slate-600 font-medium leading-relaxed">
                Have questions regarding dimensions, building association compliance, or immediate installation dates? Call or WhatsApp directly.
              </p>

              <div className="space-y-2 pt-1">
                <a
                  href={phoneHref}
                  className="w-full h-11 px-4 rounded-[3px] bg-red-600 hover:bg-red-700 active:bg-red-800 text-white font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all shadow-xs"
                >
                  <Phone className="w-4 h-4 fill-white" />
                  <span>Call {phone}</span>
                </a>

                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full h-11 px-4 rounded-[3px] bg-[#25D366] hover:bg-[#20bd5a] active:bg-[#1fa851] text-white font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all shadow-xs"
                >
                  <MessageCircle className="w-4 h-4 fill-white" />
                  <span>Chat on WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Quick Facts */}
            <div className="bg-slate-50 border border-slate-200 rounded-[3px] p-4 text-xs space-y-2 text-slate-700 font-medium">
              <div className="font-black uppercase tracking-wider text-[11px] text-slate-900">
                John Enterprises Guarantee
              </div>
              <p>✓ All installations covered by 5-year written warranty.</p>
              <p>✓ UV-stabilised virgin HDPE and 316 marine-grade steel.</p>
              <p>✓ Hilti expansion anchors with zero wall damage.</p>
              <p>✓ Free site inspection across all Coimbatore neighbourhoods.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
