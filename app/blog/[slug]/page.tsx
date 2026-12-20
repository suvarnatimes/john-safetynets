import { blogPosts, getBlogPostBySlug } from "@/lib/blog-data"
import { services, cities } from "@/lib/data"
import Link from "next/link"
import Image from "next/image"
import { notFound } from "next/navigation"
import type { Metadata } from "next"
import { ArrowLeft, Calendar, Clock, Phone, MapPin, BookOpen, MessageCircle, ShieldCheck } from "lucide-react"
import { Button } from "@/components/ui/button"
import { SITE_URL } from "@/lib/siteConfig"

type Props = {
    params: Promise<{ slug: string }>
}

export async function generateMetadata(props: Props): Promise<Metadata> {
    const params = await props.params
    const post = getBlogPostBySlug(params.slug)

    if (!post) {
        return {
            title: "Article Not Found",
        }
    }

    const canonical = `${SITE_URL}/blog/${post.slug}`
    const imageUrl = `${SITE_URL}${post.image.startsWith('/') ? post.image : `/${post.image}`}`

    return {
        title: `${post.title} | John Enterprises`,
        description: post.metaDescription,
        alternates: {
            canonical,
        },
        openGraph: {
            title: post.title,
            description: post.metaDescription,
            url: canonical,
            type: "article",
            publishedTime: post.publishedDate,
            authors: [post.author],
            images: [{ url: imageUrl, alt: post.title }]
        },
        twitter: {
            card: "summary_large_image",
            title: post.title,
            description: post.metaDescription,
            images: [imageUrl]
        }
    }
}

export async function generateStaticParams() {
    return blogPosts.map((post) => ({
        slug: post.slug,
    }))
}

