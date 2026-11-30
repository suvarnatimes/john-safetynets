import { MetadataRoute } from 'next'
import { services, cities } from '@/lib/data'
import { blogPosts } from '@/lib/blog-data'
import { coimbatoreServices, getPublishableAreas } from '@/lib/coimbatore-data'
import { SITE_URL } from '@/lib/siteConfig'

export default function sitemap(): MetadataRoute.Sitemap {
    const baseUrl = SITE_URL
    const lastModDate = new Date('2026-10-15')
    
    // 1. Core standard routes
    const routes = [
        '',
        '/about',
        '/contact',
        '/gallery',
        '/services',
        '/blog',
        '/privacy-policy',
    ].map((route) => ({
        url: `${baseUrl}${route}`,
        lastModified: lastModDate,
        changeFrequency: 'weekly' as const,
        priority: route === '' ? 1.0 : 0.8,
    }))
    
    // 2. Coimbatore Main Hub
    const coimbatoreHubRoute: MetadataRoute.Sitemap = [
        {
            url: `${baseUrl}/location/coimbatore`,
            lastModified: lastModDate,
            changeFrequency: 'weekly' as const,
            priority: 0.95,
        }
    ]

    // 3. Coimbatore Dedicated 10 Service routes
    const coimbatoreServiceRoutes: MetadataRoute.Sitemap = coimbatoreServices.map((service) => ({
        url: `${baseUrl}/location/coimbatore/${service.slug}`,
        lastModified: lastModDate,
        changeFrequency: 'weekly' as const,
        priority: 0.90,
    }))

    // 4. Coimbatore Publishable Tier-1 Area Service routes (Only indexable/publishable ones)
    const coimbatoreAreaRoutes: MetadataRoute.Sitemap = []
    const publishableAreas = getPublishableAreas()
    
    publishableAreas.forEach((area) => {
        area.services.forEach((service) => {
            coimbatoreAreaRoutes.push({
                url: `${baseUrl}/location/coimbatore/areas/${area.slug}/${service.slug}`,
                lastModified: lastModDate,
                changeFrequency: 'monthly' as const,
                priority: 0.75,
            })
        })
    })

    // 5. Generic service routes (/services/...)
    const genericServiceRoutes = services.map((service) => ({
        url: `${baseUrl}/services/${service.slug}`,
        lastModified: lastModDate,
        changeFrequency: 'monthly' as const,
        priority: 0.85,
    }))
    
    // 6. Other cities (Chennai, Pondicherry, Trichy - excluding Coimbatore which has dedicated routes)
    const otherCities = cities.filter((c) => c.slug !== 'coimbatore')
    
    const otherCityRoutes = otherCities.map((city) => ({
        url: `${baseUrl}/location/${city.slug}`,
        lastModified: lastModDate,
        changeFrequency: 'monthly' as const,
        priority: 0.80,
    }))
    
    const otherCityServiceRoutes: MetadataRoute.Sitemap = []
    otherCities.forEach((city) => {
        services.forEach((service) => {
            otherCityServiceRoutes.push({
                url: `${baseUrl}/location/${city.slug}/${service.slug}`,
                lastModified: lastModDate,
                changeFrequency: 'monthly' as const,
                priority: 0.75,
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
        ...coimbatoreAreaRoutes,
        ...genericServiceRoutes,
        ...otherCityRoutes,
        ...otherCityServiceRoutes,
        ...blogPostRoutes,
    ]
}
