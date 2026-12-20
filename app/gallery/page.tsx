import type { Metadata } from 'next'
import GalleryClient from './GalleryClient'
import { SITE_URL } from '@/lib/siteConfig'

export const metadata: Metadata = {
    title: 'Safety Net & Invisible Grill Project Gallery | Tamil Nadu',
    description: 'Installation photos of 316 invisible grills, pigeon nets & balcony safety systems across Coimbatore, Chennai & Trichy. Free site inspection available.',
    alternates: {
        canonical: `${SITE_URL}/gallery`,
    },
    openGraph: {
        title: 'Safety Net & Invisible Grill Project Gallery | Tamil Nadu',
        description: 'Installation photos of 316 invisible grills, pigeon nets & balcony safety systems across Coimbatore, Chennai & Trichy. Free site inspection available.',
        url: `${SITE_URL}/gallery`,
        type: 'website',
        images: [{ url: `${SITE_URL}/Invisible%20Grill%20Balcony%20Safety%20Nets.jpg` }]
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Safety Net & Invisible Grill Project Gallery | Tamil Nadu',
        description: 'Installation photos of 316 invisible grills, pigeon nets & balcony safety systems across Coimbatore, Chennai & Trichy. Free site inspection available.',
        images: [`${SITE_URL}/Invisible%20Grill%20Balcony%20Safety%20Nets.jpg`]
    }
}

export default function GalleryPage() {
    const gallerySchema = {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "CollectionPage",
                "@id": `${SITE_URL}/gallery/#webpage`,
                "url": `${SITE_URL}/gallery`,
                "name": "Safety Net and Invisible Grill Project Gallery",
                "description": "Verified residential and commercial safety netting photo gallery."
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
                        "name": "Project Gallery",
                        "item": `${SITE_URL}/gallery`
                    }
                ]
            }
        ]
    }

    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(gallerySchema) }}
            />
            <GalleryClient />
        </>
    )
}