export default async function BlogPostPage(props: Props) {
    const params = await props.params
    const post = getBlogPostBySlug(params.slug)

    if (!post) {
        notFound()
    }

    // Schema Markup for Article / BlogPosting + Breadcrumbs
    const blogPostingSchema = {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "BlogPosting",
                "headline": post.title,
                "image": `${SITE_URL}${post.image.startsWith('/') ? post.image : `/${post.image}`}`,
                "datePublished": post.publishedDate,
                "dateModified": post.publishedDate,
                "inLanguage": "en-IN",
                "keywords": post.targetKeyword,
                "author": {
                    "@type": "Organization",
                    "@id": `${SITE_URL}/#organization`,
                    "name": "John Enterprises",
                    "url": SITE_URL
                },
                "publisher": {
                    "@type": "Organization",
                    "@id": `${SITE_URL}/#organization`,
                    "name": "John Enterprises",
                    "logo": {
                        "@type": "ImageObject",
                        "url": `${SITE_URL}/logo.png`
                    }
                },
                "description": post.metaDescription,
                "mainEntityOfPage": {
                    "@type": "WebPage",
                    "@id": `${SITE_URL}/blog/${post.slug}`
                }
            },
            {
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
                        "name": "Blog",
                        "item": `${SITE_URL}/blog`
                    },
                    {
                        "@type": "ListItem",
                        "position": 3,
                        "name": post.title,
                        "item": `${SITE_URL}/blog/${post.slug}`
                    }
                ]
            }
        ]
    }

    const featuredServices = services.filter(s => s.isFeatured).slice(0, 4)

    return (
        <div className="min-h-screen bg-slate-50 pt-28 lg:pt-20 pb-16">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(blogPostingSchema) }}
            />
            
            <div className="container-large">
                {/* Breadcrumbs */}
                <nav className="flex items-center text-xs text-slate-500 font-bold mb-3" aria-label="Breadcrumb">
                    <Link href="/" className="hover:text-blue-700 transition-colors">Home</Link>
                    <span className="mx-1.5 text-slate-400">/</span>
                    <Link href="/blog" className="hover:text-blue-700 transition-colors">Blog</Link>
                    <span className="mx-1.5 text-slate-400">/</span>
                    <span className="text-slate-900 font-black line-clamp-1">{post.title}</span>
                </nav>

                <div className="mb-4">
                    <Link
                        href="/blog"
                        className="inline-flex items-center text-xs font-black uppercase tracking-wider text-slate-600 hover:text-blue-700 transition-colors"
                    >
                        <ArrowLeft className="w-3.5 h-3.5 mr-1" />
                        Back to Articles
                    </Link>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                    {/* Main Content Area */}
                    <article className="lg:col-span-8 bg-white border-2 border-slate-200 rounded-[3px] p-5 sm:p-7 md:p-8 shadow-xs">
                        {/* Title block */}
                        <div className="pb-4 mb-6 border-b border-slate-200">
                            <span className="inline-block text-[10px] font-black text-blue-800 uppercase tracking-widest bg-blue-100 px-2 py-0.5 rounded-[2px] border border-blue-200 mb-2">
                                {post.targetKeyword}
                            </span>

                            <h1 className="text-2xl sm:text-3xl md:text-4xl font-black text-slate-900 tracking-tight leading-tight mb-3">
                                {post.title}
                            </h1>

                            <div className="flex flex-wrap items-center gap-4 text-xs font-bold text-slate-500">
                                <span className="flex items-center gap-1">
                                    <Calendar className="w-3.5 h-3.5 text-blue-700" />
                                    {post.publishedDate}
                                </span>
                                <span>•</span>
                                <span className="flex items-center gap-1">
                                    <Clock className="w-3.5 h-3.5 text-blue-700" />
                                    {post.readTime}
                                </span>
                                <span>•</span>
                                <span>By {post.author}</span>
                            </div>
                        </div>

                        {/* Featured Image */}
                        <div className="aspect-[16/9] rounded-[2px] overflow-hidden border border-slate-200 shadow-xs relative bg-slate-100 mb-6">
                            <Image
                                src={post.image}
                                alt={post.title}
                                fill
                                priority
                                sizes="(max-width: 1024px) 100vw, 66vw"
                                className="object-cover"
                            />
                        </div>

                        {/* Article Text Content */}
                        <div 
                            className="prose prose-slate max-w-none text-xs sm:text-sm text-slate-700 leading-relaxed prose-headings:font-black prose-headings:text-slate-900 prose-headings:tracking-tight prose-a:text-blue-700 prose-a:font-bold hover:prose-a:underline prose-table:border prose-table:border-slate-300 prose-th:bg-slate-100 prose-th:p-2.5 prose-th:text-xs prose-td:p-2.5 prose-td:text-xs prose-tr:border-b"
                            dangerouslySetInnerHTML={{ __html: post.content }}
                        />
                    </article>

                    {/* Sidebar CTA Area */}
                    <aside className="lg:col-span-4 space-y-4 sticky top-20">
                        {/* Service booking CTA Card */}
                        <div className="bg-slate-900 text-white rounded-[3px] p-5 border-2 border-slate-800 shadow-lg">
                            <div className="flex items-center gap-2 text-yellow-400 text-xs font-black uppercase tracking-wider mb-2">
                                <ShieldCheck className="w-4 h-4" />
                                Direct Quote & Site Visit
                            </div>
                            
                            <h3 className="text-base sm:text-lg font-black tracking-tight mb-2">
                                Professional Safety Net Installations
                            </h3>
                            <p className="text-slate-300 text-xs mb-4 leading-relaxed">
                                Get certified UV-resistant safety nets, insect screens, and 316 marine-grade invisible grills with a 5-year written warranty.
                            </p>

                            <div className="space-y-2">
                                <Button variant="call" size="sm" className="w-full h-9 font-black text-xs" asChild>
                                    <a href="tel:+917200092393" className="flex items-center justify-center gap-1.5">
                                        <Phone className="w-3.5 h-3.5 animate-pulse" />
                                        <span>Call: +91 72000 92393</span>
                                    </a>
                                </Button>
                                <Button variant="whatsapp" size="sm" className="w-full h-9 font-black text-xs" asChild>
                                    <a href="https://wa.me/917200092393" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-1.5">
                                        <MessageCircle className="w-3.5 h-3.5" />
                                        <span>WhatsApp Quote</span>
                                    </a>
                                </Button>
                                <Button variant="white" size="sm" className="w-full h-9 font-black text-xs" asChild>
                                    <Link href="/contact">Book Free Site Survey</Link>
                                </Button>
                            </div>
                        </div>

                        {/* Local Service Cities Card */}
                        <div className="bg-white border-2 border-slate-200 rounded-[3px] p-4 shadow-xs">
                            <h3 className="text-xs font-black uppercase tracking-wider text-slate-900 mb-3 pb-1 border-b border-slate-100 flex items-center gap-1.5">
                                <MapPin className="w-3.5 h-3.5 text-blue-700" />
                                Local Branch Offices
                            </h3>
                            <div className="space-y-2">
                                {cities.map((city) => (
                                    <div key={city.slug} className="p-2.5 bg-slate-50 border border-slate-200 rounded-[2px]">
                                        <div className="flex items-center justify-between">
                                            <h4 className="font-black text-slate-900 text-xs">{city.name}</h4>
                                            <a href={`tel:${city.phone.replace(/\s+/g, '')}`} className="text-[11px] text-blue-700 font-bold hover:underline">
                                                {city.phone}
                                            </a>
                                        </div>
                                        <p className="text-[11px] text-slate-500 truncate mt-0.5">{city.officeAddress}</p>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Popular Services Quick Links */}
                        <div className="bg-white border-2 border-slate-200 rounded-[3px] p-4 shadow-xs">
                            <h3 className="text-xs font-black uppercase tracking-wider text-slate-900 mb-3 pb-1 border-b border-slate-100 flex items-center gap-1.5">
                                <BookOpen className="w-3.5 h-3.5 text-blue-700" />
                                Coimbatore Services
                            </h3>
                            <div className="flex flex-wrap gap-1.5 mb-3">
                                {[
                                    { title: "Balcony Nets", slug: "balcony-safety-nets" },
                                    { title: "Invisible Grills", slug: "invisible-grills" },
                                    { title: "Pigeon Nets", slug: "pigeon-safety-nets" },
                                    { title: "Coconut Tree Nets", slug: "coconut-tree-safety-nets" },
                                    { title: "Bird Spikes", slug: "bird-spikes" },
                                    { title: "Mosquito Nets", slug: "mosquito-nets" },
                                    { title: "Industrial Nets", slug: "industrial-safety-nets" },
                                    { title: "Terrace Top Nets", slug: "terrace-top-safety-nets" },
                                    { title: "Monkey Nets", slug: "monkey-safety-nets" },
                                    { title: "Parking & Pool Nets", slug: "car-parking-pool-safety-nets" },
                                ].map(service => (
                                    <Link
                                        key={service.slug}
                                        href={`/location/coimbatore/${service.slug}`}
                                        className="px-2.5 py-1 bg-blue-50 border border-blue-200 hover:border-blue-600 hover:bg-blue-600 hover:text-white rounded-[2px] text-blue-900 text-xs font-bold transition-colors"
                                    >
                                        {service.title}
                                    </Link>
                                ))}
                            </div>
                            <div className="pt-2 border-t border-slate-100">
                                <div className="text-[10px] font-black uppercase tracking-wider text-slate-500 mb-1.5">
                                    Coimbatore Area Hubs
                                </div>
                                <div className="flex flex-wrap gap-1.5">
                                    {[
                                        { name: "Saravanampatti", slug: "saravanampatti" },
                                        { name: "RS Puram", slug: "rs-puram" },
                                        { name: "Peelamedu", slug: "peelamedu" },
                                        { name: "Gandhipuram", slug: "gandhipuram" },
                                        { name: "Vadavalli", slug: "vadavalli" },
                                        { name: "Kovaipudur", slug: "kovaipudur" },
                                    ].map(hub => (
                                        <Link
                                            key={hub.slug}
                                            href={`/location/coimbatore/areas/${hub.slug}`}
                                            className="px-2 py-0.5 bg-slate-100 border border-slate-200 hover:border-blue-600 hover:text-blue-700 rounded-[2px] text-slate-700 text-[11px] font-bold transition-colors"
                                        >
                                            {hub.name}
                                        </Link>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </aside>
                </div>
            </div>
        </div>
    )
}
