import { services, getServiceFaqs, cities, getTestimonials } from "@/lib/data"
import { Button } from "@/components/ui/button"
import { ArrowLeft, CheckCircle2, Phone, Star, HelpCircle, MapPin, MessageCircle, ShieldCheck, Award, Sparkles } from "lucide-react"
import Link from "next/link"
import { notFound } from "next/navigation"
import type { Metadata } from "next"
import Image from "next/image"
import { SITE_URL } from "@/lib/siteConfig"

const serviceMetaMap: Record<string, { title: string; desc: string }> = {
    "invisible-grill-balcony-safety-nets": {
        title: "316 Invisible Grill Balcony Safety Nets | 5-Yr Warranty",
        desc: "316 Marine Grade invisible grills for high-rise balconies. 400kg+ load tested, 100% rust-proof & zero view obstruction. From ₹110/sq.ft. Book free visit now."
    },
    "invisible-pigeon-net": {
        title: "Invisible Pigeon Nets for Balcony & Windows | Anti-Bird Nets",
        desc: "Stop pigeons permanently without blocking your view. UV-stabilized HDPE translucent pigeon nets with 5-year warranty. Free site inspection: +91 72000 92393."
    },
    "sports-practice-nets": {
        title: "Sports & Cricket Practice Nets Installation | Custom Cages",
        desc: "High-impact cricket batting cages, football & sports practice nets for terraces & grounds. UV-treated all-weather nylon. Call for custom size estimate."
    },
    "duct-area-nets": {
        title: "Duct Area Safety Nets for Apartments | Fall & Bird Protection",
        desc: "Secure building shafts & ventilation ducts. Prevents accidental falls and stops pigeon nesting permanently. Industrial rope access install. Free quote."
    },
    "cloth-hanger-services": {
        title: "Ceiling Clothes Drying Hangers | Stainless Steel Pulley Systems",
        desc: "Space-saving ceiling clothes drying hangers with Jindal stainless steel pipes & smooth pulley ropes. Reclaim 100% balcony floor space. Free installation."
    },
    "anti-bird-nets": {
        title: "Anti-Bird Nets & Spikes Installation | Bird Control Solutions",
        desc: "Permanent, humane bird control nets & polycarbonate spikes for balconies, windows & AC ledges. UV-stabilized mesh, zero maintenance. Get free site audit."
    },
    "pets-safety-nets": {
        title: "Pet Safety Nets for Balconies & Windows | Bite-Proof Cat Nets",
        desc: "Keep cats & dogs 100% safe from balcony falls. Extra-thick, bite-proof & claw-resistant pet safety netting with tight perimeter anchoring. Free measurement."
    },
    "mosquito-nets": {
        title: "Mosquito Nets for Windows & Doors | Velcro, Magnetic & Pleated",
        desc: "Keep mosquitoes out while enjoying fresh air. Premium velcro, magnetic & pleated aluminum window screens. Washable & rust-proof. Free on-site consultation."
    },
    "invisible-childrens-safety": {
        title: "Child Balcony Safety Nets & Invisible Grills | Fall Protection",
        desc: "Unbreakable fall protection for toddlers & kids on high-rise balconies. High-tensile 316 marine steel cables, anti-climb design & 5-yr warranty. Free visit."
    },
    "monkey-safety-nets": {
        title: "Heavy-Duty Monkey Safety Nets | Bite-Proof Balcony Protection",
        desc: "Reinforced 3mm–4mm monkey safety nets with 600kg dynamic load capacity. Bite-proof steel core mesh stops primates from entering balconies. Free site survey."
    },
    "staircase-invisible-grills": {
        title: "Modern Staircase Invisible Grills | Minimalist Fall Barrier",
        desc: "Sleek 316 stainless steel vertical cable barriers for open staircases & voids. Modern minimalist look with 100% fall security. Custom quote: 72000 92393."
    },
    "forming-nets": {
        title: "Agricultural Shade Nets & Construction Farming Nets",
        desc: "Heavy-duty 50%–90% green shade nets & scaffolding containment netting for agriculture, nurseries & building construction sites. Custom rolls & fast setup."
    },
    "industrial-safety-nets": {
        title: "Industrial Safety Nets & Debris Protection | IS 11057 Certified",
        desc: "IS certified dual-layer fall arrest & debris protection nets for high-rise construction & industrial warehouses. Certified installation & safety audit."
    }
};

