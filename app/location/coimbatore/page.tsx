import type { Metadata } from "next";
import Link from "next/link";
import {
  Phone,
  MessageCircle,
  ShieldCheck,
  CheckCircle2,
  Clock,
  MapPin,
  ArrowRight,
  Sparkles,
  ChevronRight,
  Home,
  Layers,
  Wrench,
  FileText,
  Award,
} from "lucide-react";
import {
  coimbatoreServices,
  coimbatoreAreaData,
  PRIORITY_AREA_HUB_SLUGS,
} from "@/lib/coimbatore-data";
import { CoimbatorePriceCard } from "@/components/ui/coimbatore-price-card";
import { CoimbatoreCostEstimator } from "@/components/ui/coimbatore-cost-estimator";
import {
  isReady,
  defaultContact,
  coimbatoreContact,
  brand,
  pricing,
} from "@/lib/siteConfig";
import { FAQSchema, buildFAQSchema, type FAQSchemaItem } from "@/components/ui/faq-schema";
import { tamilContent, tamilContentApproved } from "@/lib/tamil-content";
import { CoimbatoreEnquiryForm } from "@/components/ui/coimbatore-enquiry-form";

// ─── Metadata ─────────────────────────────────────────────────────────────────
export const metadata: Metadata = {
  title: "Coimbatore Service Areas & Price Guide | John Enterprises",
  description:
    "Full Coimbatore (Kovai) safety net & invisible grill hub: 16 services, sq.ft price card, instant cost estimator & free site visit. Call +91 72000 92393.",
  alternates: {
    canonical: `${brand.baseUrl}/location/coimbatore`,
  },
  openGraph: {
    title: "Coimbatore Service Areas & Price Guide | John Enterprises",
    description:
      "Full Coimbatore (Kovai) safety net & invisible grill hub: 16 services, sq.ft price card, instant cost estimator & free site visit. Call +91 72000 92393.",
    url: `${brand.baseUrl}/location/coimbatore`,
    siteName: brand.name,
    locale: "en_IN",
    type: "website",
    images: [{ url: `${brand.baseUrl}/Invisible%20Grill%20Balcony%20Safety%20Nets.jpg` }]
  },
  twitter: {
    card: "summary_large_image",
    title: "Coimbatore Service Areas & Price Guide | John Enterprises",
    description:
      "Full Coimbatore (Kovai) safety net & invisible grill hub: 16 services, sq.ft price card, instant cost estimator & free site visit. Call +91 72000 92393.",
    images: [`${brand.baseUrl}/Invisible%20Grill%20Balcony%20Safety%20Nets.jpg`]
  }
};

