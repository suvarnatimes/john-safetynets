import type { Metadata } from 'next'
import AboutClient from './AboutClient'
import { SITE_URL } from '@/lib/siteConfig'

export const metadata: Metadata = {
    title: 'About John Enterprises | 10+ Years Safety Nets & Invisible Grills',
    description: 'Leading safety net experts in Coimbatore, Chennai, Pondy & Trichy. 316 marine-grade steel, 500+ projects, 5-yr written warranty. Free site audit: +91 72000 92393.',
    alternates: {
        canonical: `${SITE_URL}/about`,
    },
    openGraph: {
        title: 'About John Enterprises | 10+ Years Safety Engineering',
        description: 'Leading safety net experts in Coimbatore, Chennai, Pondy & Trichy. 316 marine-grade steel, 500+ projects, 5-yr written warranty. Free site audit.',
        url: `${SITE_URL}/about`,
        type: 'website',
        images: [{ url: `${SITE_URL}/Invisible%20Grill%20Balcony%20Safety%20Nets.jpg` }]
    },
    twitter: {
        card: 'summary_large_image',
        title: 'About John Enterprises | 10+ Years Safety Engineering',
        description: 'Leading safety net experts in Coimbatore, Chennai, Pondy & Trichy. 316 marine-grade steel, 500+ projects, 5-yr written warranty.',
        images: [`${SITE_URL}/Invisible%20Grill%20Balcony%20Safety%20Nets.jpg`]
    }
}

export default function AboutPage() {
    const aboutSchema = {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "AboutPage",
                "@id": `${SITE_URL}/about/#webpage`,
                "url": `${SITE_URL}/about`,
                "name": "About John Enterprises",
                "description": "Information about John Enterprises, leading safety netting and invisible grill specialists serving Coimbatore, Chennai, Pondicherry, and Trichy since 2014."
            },
            {
                "@type": "BreadcrumbList",
                "@id": `${SITE_URL}/about/#breadcrumb`,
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
                        "name": "About Us",
                        "item": `${SITE_URL}/about`
                    }
                ]
            }
        ]
    }

    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutSchema) }}
            />
            <AboutClient />
        </>
    )
}