type Props = {
    params: Promise<{ slug: string }>
}

export async function generateMetadata(props: Props): Promise<Metadata> {
    const params = await props.params
    const service = services.find((s) => s.slug === params.slug)

    if (!service) {
        return {
            title: "Service Not Found",
        }
    }

    const customMeta = serviceMetaMap[service.slug]
    const title = customMeta ? customMeta.title : `Best ${service.seoTitle || service.title} | John Enterprises`
    const description = customMeta ? customMeta.desc : `${service.desc} 5-year warranty, expert installation across Coimbatore, Chennai, Trichy & Pondy. Free visit: +91 72000 92393.`
    const url = `${SITE_URL}/services/${service.slug}`
    const imageUrl = `${SITE_URL}${service.image.startsWith('/') ? service.image : `/${service.image}`}`

    return {
        title: `${title} | John Enterprises`,
        description,
        alternates: {
            canonical: url,
        },
        openGraph: {
            title: `${title} | John Enterprises`,
            description,
            url,
            type: "website",
            images: [{ url: imageUrl, alt: service.title }]
        },
        twitter: {
            card: "summary_large_image",
            title: `${title} | John Enterprises`,
            description,
            images: [imageUrl]
        }
    }
}

export async function generateStaticParams() {
    return services.map((service) => ({
        slug: service.slug,
    }))
}

