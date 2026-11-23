import type { Metadata } from 'next'
import ContactClient from './ContactClient'

export const metadata: Metadata = {
    title: 'Contact John Enterprises | Free Site Visit in Coimbatore & Tamil Nadu',
    description: 'Get a free site visit in Coimbatore, Chennai, Pondicherry or Trichy. Call, WhatsApp or fill the form for safety nets and invisible grills.',
    alternates: {
        canonical: 'https://johnbalconysafetynets.com/contact',
    },
    openGraph: {
        title: 'Contact John Enterprises | Free Site Visit in Coimbatore & Tamil Nadu',
        description: 'Get a free site visit in Coimbatore, Chennai, Pondicherry or Trichy. Call, WhatsApp or fill the form for safety nets and invisible grills.',
        type: 'website',
    }
}

export default function ContactPage() {
    return <ContactClient />
}
