import { MetadataRoute } from 'next'
import { services, cities } from '@/lib/data'
import { blogPosts } from '@/lib/blog-data'
import { coimbatoreServices, getPriorityAreaHubs, getPublishableAreaServicePages } from '@/lib/coimbatore-data'
import { SITE_URL } from '@/lib/siteConfig'

export default function sitemap(): MetadataRoute.Sitemap {
    const baseUrl = SITE_URL
    const coimbatoreUpdated = new Date('2026-12-20')
    const coreUpdated = new Date('2026-12-20')
    const legacyUpdated = new Date('2026-11-30')
    
    // 1. Core standard routes
    const routes = [
        { path: '', priority: 1.0, freq: 'weekly' as const, mod: coreUpdated },
        { path: '/about', priority: 0.8, freq: 'monthly' as const, mod: coreUpdated },
        { path: '/contact', priority: 0.85, freq: 'monthly' as const, mod: coreUpdated },
        { path: '/gallery', priority: 0.8, freq: 'monthly' as const, mod: coreUpdated },
        { path: '/services', priority: 0.85, freq: 'weekly' as const, mod: coreUpdated },
        { path: '/blog', priority: 0.85, freq: 'weekly' as const, mod: coreUpdated },
        { path: '/site-map', priority: 0.5, freq: 'weekly' as const, mod: coreUpdated },
        { path: '/privacy-policy', priority: 0.3, freq: 'yearly' as const, mod: legacyUpdated },
    ].map((item) => ({
        url: `${baseUrl}${item.path}`,
        lastModified: item.mod,
        changeFrequency: item.freq,
        priority: item.priority,
    }))
    
    // 2. Coimbatore Main Hub
    const coimbatoreHubRoute: MetadataRoute.Sitemap = [
        {
            url: `${baseUrl}/location/coimbatore`,
            lastModified: coimbatoreUpdated,
            changeFrequency: 'weekly' as const,
            priority: 0.95,
        }
    ]

    // 3. Coimbatore Dedicated 16 Service routes
    const coimbatoreServiceRoutes: MetadataRoute.Sitemap = coimbatoreServices.map((service) => ({
        url: `${baseUrl}/location/coimbatore/${service.slug}`,
        lastModified: coimbatoreUpdated,
        changeFrequency: 'weekly' as const,
        priority: 0.90,
    }))

    // 4. Consolidated Coimbatore Priority Area Hubs (6 rich local hubs instead of 30 thin variants)
    const coimbatoreAreaHubRoutes: MetadataRoute.Sitemap = getPriorityAreaHubs().map((area) => ({
        url: `${baseUrl}/location/coimbatore/areas/${area.slug}`,
        lastModified: coimbatoreUpdated,
        changeFrequency: 'weekly' as const,
        priority: 0.85,
    }))

    // 4b. Granular Area×Service routes ONLY when real local photo is supplied (hasPhoto === true)
    const coimbatoreAreaRoutes: MetadataRoute.Sitemap = []
    const publishableAreas = getPublishableAreaServicePages()
    
    publishableAreas.forEach((area) => {
        area.services.forEach((service) => {
            coimbatoreAreaRoutes.push({
                url: `${baseUrl}/location/coimbatore/areas/${area.slug}/${service.slug}`,
                lastModified: coimbatoreUpdated,
                changeFrequency: 'monthly' as const,
                priority: 0.75,
            })
        })
    })

    // 5. Generic service routes (/services/...)
    const genericServiceRoutes = services.map((service) => ({
        url: `${baseUrl}/services/${service.slug}`,
        lastModified: coreUpdated,
        changeFrequency: 'monthly' as const,
        priority: 0.80,
    }))
    
    // 6. Other cities (Chennai, Pondicherry, Trichy - excluding Coimbatore which has dedicated routes)
    const otherCities = cities.filter((c) => c.slug !== 'coimbatore')
    
    const otherCityRoutes = otherCities.map((city) => ({
        url: `${baseUrl}/location/${city.slug}`,
        lastModified: legacyUpdated,
        changeFrequency: 'monthly' as const,
        priority: 0.80,
    }))
    
    const otherCityServiceRoutes: MetadataRoute.Sitemap = []
    otherCities.forEach((city) => {
        services.forEach((service) => {
            otherCityServiceRoutes.push({
                url: `${baseUrl}/location/${city.slug}/${service.slug}`,
                lastModified: legacyUpdated,
                changeFrequency: 'monthly' as const,
                priority: 0.70,
            })
        })
    })

    // 7. Blog post routes (including new Coimbatore guides)
    const blogPostRoutes = blogPosts.map((post) => ({
        url: `${baseUrl}/blog/${post.slug}`,
        lastModified: new Date(post.publishedDate),
        changeFrequency: 'monthly' as const,
        priority: 0.70,
    }))
 
    return [
        ...routes,
        ...coimbatoreHubRoute,
        ...coimbatoreServiceRoutes,
        ...coimbatoreAreaHubRoutes,
        ...coimbatoreAreaRoutes,
        ...genericServiceRoutes,
        ...otherCityRoutes,
        ...otherCityServiceRoutes,
        ...blogPostRoutes,
    ]
}