// ─── FAQ Data ─────────────────────────────────────────────────────────────────
const hubFaqs: FAQSchemaItem[] = [
  {
    question: "What safety net services do you offer in Coimbatore?",
    answer:
      "John Enterprises provides 16 specialized safety net and grill installations across Coimbatore: Balcony Safety Nets, 316 Marine Grade Invisible Grills, Pigeon Safety Nets, Child Safety Nets, Pet Safety Nets, Cricket & Sports Practice Nets, Ceiling Cloth Drying Hangers, Duct Area Safety Nets, Monkey Safety Nets, Staircase Invisible Grills, Coconut Tree Safety Nets, Bird Spikes, Mosquito Nets, Industrial & Construction Safety Nets, Terrace Top & Open Area Nets, and Car Parking & Swimming Pool Safety Nets.",
  },
  {
    question: "What is the price of balcony safety nets in Coimbatore?",
    answer: `Balcony safety net installation in Coimbatore costs between ${pricing.balconyNets.currency}${pricing.balconyNets.min} and ${pricing.balconyNets.currency}${pricing.balconyNets.max} per sq.ft, all-inclusive (UV-stabilised HDPE net, border rope, stainless steel anchors, and labour). A standard 60 sq.ft apartment balcony typically costs between ₹1,080 and ₹1,680 total.`,
  },
  {
    question: "What is the price of invisible grills in Coimbatore?",
    answer: `Invisible grills in Coimbatore cost between ${pricing.invisibleGrills.currency}${pricing.invisibleGrills.min} and ${pricing.invisibleGrills.currency}${pricing.invisibleGrills.max} per sq.ft. This rate includes 316 marine-grade stainless steel cables tested to 400kg+ tensile breaking strength, powder-coated aluminium track channels, Hilti expansion anchors, and a 5-year written warranty.`,
  },
  {
    question: "Do you provide free site visits in Coimbatore?",
    answer:
      "Yes. We offer 100% free, zero-obligation site visits and balcony inspections across all neighbourhoods in Coimbatore. Our local technician visits your property, takes exact measurements, assesses anchoring structures, and gives you a clear written quote with no hidden fees.",
  },
  {
    question: "Which areas of Coimbatore do you serve?",
    answer:
      "We serve all neighbourhoods across Coimbatore, including our 10 Tier-1 locations: Saravanampatti, RS Puram, Peelamedu, Gandhipuram, Vadavalli, Race Course, Singanallur, Ganapathy, Sulur, and Kovaipudur, as well as all surrounding residential townships with zero travel surcharge.",
  },
  {
    question: "How long does installation take?",
    answer:
      "A standard apartment balcony safety net takes approximately 2 to 4 hours to install. Invisible grill installations take between 4 and 6 hours depending on balcony width and cable spacing. Multi-balcony apartments and villa projects are completed in a single day.",
  },
  {
    question: "Do your nets and grills have a warranty?",
    answer:
      "Yes. Every balcony safety net and invisible grill installation includes a 5-year written warranty covering UV degradation, cable or netting failure, and anchor pull-out. We repair or replace affected sections free of charge during the warranty term.",
  },
  {
    question: "Can pigeon nets be installed in duct areas in Coimbatore?",
    answer:
      "Yes. We specialize in horizontal and vertical duct area safety net installations for multi-storey Coimbatore apartments. Our certified technicians use rope access equipment to seal ventilation shafts against pigeons and falling debris while keeping natural airflow completely unblocked.",
  },
];

// ─── How it works steps ───────────────────────────────────────────────────────
const howItWorksSteps = [
  {
    number: "01",
    title: "Free Site Visit",
    desc: "Our Coimbatore technician visits your apartment or house at your preferred time to inspect the site with zero service charge.",
    icon: MapPin,
  },
  {
    number: "02",
    title: "Precision Measurement",
    desc: "We take laser measurements of balconies, windows, or shafts and evaluate concrete slab condition for secure anchor points.",
    icon: Layers,
  },
  {
    number: "03",
    title: "Written Quote",
    desc: "You receive an exact, itemized written quote based on confirmed sq.ft dimensions. No surprise fees or extra labour charges.",
    icon: FileText,
  },
  {
    number: "04",
    title: "Professional Installation",
    desc: "Fitted within 2–4 hours using genuine Hilti anchors, 316 stainless hardware, and precision tensioning tools.",
    icon: Wrench,
  },
  {
    number: "05",
    title: "5-Year Warranty",
    desc: "A signed 5-year warranty certificate is handed over upon inspection, guaranteeing material durability and anchor stability.",
    icon: Award,
  },
];

