import type { Metadata } from "next";
import Link from "next/link";
import { Map, Home, ChevronRight, ArrowRight } from "lucide-react";
import {
  coimbatoreServices,
  getPriorityAreaHubs,
} from "@/lib/coimbatore-data";
import { services, cities } from "@/lib/data";
import { blogPosts } from "@/lib/blog-data";
import { SITE_URL, brand } from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: "HTML Sitemap — All Pages & Guides | John Enterprises",
  description:
    "Complete directory of John Enterprises pages: all 16 Coimbatore safety net & invisible grill services, 6 area hubs, other Tamil Nadu cities, and buyer guides.",
  alternates: {
    canonical: `${SITE_URL}/site-map`,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function HtmlSitemapPage() {
  const priorityHubs = getPriorityAreaHubs();
  const otherCities = cities.filter((c) => c.slug !== "coimbatore");

  return (
    <div className="min-h-screen bg-slate-50 pt-28 lg:pt-20 pb-16">
      <div className="container-large space-y-8">
        <nav aria-label="Breadcrumb">
          <ol className="flex items-center gap-1.5 text-xs font-semibold text-slate-500">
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
            <li className="text-slate-900 font-bold" aria-current="page">
              HTML Sitemap
            </li>
          </ol>
        </nav>

        <div className="bg-white border-2 border-slate-300 rounded-[3px] p-6 sm:p-8 shadow-xs">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-[2px] bg-blue-100 border border-blue-200 text-blue-800 text-xs font-black uppercase tracking-wider mb-3">
            <Map className="w-3.5 h-3.5" />
            Site Directory
          </div>
          <h1 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight mb-2">
            {brand.name} — Complete Page Directory
          </h1>
          <p className="text-sm text-slate-600 font-medium">
            Quick crawlable index of every core page, Coimbatore service, local area hub, Tamil Nadu branch, and technical guide.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Core Pages */}
          <section className="bg-white border-2 border-slate-200 rounded-[3px] p-6 shadow-xs">
            <h2 className="text-lg font-black text-slate-900 mb-3 pb-2 border-b border-slate-200">
              Core Pages
            </h2>
            <ul className="space-y-2 text-sm font-bold text-blue-700">
              {[
                { label: "Homepage (Coimbatore Safety Nets & Invisible Grills)", href: "/" },
                { label: "Coimbatore Service Areas & Price Guide", href: "/location/coimbatore" },
                { label: "All Services Overview", href: "/services" },
                { label: "Project Gallery", href: "/gallery" },
                { label: "Blog & Cost Guides", href: "/blog" },
                { label: "About John Enterprises", href: "/about" },
                { label: "Contact & Free Site Visit", href: "/contact" },
                { label: "Privacy Policy", href: "/privacy-policy" },
                { label: "XML Sitemap", href: "/sitemap.xml" },
              ].map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="hover:underline inline-flex items-center gap-1.5">
                    <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          {/* Coimbatore Area Hubs */}
          <section className="bg-white border-2 border-slate-200 rounded-[3px] p-6 shadow-xs">
            <h2 className="text-lg font-black text-slate-900 mb-3 pb-2 border-b border-slate-200">
              Coimbatore Priority Area Hubs ({priorityHubs.length})
            </h2>
            <ul className="space-y-2 text-sm font-bold text-blue-700 mb-5">
              {priorityHubs.map((area) => (
                <li key={area.slug}>
                  <Link
                    href={`/location/coimbatore/areas/${area.slug}`}
                    className="hover:underline inline-flex items-center gap-1.5"
                  >
                    <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
                    <span>Safety Nets &amp; Invisible Grills in {area.name}</span>
                  </Link>
                </li>
              ))}
            </ul>

            <h3 className="text-sm font-black text-slate-900 uppercase tracking-wider mb-2 pt-3 border-t border-slate-100">
              Other Tamil Nadu Cities
            </h3>
            <ul className="space-y-1.5 text-sm font-bold text-slate-700">
              {otherCities.map((city) => (
                <li key={city.slug}>
                  <Link href={`/location/${city.slug}`} className="hover:text-blue-700 hover:underline">
                    {city.name} Service Hub
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          {/* All 16 Coimbatore Services */}
          <section className="bg-white border-2 border-slate-200 rounded-[3px] p-6 shadow-xs">
            <h2 className="text-lg font-black text-slate-900 mb-3 pb-2 border-b border-slate-200">
              Coimbatore Services ({coimbatoreServices.length})
            </h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm font-bold text-blue-700">
              {coimbatoreServices.map((srv) => (
                <li key={srv.slug}>
                  <Link
                    href={`/location/coimbatore/${srv.slug}`}
                    className="hover:underline inline-flex items-center gap-1.5"
                  >
                    <ArrowRight className="w-3 h-3 text-slate-400 shrink-0" />
                    <span>{srv.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          {/* Generic Services */}
          <section className="bg-white border-2 border-slate-200 rounded-[3px] p-6 shadow-xs">
            <h2 className="text-lg font-black text-slate-900 mb-3 pb-2 border-b border-slate-200">
              General Service Catalog ({services.length})
            </h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm font-bold text-slate-700">
              {services.map((srv) => (
                <li key={srv.slug}>
                  <Link
                    href={`/services/${srv.slug}`}
                    className="hover:text-blue-700 hover:underline"
                  >
                    {srv.title}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* All Blog Guides */}
        <section className="bg-white border-2 border-slate-200 rounded-[3px] p-6 shadow-xs">
          <h2 className="text-lg font-black text-slate-900 mb-3 pb-2 border-b border-slate-200">
            Buyer Guides &amp; Technical Articles ({blogPosts.length})
          </h2>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-2.5 text-sm font-bold text-blue-700">
            {blogPosts.map((post) => (
              <li key={post.slug}>
                <Link
                  href={`/blog/${post.slug}`}
                  className="hover:underline inline-flex items-start gap-1.5"
                >
                  <ArrowRight className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-1" />
                  <span>{post.title}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
