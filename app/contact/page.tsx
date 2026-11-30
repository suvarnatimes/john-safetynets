import type { Metadata } from 'next'
import ContactClient from './ContactClient'
import { SITE_URL } from '@/lib/siteConfig'

export const metadata: Metadata = {
    title: 'Contact John Enterprises | Free Same-Day Site Inspection',
    description: 'Book free on-site safety net measurement in Coimbatore, Chennai, Pondy or Trichy. Transparent sq.ft pricing & 5-year warranty. Call +91 72000 92393.',
    alternates: {
        canonical: `${SITE_URL}/contact`,
    },
    openGraph: {
        title: 'Contact John Enterprises | Free Same-Day Site Inspection',
        description: 'Book free on-site safety net measurement in Coimbatore, Chennai, Pondy or Trichy. Transparent sq.ft pricing & 5-year warranty. Call +91 72000 92393.',
        url: `${SITE_URL}/contact`,
        type: 'website',
        images: [{ url: `${SITE_URL}/Invisible%20Grill%20Balcony%20Safety%20Nets.jpg` }]
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Contact John Enterprises | Free Same-Day Site Inspection',
        description: 'Book free on-site safety net measurement in Coimbatore, Chennai, Pondy or Trichy. Transparent sq.ft pricing & 5-year warranty. Call +91 72000 92393.',
        images: [`${SITE_URL}/Invisible%20Grill%20Balcony%20Safety%20Nets.jpg`]
    }
}

export default function ContactPage() {
    const contactSchema = {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "ContactPage",
                "@id": `${SITE_URL}/contact/#webpage`,
                "url": `${SITE_URL}/contact`,
                "name": "Contact John Enterprises",
                "description": "Book a free on-site inspection for balcony safety nets and invisible grills across Coimbatore, Chennai, Pondicherry, and Trichy."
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
                        "name": "Contact Us",
                        "item": `${SITE_URL}/contact`
                    }
                ]
            }
        ]
    }

    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(contactSchema) }}
            />
            <ContactClient />
        </>
    )
}