export default async function ServicePage(props: Props) {
    const params = await props.params
    const service = services.find((s) => s.slug === params.slug)

    if (!service) {
        notFound()
    }

    const faqs = getServiceFaqs(params.slug)
    const pageTestimonials = getTestimonials(params.slug)
    const processSteps = service.process

    const serviceSchema = {
        "@context": "https://schema.org",
        "@type": "Service",
        "name": service.title,
        "description": service.fullDesc,
        "provider": {
            "@type": "LocalBusiness",
            "name": "John Enterprises",
            "url": SITE_URL,
            "logo": `${SITE_URL}/logo.png`,
            "telephone": "+91-72000-92393"
        },
        "areaServed": [
            { "@type": "City", "name": "Coimbatore" },
            { "@type": "City", "name": "Chennai" },
            { "@type": "City", "name": "Pondicherry" },
            { "@type": "City", "name": "Trichy" }
        ],
        "aggregateRating": {
            "@type": "AggregateRating",
            "ratingValue": "4.9",
            "reviewCount": String(120 + pageTestimonials.length),
            "bestRating": "5"
        },
        ...(pageTestimonials.length > 0 && {
            "review": pageTestimonials.map(t => ({
                "@type": "Review",
                "author": {
                    "@type": "Person",
                    "name": t.name
                },
                "datePublished": t.date,
                "reviewBody": t.text,
                "reviewRating": {
                    "@type": "Rating",
                    "ratingValue": String(t.rating),
                    "bestRating": "5"
                }
            }))
        })
    }

    const faqSchema = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": faqs.map(faq => ({
            "@type": "Question",
            "name": faq.question,
            "acceptedAnswer": {
                "@type": "Answer",
                "text": faq.answer
            }
        }))
    }

    const breadcrumbSchema = {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
            {
                "@type": "ListItem",
                "position": 1,
                "name": "Home",
                "item": SITE_URL
            },
            {
                "@type": "ListItem",
                "position": 2,
                "name": "Services",
                "item": `${SITE_URL}/services`
            },
            {
                "@type": "ListItem",
                "position": 3,
                "name": service.title,
                "item": `${SITE_URL}/services/${service.slug}`
            }
        ]
    }

    const related = (service.relatedServices || [])
        .map(slug => services.find(s => s.slug === slug))
        .filter((s): s is typeof services[number] => s !== undefined)

    return (
        <div className="min-h-screen bg-slate-50 pt-28 lg:pt-20 pb-16">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify([serviceSchema, faqSchema, breadcrumbSchema]) }}
            />
            <div className="container-large">
                {/* Back to Overview */}
                <div className="mb-4">
                    <Link
                        href="/services"
                        className="inline-flex items-center text-xs font-black uppercase tracking-wider text-slate-600 hover:text-blue-700 transition-colors"
                    >
                        <ArrowLeft className="w-3.5 h-3.5 mr-1" />
                        Back to All Services
                    </Link>
                </div>

                {/* Main Hero Card */}
                <div className="bg-white border-2 border-slate-200 rounded-[3px] p-5 sm:p-7 md:p-8 mb-8 shadow-xs">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                        {/* Left Details */}
                        <div className="lg:col-span-7 space-y-4">
                            <div className="flex flex-wrap items-center gap-2">
                                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-[2px] bg-blue-100 border border-blue-200 text-blue-800 text-xs font-black uppercase tracking-wider">
                                    <ShieldCheck className="w-3.5 h-3.5" />
                                    Verified Safety Grade
                                </span>
                                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-[2px] bg-green-100 border border-green-200 text-green-800 text-xs font-black uppercase tracking-wider">
                                    <Star className="w-3.5 h-3.5 fill-green-700" />
                                    5-Year Warranty
                                </span>
                            </div>

                            <h1 className="text-2xl sm:text-4xl md:text-5xl font-black text-slate-900 tracking-tight leading-tight">
                                {service.title}
                            </h1>

                            <p className="text-sm sm:text-base text-slate-700 font-medium leading-relaxed">
                                {service.fullDesc}
                            </p>

                            {service.longDescription && (
                                <p className="text-xs sm:text-sm text-slate-600 font-medium leading-relaxed pt-1">
                                    {service.longDescription}
                                </p>
                            )}

                            {/* Direct Action Buttons */}
                            <div className="flex flex-wrap gap-2.5 pt-3">
                                <Button variant="call" size="default" asChild className="font-black text-xs h-10">
                                    <a href="tel:+917200092393" className="flex items-center gap-1.5">
                                        <Phone className="w-4 h-4 animate-pulse" />
                                        <span>Call: +91 72000 92393</span>
                                    </a>
                                </Button>
                                <Button variant="whatsapp" size="default" asChild className="font-black text-xs h-10">
                                    <a href="https://wa.me/917200092393" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5">
                                        <MessageCircle className="w-4 h-4" />
                                        <span>WhatsApp Quote</span>
                                    </a>
                                </Button>
                                <Button variant="outline" size="default" asChild className="font-black text-xs h-10">
                                    <Link href="/contact">Book Free Site Visit</Link>
                                </Button>
                            </div>

                            {/* Service Available In Locations */}
                            <div className="pt-4 border-t border-slate-200">
                                <span className="text-[11px] font-black text-slate-500 uppercase tracking-wider block mb-2">
                                    Book This Service In Your City:
                                </span>
                                <div className="flex flex-wrap gap-2">
                                    {cities.map((city) => {
                                        const cbeMap: Record<string, string> = {
                                            "invisible-grill-balcony-safety-nets": "balcony-safety-nets",
                                            "invisible-pigeon-net": "pigeon-safety-nets",
                                            "anti-bird-nets": "pigeon-safety-nets",
                                            "sports-practice-nets": "sports-practice-nets",
                                            "duct-area-nets": "duct-area-nets",
                                            "cloth-hanger-services": "cloth-hanger-services",
                                            "pets-safety-nets": "pet-safety-nets",
                                            "mosquito-nets": "balcony-safety-nets",
                                            "invisible-childrens-safety": "child-safety-nets",
                                            "monkey-safety-nets": "monkey-safety-nets",
                                            "staircase-invisible-grills": "staircase-invisible-grills",
                                            "forming-nets": "sports-practice-nets",
                                            "industrial-safety-nets": "duct-area-nets"
                                        }
                                        const targetHref = city.slug === "coimbatore"
                                            ? `/location/coimbatore/${cbeMap[service.slug] || "balcony-safety-nets"}`
                                            : `/location/${city.slug}/${service.slug}`

                                        return (
                                            <Link
                                                key={city.slug}
                                                href={targetHref}
                                                className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-[2px] text-xs font-black transition-colors shadow-2xs ${
                                                    city.slug === "coimbatore"
                                                        ? "bg-blue-600 border border-blue-700 text-white hover:bg-blue-700"
                                                        : "bg-slate-100 border border-slate-300 text-slate-800 hover:bg-blue-600 hover:text-white hover:border-blue-600"
                                                }`}
                                            >
                                                <MapPin className="w-3.5 h-3.5" />
                                                {city.name} Installation {city.slug === "coimbatore" ? "★" : ""}
                                            </Link>
                                        )
                                    })}
                                </div>
                            </div>
                        </div>

                        {/* Right Photo */}
                        <div className="lg:col-span-5 relative">
                            <div className="aspect-[4/3] rounded-[3px] overflow-hidden border-2 border-slate-300 shadow-sm relative bg-slate-100">
                                <Image
                                    src={service.image || "/Invisible Pigeon Net.jpg"}
                                    alt={service.title}
                                    fill
                                    priority
                                    sizes="(max-width: 1024px) 100vw, 40vw"
                                    className="object-cover"
                                />
                            </div>
                            <div className="mt-3 p-3 bg-blue-50 border border-blue-200 rounded-[2px] text-xs text-blue-900 font-bold flex items-center gap-2">
                                <Award className="w-4 h-4 text-blue-700 shrink-0" />
                                <span>Certified Installation &amp; Free On-Site Measurement</span>
                            </div>
                    </div>
                </div>
            </div>

                {/* AEO / GEO Direct Answer & Quick Facts Block for AI Answer Engines */}
                <section className="bg-white border-2 border-slate-300 rounded-[3px] p-5 sm:p-6 mb-8 shadow-xs">
                    <div className="flex items-center gap-2 mb-3">
                        <Sparkles className="w-5 h-5 text-blue-600" />
                        <h2 className="text-base sm:text-lg font-black text-slate-900">
                            Quick Facts: {service.title} Installation &amp; Specifications
                        </h2>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 text-xs">
                        <div className="bg-slate-50 border border-slate-200 p-3 rounded-[2px]">
                            <span className="text-[10px] uppercase font-bold text-slate-500 block">Pricing Guide</span>
                            <span className="font-black text-slate-900 text-sm">{service.slug.includes('grill') ? '₹110 – ₹160 / sq.ft' : '₹18 – ₹28 / sq.ft'}</span>
                            <p className="text-[11px] text-slate-600 mt-0.5">All-inclusive materials &amp; installation</p>
                        </div>
                        <div className="bg-slate-50 border border-slate-200 p-3 rounded-[2px]">
                            <span className="text-[10px] uppercase font-bold text-slate-500 block">Warranty Period</span>
                            <span className="font-black text-green-700 text-sm">5 Years Written Guarantee</span>
                            <p className="text-[11px] text-slate-600 mt-0.5">Direct replacement certificate</p>
                        </div>
                        <div className="bg-slate-50 border border-slate-200 p-3 rounded-[2px]">
                            <span className="text-[10px] uppercase font-bold text-slate-500 block">Service Locations</span>
                            <span className="font-black text-slate-900 text-sm">Coimbatore, Chennai, Pondy, Trichy</span>
                            <p className="text-[11px] text-slate-600 mt-0.5">Free same-day site measurement</p>
                        </div>
                        <div className="bg-slate-50 border border-slate-200 p-3 rounded-[2px]">
                            <span className="text-[10px] uppercase font-bold text-slate-500 block">Installation Speed</span>
                            <span className="font-black text-blue-700 text-sm">2 to 4 Hours</span>
                            <p className="text-[11px] text-slate-600 mt-0.5">Quick setup by certified engineers</p>
                        </div>
                    </div>
                </section>

                {/* Coimbatore Hub & Service Cross-Link Banner */}
                {(() => {
                    const cbeMap: Record<string, { slug: string; title: string }> = {
                        "invisible-grill-balcony-safety-nets": { slug: "balcony-safety-nets", title: "Balcony Safety Nets & Invisible Grills in Coimbatore" },
                        "invisible-pigeon-net": { slug: "pigeon-safety-nets", title: "Pigeon Safety Nets in Coimbatore" },
                        "anti-bird-nets": { slug: "pigeon-safety-nets", title: "Pigeon & Anti-Bird Nets in Coimbatore" },
                        "sports-practice-nets": { slug: "sports-practice-nets", title: "Cricket & Sports Nets in Coimbatore" },
                        "duct-area-nets": { slug: "duct-area-nets", title: "Duct Area Safety Nets in Coimbatore" },
                        "cloth-hanger-services": { slug: "cloth-hanger-services", title: "Ceiling Cloth Hangers in Coimbatore" },
                        "pets-safety-nets": { slug: "pet-safety-nets", title: "Pet Safety Nets in Coimbatore" },
                        "mosquito-nets": { slug: "balcony-safety-nets", title: "Safety & Mosquito Nets in Coimbatore" },
                        "invisible-childrens-safety": { slug: "child-safety-nets", title: "Child Safety Nets & Grills in Coimbatore" },
                        "monkey-safety-nets": { slug: "monkey-safety-nets", title: "Monkey Safety Nets in Coimbatore" },
                        "staircase-invisible-grills": { slug: "staircase-invisible-grills", title: "Staircase Invisible Grills in Coimbatore" },
                        "forming-nets": { slug: "sports-practice-nets", title: "Sports & Agricultural Nets in Coimbatore" },
                        "industrial-safety-nets": { slug: "duct-area-nets", title: "Industrial Safety Nets in Coimbatore" }
                    }
                    const cbeTarget = cbeMap[service.slug] || { slug: "balcony-safety-nets", title: "Balcony Safety Nets in Coimbatore" }
                    return (
                        <div className="bg-gradient-to-r from-blue-700 via-indigo-700 to-blue-800 text-white p-5 sm:p-6 rounded-[3px] mb-8 shadow-md border-2 border-blue-900 flex flex-col md:flex-row items-center justify-between gap-4">
                            <div className="space-y-1 text-center md:text-left">
                                <span className="inline-block text-[10px] font-black uppercase tracking-widest bg-yellow-400 text-slate-950 px-2 py-0.5 rounded-xs">
                                    📍 Coimbatore Service Focus
                                </span>
                                <h3 className="text-base sm:text-lg font-black text-white">
                                    Looking for {service.title} in Coimbatore (Kovai)?
                                </h3>
                                <p className="text-xs text-blue-100 max-w-2xl leading-relaxed">
                                    We offer free on-site inspections, laser measurements, and same-day installation across Saravanampatti, RS Puram, Peelamedu, Gandhipuram, Vadavalli, and all Coimbatore localities.
                                </p>
                            </div>
                            <Button variant="white" size="default" asChild className="shrink-0 font-black text-xs h-10 shadow-xs">
                                <Link href={`/location/coimbatore/${cbeTarget.slug}`}>
                                    View Coimbatore Service Page →
                                </Link>
                            </Button>
                        </div>
                    )
                })()}

                {/* Key Benefits & Process Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
                    {/* Key Benefits */}
                    <div className="bg-white border-2 border-slate-200 rounded-[3px] p-5 sm:p-6 shadow-xs">
                        <h3 className="text-lg font-black text-slate-900 mb-4 pb-2 border-b border-slate-200 flex items-center gap-2">
                            <CheckCircle2 className="w-5 h-5 text-blue-700" />
                            Key Benefits & Features
                        </h3>
                        <ul className="space-y-2.5">
                            {(service.benefits || service.features).map((benefit, idx) => (
                                <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 font-medium">
                                    <CheckCircle2 className="w-4 h-4 text-green-600 shrink-0 mt-0.5" />
                                    <span>{benefit}</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Specifications */}
                    {service.specifications && (
                        <div className="bg-white border-2 border-slate-200 rounded-[3px] p-5 sm:p-6 shadow-xs">
                            <h3 className="text-lg font-black text-slate-900 mb-4 pb-2 border-b border-slate-200 flex items-center gap-2">
                                <ShieldCheck className="w-5 h-5 text-blue-700" />
                                Material & Technical Specifications
                            </h3>
                            <div className="border border-slate-200 rounded-[2px] overflow-hidden">
                                <table className="w-full text-left text-xs sm:text-sm">
                                    <tbody className="divide-y divide-slate-200">
                                        {service.specifications.map((spec: { label: string; value: string }, idx: number) => (
                                            <tr key={idx} className="hover:bg-slate-50">
                                                <td className="p-2.5 font-bold text-slate-900 bg-slate-100/60 w-2/5 border-r border-slate-200">
                                                    {spec.label}
                                                </td>
                                                <td className="p-2.5 text-slate-700 font-medium">
                                                    {spec.value}
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    )}
                </div>

                {/* Installation Process */}
                {processSteps && (
                    <div className="bg-white border-2 border-slate-200 rounded-[3px] p-5 sm:p-6 mb-8 shadow-xs">
                        <h3 className="text-lg font-black text-slate-900 mb-4 pb-2 border-b border-slate-200">
                            Professional 5-Step Installation Protocol
                        </h3>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
                            {processSteps.map((step: { step: string; desc: string }, idx: number) => (
                                <div key={idx} className="bg-slate-50 border border-slate-200 p-3.5 rounded-[2px] flex flex-col justify-between">
                                    <div>
                                        <div className="w-7 h-7 rounded-[2px] bg-blue-700 text-white font-black text-xs flex items-center justify-center mb-2">
                                            {idx + 1}
                                        </div>
                                        <h4 className="text-xs sm:text-sm font-black text-slate-900 mb-1">{step.step}</h4>
                                        <p className="text-xs text-slate-600 font-medium leading-relaxed">{step.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* Testimonials */}
                {pageTestimonials.length > 0 && (
                    <div className="bg-white border-2 border-slate-200 rounded-[3px] p-5 sm:p-6 mb-8 shadow-xs">
                        <div className="mb-4 pb-2 border-b border-slate-200 flex items-center justify-between">
                            <h3 className="text-lg font-black text-slate-900">
                                Verified Customer Reviews
                            </h3>
                            <div className="flex items-center gap-1 text-amber-500 font-bold text-xs">
                                <span>4.9 / 5.0 Rating</span>
                            </div>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {pageTestimonials.map((t, idx) => (
                                <div key={idx} className="bg-slate-50 border border-slate-200 rounded-[2px] p-4 flex flex-col justify-between">
                                    <div>
                                        <div className="flex items-center gap-1 text-amber-400 mb-2">
                                            {[...Array(t.rating)].map((_, i) => (
                                                <Star key={i} className="w-4 h-4 fill-current" />
                                            ))}
                                        </div>
                                        <p className="text-xs sm:text-sm text-slate-700 font-medium mb-3 italic">
                                            &ldquo;{t.text}&rdquo;
                                        </p>
                                    </div>
                                    <div className="pt-2 border-t border-slate-200 flex items-center justify-between text-xs">
                                        <div>
                                            <span className="font-bold text-slate-900">{t.name}</span>
                                            <span className="text-slate-500 ml-1">({t.area}, {t.city})</span>
                                        </div>
                                        <span className="text-[11px] text-slate-400">{t.date}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* Related Safety Solutions */}
                {related.length > 0 && (
                    <div className="mb-8">
                        <div className="mb-4 pb-2 border-b border-slate-200">
                            <h3 className="text-lg font-black text-slate-900">
                                Related Safety Systems
                            </h3>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4">
                            {related.map((rel, idx) => (
                                <div key={idx} className="bg-white border-2 border-slate-200 hover:border-blue-600 rounded-[3px] p-3.5 shadow-xs flex flex-col justify-between transition-all">
                                    <div>
                                        <div className="aspect-[16/10] rounded-[2px] overflow-hidden mb-2.5 relative bg-slate-100 border border-slate-200">
                                            {rel.image && (
                                                <Image 
                                                    src={rel.image}
                                                    alt={rel.title}
                                                    fill
                                                    className="object-cover"
                                                />
                                            )}
                                        </div>
                                        <h4 className="font-black text-slate-900 text-sm mb-1 line-clamp-1">{rel.title}</h4>
                                        <p className="text-xs text-slate-600 line-clamp-2">{rel.desc}</p>
                                    </div>
                                    <div className="mt-3 pt-2 border-t border-slate-100">
                                        <Button variant="primary" size="sm" asChild className="w-full text-xs h-7">
                                            <Link href={`/services/${rel.slug}`}>Learn More</Link>
                                        </Button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* FAQs */}
                {faqs.length > 0 && (
                    <div className="bg-white border-2 border-slate-200 rounded-[3px] p-5 sm:p-6 shadow-xs">
                        <h3 className="text-lg font-black text-slate-900 mb-4 pb-2 border-b border-slate-200 flex items-center gap-2">
                            <HelpCircle className="w-5 h-5 text-blue-700" />
                            Frequently Asked Questions
                        </h3>
                        <div className="grid gap-3">
                            {faqs.map((faq, i) => (
                                <div key={i} className="bg-slate-50 border border-slate-200 rounded-[2px] p-4">
                                    <h4 className="text-xs sm:text-sm font-black text-slate-900 mb-1.5">{faq.question}</h4>
                                    <p className="text-xs sm:text-sm text-slate-600 font-medium leading-relaxed">{faq.answer}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </div>
    )
}