export default function CoimbatoreHubPage() {

  // Contact resolution using siteConfig isReady()
  const phone = isReady(coimbatoreContact.phone) ? coimbatoreContact.phone : defaultContact.phone;
  const phoneHref = isReady(coimbatoreContact.phoneHref) ? coimbatoreContact.phoneHref : defaultContact.phoneHref;
  const whatsappNumber = isReady(coimbatoreContact.whatsapp) ? coimbatoreContact.whatsapp : defaultContact.whatsapp;
  const whatsappHref = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    "Hi John Enterprises, I want to inquire about safety nets and invisible grills in Coimbatore. Please provide details."
  )}`;

  // Filter 10 Tier-1 areas for linking
  const tier1Areas = coimbatoreAreaData.filter((area) => area.tier === 1);

  // ─── JSON-LD Structured Data ────────────────────────────────────────────────
  const localBusinessSchema: Record<string, any> = {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    name: brand.name,
    url: `${brand.baseUrl}/location/coimbatore`,
    image: brand.logoUrl,
    priceRange: "₹₹",
    description:
      "Professional balcony safety nets, invisible grills and pigeon nets in Coimbatore (Kovai). Free site visit across Saravanampatti, RS Puram, Peelamedu, Gandhipuram & all areas.",
    areaServed: [
      "Coimbatore",
      "Saravanampatti",
      "RS Puram",
      "Peelamedu",
      "Gandhipuram",
      "Vadavalli",
      "Race Course",
      "Singanallur",
      "Ganapathy",
      "Sulur",
      "Kovaipudur",
    ],
    geo: {
      "@type": "GeoCoordinates",
      latitude: coimbatoreContact.coordinates.lat,
      longitude: coimbatoreContact.coordinates.lng,
    },
  };

  if (isReady(coimbatoreContact.phone)) {
    localBusinessSchema.telephone = coimbatoreContact.phone;
  }

  if (isReady(coimbatoreContact.address)) {
    localBusinessSchema.address = {
      "@type": "PostalAddress",
      streetAddress: coimbatoreContact.address,
      addressLocality: "Coimbatore",
      addressRegion: "Tamil Nadu",
      addressCountry: "IN",
    };
  }

  if (isReady(coimbatoreContact.openingHours)) {
    localBusinessSchema.openingHours = coimbatoreContact.openingHours;
  }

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
    ],
  };

  const faqSchema = buildFAQSchema(hubFaqs);

  return (
    <div className="min-h-screen bg-slate-50 pt-28 lg:pt-20 pb-16">
      {/* JSON-LD Schemas */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <div className="container-large">
        {/* Breadcrumb Navigation */}
        <nav aria-label="Breadcrumb" className="mb-4">
          <ol className="flex items-center gap-1.5 text-xs font-semibold text-slate-500">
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
            <li className="text-slate-900 font-bold" aria-current="page">
              Coimbatore
            </li>
          </ol>
        </nav>

        {/* ─── Hero Section ──────────────────────────────────────────────────── */}
        <section className="bg-white border-2 border-slate-300 rounded-[3px] p-6 sm:p-8 md:p-10 mb-8 shadow-xs">
          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-[2px] bg-blue-100 border border-blue-200 text-blue-800 text-xs font-black uppercase tracking-wider mb-4">
              <MapPin className="w-3.5 h-3.5" />
              Coimbatore (Kovai) Operations
            </div>

            <h1 className="text-2xl sm:text-4xl md:text-5xl font-black text-slate-900 tracking-tight leading-tight mb-4">
              Safety Nets & Invisible Grills in Coimbatore (Kovai)
            </h1>

            <p className="text-sm sm:text-base md:text-lg text-slate-600 font-medium leading-relaxed mb-6">
              Protect your high-rise balconies, children, and pets with industrial-grade HDPE safety nets
              and marine-grade 316 invisible grills. John Enterprises offers complete installation across
              Saravanampatti, RS Puram, Peelamedu, Gandhipuram, and all Coimbatore neighbourhoods with a
              5-year written warranty and free site measurement.
            </p>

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

            {/* Fast Highlights Bar */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-6 border-t border-slate-200">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-blue-600 shrink-0" />
                <span className="text-xs sm:text-sm font-bold text-slate-800">5-Year Written Warranty</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-blue-600 shrink-0" />
                <span className="text-xs sm:text-sm font-bold text-slate-800">Free Site Inspection</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-blue-600 shrink-0" />
                <span className="text-xs sm:text-sm font-bold text-slate-800">2–4 Hr Fast Installation</span>
              </div>
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-blue-600 shrink-0" />
                <span className="text-xs sm:text-sm font-bold text-slate-800">400kg+ Tested Cables</span>
              </div>
            </div>
          </div>
        </section>

        {/* ─── Coimbatore Price Card & Interactive Cost Estimator ──────────── */}
        <section className="mb-10 space-y-6">
          <CoimbatorePriceCard />
          <CoimbatoreCostEstimator pagePath="/location/coimbatore" />
        </section>

        {/* ─── Services Grid (All 16 Coimbatore Services) ───────────────────── */}
        <section className="mb-12">
          <div className="mb-6">
            <span className="text-xs font-black text-blue-600 uppercase tracking-widest block mb-1">
              Complete Safety Solutions (16 Services)
            </span>
            <h2 className="text-xl sm:text-3xl font-black text-slate-900 tracking-tight">
              Our Safety Nets &amp; Invisible Grill Services in Coimbatore
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 font-medium mt-1">
              Tailored installations for apartments, individual houses, villas, industrial sites, and commercial complexes across Kovai.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {coimbatoreServices.map((service) => {
              let priceDisplay = "Contact for quote";
              if (
                service.slug === "balcony-safety-nets" ||
                service.slug === "pigeon-safety-nets" ||
                service.slug === "child-safety-nets" ||
                service.slug === "pet-safety-nets" ||
                service.slug === "duct-area-nets"
              ) {
                priceDisplay = `${pricing.balconyNets.currency}${pricing.balconyNets.min} – ${pricing.balconyNets.currency}${pricing.balconyNets.max} ${pricing.balconyNets.unit}`;
              } else if (
                service.slug === "invisible-grills" ||
                service.slug === "staircase-invisible-grills"
              ) {
                priceDisplay = `${pricing.invisibleGrills.currency}${pricing.invisibleGrills.min} – ${pricing.invisibleGrills.currency}${pricing.invisibleGrills.max} ${pricing.invisibleGrills.unit}`;
              }

              return (
                <div
                  key={service.slug}
                  className="bg-white border-2 border-slate-300 rounded-[3px] p-5 flex flex-col justify-between hover:border-blue-600 hover:shadow-md transition-all group"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <h3 className="text-base sm:text-lg font-black text-slate-900 group-hover:text-blue-600 transition-colors">
                        {service.title}
                      </h3>
                      <span className="px-2 py-0.5 rounded-[2px] bg-slate-100 border border-slate-200 text-[10px] font-black uppercase tracking-wider text-slate-700 shrink-0">
                        Coimbatore
                      </span>
                    </div>

                    <p className="text-xs text-slate-600 font-medium line-clamp-3 mb-4 leading-relaxed">
                      {service.shortAnswer}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-slate-100 mt-auto">
                    <div className="mb-3">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 block">
                        Estimated Pricing
                      </span>
                      <span className="text-sm font-black text-blue-700">
                        {priceDisplay}
                      </span>
                    </div>

                    <Link
                      href={`/location/coimbatore/${service.slug}`}
                      className="inline-flex items-center justify-between w-full text-xs font-black uppercase tracking-wider text-slate-900 group-hover:text-blue-600 pt-2 border-t border-slate-100 transition-colors"
                    >
                      <span>Explore Specifications</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* ─── How It Works (5 Steps) ───────────────────────────────────────── */}
        <section className="bg-white border-2 border-slate-300 rounded-[3px] p-6 sm:p-8 mb-12 shadow-xs">
          <div className="mb-8">
            <span className="text-xs font-black text-blue-600 uppercase tracking-widest block mb-1">
              Seamless Process
            </span>
            <h2 className="text-xl sm:text-3xl font-black text-slate-900 tracking-tight">
              How It Works: 5 Steps from Visit to Handover
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 font-medium mt-1">
              Zero hassle, accurate laser measurements, and written pricing for homeowners across Coimbatore.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {howItWorksSteps.map((step) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.number}
                  className="bg-slate-50 border border-slate-200 rounded-[3px] p-4 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs font-black text-blue-600 bg-blue-100 px-2 py-0.5 rounded-[2px]">
                        Step {step.number}
                      </span>
                      <Icon className="w-4 h-4 text-slate-500" />
                    </div>
                    <h3 className="text-sm font-black text-slate-900 mb-2">
                      {step.title}
                    </h3>
                    <p className="text-xs text-slate-600 font-medium leading-relaxed">
                      {step.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* ─── Tier-1 Areas Served in Coimbatore ─────────────────────────────── */}
        <section className="mb-12">
          <div className="mb-6">
            <span className="text-xs font-black text-blue-600 uppercase tracking-widest block mb-1">
              Service Coverage
            </span>
            <h2 className="text-xl sm:text-3xl font-black text-slate-900 tracking-tight">
              Serving Coimbatore&apos;s Core Residential &amp; IT Corridors
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 font-medium mt-1">
              Free on-site inspection and rapid same-day quotes across all 10 prime residential areas.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 sm:gap-4">
            {tier1Areas.map((area) => {
              const isPriorityHub = PRIORITY_AREA_HUB_SLUGS.includes(
                area.slug as (typeof PRIORITY_AREA_HUB_SLUGS)[number]
              );
              const cardContent = (
                <>
                  <div className="flex items-center justify-between gap-1 mb-1.5">
                    <span className="text-sm font-black text-slate-900 group-hover:text-blue-600 transition-colors">
                      {area.name}
                    </span>
                    <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-blue-600 group-hover:translate-x-0.5 transition-all" />
                  </div>
                  <p className="text-[11px] text-slate-500 font-medium line-clamp-2">
                    {area.landmarks}
                  </p>
                  <div className="mt-2 text-[10px] font-black uppercase tracking-wider text-blue-600">
                    {isPriorityHub ? "Area Hub & Rates →" : "Free Site Visit"}
                  </div>
                </>
              );

              return isPriorityHub ? (
                <Link
                  key={area.slug}
                  href={`/location/coimbatore/areas/${area.slug}`}
                  className="bg-white border-2 border-slate-200 hover:border-blue-600 rounded-[3px] p-4 transition-all group shadow-2xs block"
                >
                  {cardContent}
                </Link>
              ) : (
                <Link
                  key={area.slug}
                  href="/location/coimbatore/balcony-safety-nets"
                  className="bg-white border-2 border-slate-200 hover:border-blue-600 rounded-[3px] p-4 transition-all group shadow-2xs block"
                >
                  {cardContent}
                </Link>
              );
            })}
          </div>
        </section>

        {/* ─── Tamil Language Block (Conditional on Approval) ────────────────── */}
        {tamilContentApproved && (
          <section lang="ta" className="bg-blue-50 border-2 border-blue-200 rounded-[3px] p-6 sm:p-8 mb-12">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-[2px] bg-blue-600 text-white text-[11px] font-black uppercase tracking-wider mb-3">
              தமிழ் தகவல்
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight mb-3">
              {tamilContent.hub.heading}
            </h2>
            <p className="text-xs sm:text-sm text-slate-700 font-medium leading-relaxed mb-6">
              {tamilContent.hub.body}
            </p>

            <div className="space-y-3 pt-4 border-t border-blue-200">
              {tamilContent.hub.faqs.map((faq, i) => (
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

        {/* ─── Enquiry Form & Immediate Contact Section ─────────────────────── */}
        <section className="mb-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7">
            <CoimbatoreEnquiryForm
              defaultServiceSlug="balcony-safety-nets"
            />
          </div>

          <div className="lg:col-span-5 space-y-4">
            <div className="bg-white border-2 border-slate-300 rounded-[3px] p-5 sm:p-6 shadow-sm">
              <h3 className="text-base sm:text-lg font-black text-slate-900 mb-2">
                Need Immediate Assistance?
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 font-medium leading-relaxed mb-4">
                Call our direct line or WhatsApp our engineering team directly to receive instant measurements advice, quotation estimates, or urgent safety net setups.
              </p>

              <div className="space-y-2.5">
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

            <div className="bg-slate-100 border border-slate-300 rounded-[3px] p-5 space-y-3">
              <h4 className="text-xs font-black uppercase tracking-wider text-slate-800">
                Why Coimbatore Families Trust Us
              </h4>
              <ul className="text-xs font-medium text-slate-700 space-y-2">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                  <span>Virgin HDPE monofilament with 5+ years guaranteed UV resistance</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                  <span>316 Marine Grade cables tested up to 400kg+ breaking tension</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                  <span>Hilti concrete expansion bolts drilled with zero structural cracks</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                  <span>Free written warranty certificate provided upon completion</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* ─── Frequently Asked Questions (8 Questions) ─────────────────────── */}
        <section className="mb-12 bg-white border-2 border-slate-300 rounded-[3px] p-6 sm:p-8 shadow-xs">
          <div className="mb-6">
            <span className="text-xs font-black text-blue-600 uppercase tracking-widest block mb-1">
              Got Questions?
            </span>
            <h2 className="text-xl sm:text-3xl font-black text-slate-900 tracking-tight">
              Frequently Asked Questions About Coimbatore Safety Nets
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 font-medium mt-1">
              Detailed answers on materials, prices, installation timing, and warranties in Coimbatore.
            </p>
          </div>

          <FAQSchema items={hubFaqs} />
        </section>
      </div>
    </div>
  );
}
