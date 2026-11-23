"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Mail, MapPin, Phone, Send, MessageSquare, MessageCircle, CheckCircle2 } from "lucide-react"
import { isReady, coimbatoreContact, defaultContact } from "@/lib/siteConfig"
import { trackFormSubmit } from "@/components/ui/ga-events"

export default function ContactClient() {
    const activePhone = isReady(coimbatoreContact.phone) ? coimbatoreContact.phone : defaultContact.phone
    const activePhoneHref = isReady(coimbatoreContact.phoneHref) ? coimbatoreContact.phoneHref : defaultContact.phoneHref
    const activeWhatsapp = isReady(coimbatoreContact.whatsapp) ? coimbatoreContact.whatsapp : defaultContact.whatsapp
    const activeEmail = isReady(coimbatoreContact.email) ? coimbatoreContact.email : defaultContact.email

    const [formData, setFormData] = useState({
        name: "",
        phone: "",
        service: "Balcony Safety Nets",
        area: "",
        message: ""
    })

    const [utmParams, setUtmParams] = useState({
        utm_source: "",
        utm_medium: "",
        utm_campaign: "",
        gclid: ""
    })

    useEffect(() => {
        if (typeof window !== "undefined") {
            const params = new URLSearchParams(window.location.search)
            setUtmParams({
                utm_source: params.get("utm_source") || "",
                utm_medium: params.get("utm_medium") || "",
                utm_campaign: params.get("utm_campaign") || "",
                gclid: params.get("gclid") || ""
            })
        }
    }, [])

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target
        setFormData(prev => ({ ...prev, [name]: value }))
    }

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        const { name, phone, service, area, message } = formData

        trackFormSubmit('/contact', service, area)

        const text = `*New Inquiry for John Enterprises*%0A%0A` +
            `*Name:* ${encodeURIComponent(name)}%0A` +
            `*Phone:* ${encodeURIComponent(phone)}%0A` +
            `*Service Needed:* ${encodeURIComponent(service)}%0A` +
            (area ? `*Area/Locality:* ${encodeURIComponent(area)}%0A` : "") +
            (message ? `*Message:* ${encodeURIComponent(message)}%0A` : "") +
            (utmParams.utm_source ? `%0A*Source:* ${encodeURIComponent(utmParams.utm_source)}` : "") +
            (utmParams.utm_campaign ? ` (${encodeURIComponent(utmParams.utm_campaign)})` : "")

        const whatsappUrl = `https://wa.me/${activeWhatsapp}?text=${text}`
        window.open(whatsappUrl, "_blank")
    }

    const serviceOptions = [
        "Balcony Safety Nets",
        "Invisible Grills",
        "Pigeon Safety Nets",
        "Child Safety Nets",
        "Pet Safety Nets",
        "Sports Practice Nets",
        "Cloth Hanger Services",
        "Duct Area Nets",
        "Monkey Safety Nets",
        "Staircase Invisible Grills",
        "Other"
    ]

    return (
        <div className="min-h-screen bg-slate-50 pt-28 lg:pt-20 pb-16">
            <div className="container-large">
                {/* Header */}
                <div className="bg-white border-2 border-slate-200 rounded-[3px] p-6 sm:p-8 mb-6 shadow-xs">
                    <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-[2px] bg-blue-100 border border-blue-200 text-blue-800 text-xs font-black uppercase tracking-wider mb-3">
                        <MessageSquare className="w-3.5 h-3.5" />
                        Direct Customer Support &amp; Site Bookings
                    </div>
                    <h1 className="text-2xl sm:text-4xl md:text-5xl font-black text-slate-900 tracking-tight mb-3">
                        Schedule a Free Site Inspection &amp; Measurement
                    </h1>
                    <p className="text-xs sm:text-sm md:text-base text-slate-600 font-medium max-w-3xl leading-relaxed">
                        Contact our local safety engineers directly for same-day site visits, custom pricing quotes, and professional installation inquiries in Coimbatore, Chennai, Pondicherry, and Trichy.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                    {/* Left: Contact Info Strip */}
                    <div className="lg:col-span-4 space-y-4">
                        {[
                            { icon: <Phone className="w-5 h-5 text-red-600" />, label: "Call Customer Support", val: activePhone, sub: "Available 8:00 AM - 9:00 PM Daily", href: activePhoneHref },
                            { icon: <MessageCircle className="w-5 h-5 text-green-600" />, label: "WhatsApp Direct Chat", val: activePhone, sub: "Instant Photo Estimate & Quotes", href: `https://wa.me/${activeWhatsapp}` },
                            { icon: <Mail className="w-5 h-5 text-blue-600" />, label: "Email Inquiries", val: activeEmail, sub: "Quick Response Guaranteed", href: `mailto:${activeEmail}` },
                            { icon: <MapPin className="w-5 h-5 text-slate-800" />, label: "Service Hubs", val: "Coimbatore • Chennai • Pondicherry • Trichy", sub: "Same-Day Site Visit Coverage", href: "#" }
                        ].map((item, i) => (
                            <div key={i} className="bg-white border-2 border-slate-200 rounded-[3px] p-4 shadow-xs flex items-start gap-3.5">
                                <div className="w-10 h-10 rounded-[2px] bg-slate-100 border border-slate-200 flex items-center justify-center shrink-0">
                                    {item.icon}
                                </div>
                                <div className="min-w-0">
                                    <div className="text-[10px] font-black text-slate-500 uppercase tracking-wider">{item.label}</div>
                                    <a href={item.href} className="text-xs sm:text-sm font-black text-slate-900 hover:text-blue-700 block truncate">
                                        {item.val}
                                    </a>
                                    <div className="text-[11px] text-slate-500 font-semibold">{item.sub}</div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Right: Booking Form */}
                    <div className="lg:col-span-8 bg-white border-2 border-slate-200 rounded-[3px] p-6 sm:p-8 shadow-xs">
                        {/* Prominent Free Site Visit in Coimbatore CTA */}
                        <div className="bg-gradient-to-r from-blue-700 via-indigo-700 to-blue-800 text-white rounded-[3px] p-4 sm:p-5 mb-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-sm border border-blue-600">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full bg-yellow-400 text-slate-950 flex items-center justify-center shrink-0 font-black shadow-xs">
                                    <MapPin className="w-5 h-5" />
                                </div>
                                <div>
                                    <div className="inline-flex items-center gap-1 text-[11px] font-black uppercase tracking-wider text-yellow-300">
                                        <CheckCircle2 className="w-3.5 h-3.5 text-yellow-300" />
                                        Free Site Visit in Coimbatore
                                    </div>
                                    <div className="text-sm sm:text-base font-black text-white leading-tight">
                                        Same-day inspection &amp; instant quote in Kovai
                                    </div>
                                    <div className="text-[11px] text-blue-100 font-medium">
                                        Covering Saravanampatti, RS Puram, Peelamedu, Gandhipuram &amp; all areas
                                    </div>
                                </div>
                            </div>
                            <Button variant="call" size="sm" asChild className="shrink-0 font-black text-xs uppercase tracking-wider h-9">
                                <a href={activePhoneHref} className="flex items-center gap-1.5">
                                    <Phone className="w-3.5 h-3.5" />
                                    <span>Call: {activePhone}</span>
                                </a>
                            </Button>
                        </div>

                        <h3 className="text-lg font-black text-slate-900 mb-4 pb-2 border-b border-slate-200">
                            Book Free Site Audit &amp; Quote
                        </h3>

                        <form className="space-y-4" onSubmit={handleSubmit}>
                            {/* Hidden UTM and tracking fields */}
                            <input type="hidden" name="utm_source" value={utmParams.utm_source} />
                            <input type="hidden" name="utm_medium" value={utmParams.utm_medium} />
                            <input type="hidden" name="utm_campaign" value={utmParams.utm_campaign} />
                            <input type="hidden" name="gclid" value={utmParams.gclid} />

                            {/* 1. Name */}
                            <div>
                                <label htmlFor="contact-name" className="block text-xs font-black text-slate-700 uppercase tracking-wider mb-1.5">
                                    Your Full Name *
                                </label>
                                <input
                                    type="text"
                                    id="contact-name"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    required
                                    placeholder="e.g. Ramesh Kumar"
                                    className="w-full bg-white border-2 border-slate-300 rounded-[2px] px-3.5 py-2 text-slate-900 focus:outline-none focus:border-blue-700 font-bold text-xs sm:text-sm"
                                />
                            </div>

                            {/* 2. Phone */}
                            <div>
                                <label htmlFor="contact-phone" className="block text-xs font-black text-slate-700 uppercase tracking-wider mb-1.5">
                                    Phone / Mobile Number *
                                </label>
                                <input
                                    type="tel"
                                    inputMode="tel"
                                    id="contact-phone"
                                    name="phone"
                                    value={formData.phone}
                                    onChange={handleChange}
                                    required
                                    placeholder="e.g. 9876543210"
                                    className="w-full bg-white border-2 border-slate-300 rounded-[2px] px-3.5 py-2 text-slate-900 focus:outline-none focus:border-blue-700 font-bold text-xs sm:text-sm"
                                />
                            </div>

                            {/* 3. Service Needed */}
                            <div>
                                <label htmlFor="contact-service" className="block text-xs font-black text-slate-700 uppercase tracking-wider mb-1.5">
                                    Service Needed *
                                </label>
                                <select
                                    id="contact-service"
                                    name="service"
                                    value={formData.service}
                                    onChange={handleChange}
                                    className="w-full bg-white border-2 border-slate-300 rounded-[2px] px-3.5 py-2 text-slate-900 focus:outline-none focus:border-blue-700 font-bold text-xs sm:text-sm"
                                >
                                    {serviceOptions.map((opt) => (
                                        <option key={opt} value={opt}>
                                            {opt}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            {/* 4. Area / Locality */}
                            <div>
                                <label htmlFor="contact-area" className="block text-xs font-black text-slate-700 uppercase tracking-wider mb-1.5">
                                    Area / Locality
                                </label>
                                <input
                                    type="text"
                                    id="contact-area"
                                    name="area"
                                    value={formData.area}
                                    onChange={handleChange}
                                    placeholder="e.g. Saravanampatti, RS Puram"
                                    className="w-full bg-white border-2 border-slate-300 rounded-[2px] px-3.5 py-2 text-slate-900 focus:outline-none focus:border-blue-700 font-bold text-xs sm:text-sm"
                                />
                            </div>

                            {/* 5. Message */}
                            <div>
                                <label htmlFor="contact-message" className="block text-xs font-black text-slate-700 uppercase tracking-wider mb-1.5">
                                    Message
                                </label>
                                <textarea
                                    id="contact-message"
                                    name="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    rows={3}
                                    placeholder="Enter your approximate balcony size, floor level, or questions..."
                                    className="w-full bg-white border-2 border-slate-300 rounded-[2px] px-3.5 py-2 text-slate-900 focus:outline-none focus:border-blue-700 font-bold text-xs sm:text-sm resize-none"
                                />
                            </div>

                            <Button type="submit" variant="primary" size="lg" className="w-full h-11 text-xs sm:text-sm font-black uppercase tracking-wider">
                                <span>Submit &amp; Connect on WhatsApp</span>
                                <Send className="ml-2 w-4 h-4" />
                            </Button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    )
}
