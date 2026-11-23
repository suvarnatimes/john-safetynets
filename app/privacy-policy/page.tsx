import type { Metadata } from "next";
import Link from "next/link";
import { ShieldCheck, Lock, Eye, Mail, Phone, MapPin, ChevronRight, Home, CheckCircle2 } from "lucide-react";
import { brand, defaultContact, coimbatoreContact } from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: "Privacy Policy | John Enterprises Safety Nets",
  description:
    "Privacy Policy for John Enterprises. Learn how we collect, handle, and protect your personal information when requesting safety net and invisible grill quotes.",
  alternates: {
    canonical: `${brand.baseUrl}/privacy-policy`,
  },
  openGraph: {
    title: "Privacy Policy | John Enterprises",
    description:
      "Learn how John Enterprises collects, handles, and protects customer inquiry details and location data.",
    url: `${brand.baseUrl}/privacy-policy`,
    siteName: brand.name,
    locale: "en_IN",
    type: "website",
  },
};

export default function PrivacyPolicyPage() {
  const lastUpdated = "November 23, 2026";

  return (
    <div className="min-h-screen bg-slate-50 pt-28 lg:pt-20 pb-16">
      <div className="container-large max-w-4xl">
        {/* Breadcrumb Navigation */}
        <nav aria-label="Breadcrumb" className="mb-4">
          <ol className="flex items-center gap-1.5 text-xs font-semibold text-slate-500">
            <li>
              <Link
                href="/"
                className="flex items-center gap-1 text-slate-600 hover:text-blue-600 transition-colors"
              >
                <Home className="w-3.5 h-3.5" />
                <span>Home</span>
              </Link>
            </li>
            <li>
              <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            </li>
            <li className="text-slate-900 font-bold" aria-current="page">
              Privacy Policy
            </li>
          </ol>
        </nav>

        {/* Page Header */}
        <div className="bg-white border-2 border-slate-300 rounded-[3px] p-6 sm:p-8 md:p-10 mb-8 shadow-xs">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-[2px] bg-blue-100 border border-blue-200 text-blue-800 text-xs font-black uppercase tracking-wider mb-4">
            <Lock className="w-3.5 h-3.5" />
            Legal & Data Protection
          </div>

          <h1 className="text-2xl sm:text-3xl md:text-4xl font-black text-slate-900 tracking-tight mb-3">
            Privacy Policy
          </h1>

          <p className="text-xs sm:text-sm text-slate-600 font-medium">
            Effective Date & Last Updated: <strong>{lastUpdated}</strong>
          </p>

          <p className="text-sm text-slate-700 font-medium leading-relaxed mt-4">
            At <strong>John Enterprises</strong> (operating{" "}
            <a href={brand.baseUrl} className="text-blue-600 font-bold hover:underline">
              {brand.baseUrl}
            </a>
            ), we respect your privacy and are committed to safeguarding the personal information you share with us. This Privacy Policy explains what data we collect when you visit our website, request a quote, or book an on-site safety net inspection, who receives your information, and how we ensure your details remain strictly confidential.
          </p>
        </div>

        {/* Content Body */}
        <div className="space-y-6">
          {/* Section 1: Information We Collect */}
          <section className="bg-white border-2 border-slate-200 rounded-[3px] p-6 sm:p-8 shadow-xs">
            <div className="flex items-center gap-2.5 mb-3">
              <Eye className="w-5 h-5 text-blue-600" />
              <h2 className="text-lg sm:text-xl font-black text-slate-900">
                1. Information We Collect
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed mb-4">
              When you submit an inquiry form on our website or contact us via telephone or WhatsApp, we collect only the details necessary to schedule site visits, calculate material estimates, and complete safety installations:
            </p>
            <ul className="text-xs sm:text-sm text-slate-700 space-y-2 list-disc list-inside ml-2">
              <li>
                <strong>Full Name:</strong> To identify you and personalize our communications and quote documents.
              </li>
              <li>
                <strong>Phone Number:</strong> Essential for confirming site visit appointments, sending WhatsApp quotes, and allowing technicians to contact you on the day of inspection.
              </li>
              <li>
                <strong>Location / Area / City:</strong> (e.g., Saravanampatti, RS Puram, Peelamedu, Coimbatore, Chennai, Pondicherry, Trichy). Used to route field technicians to your locality without transit delays.
              </li>
              <li>
                <strong>Service Requested:</strong> (e.g., Balcony Safety Nets, 316 Invisible Grills, Pigeon Nets, Child Safety Nets) to assign the right specialist and tools.
              </li>
              <li>
                <strong>Optional Message / Notes:</strong> Any specific dimensions, floor level, or architectural details you provide voluntarily.
              </li>
              <li>
                <strong>Advertising & Analytics Data:</strong> Technical parameters including campaign tags (<code>utm_source</code>, <code>utm_medium</code>, <code>utm_campaign</code>, <code>gclid</code>) and aggregated usage metrics via Google Analytics 4 to evaluate advertising performance.
              </li>
            </ul>
          </section>

          {/* Section 2: Who Receives Your Inquiries */}
          <section className="bg-white border-2 border-slate-200 rounded-[3px] p-6 sm:p-8 shadow-xs">
            <div className="flex items-center gap-2.5 mb-3">
              <ShieldCheck className="w-5 h-5 text-green-600" />
              <h2 className="text-lg sm:text-xl font-black text-slate-900">
                2. Who Receives and Handles Your Inquiries
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed mb-3">
              Your inquiry details are received <strong>directly and exclusively</strong> by authorized personnel of John Enterprises:
            </p>
            <div className="bg-slate-50 border border-slate-200 rounded-[3px] p-4 text-xs sm:text-sm text-slate-700 space-y-2">
              <p>
                <strong>Recipient Team:</strong> John Enterprises Operations & Dispatch Team
              </p>
              <p>
                <strong>Primary Helpline:</strong> {defaultContact.phone}
              </p>
              <p>
                <strong>Direct WhatsApp Operations:</strong> wa.me/{defaultContact.whatsapp}
              </p>
              <p>
                <strong>Official Email:</strong> {defaultContact.email}
              </p>
            </div>
            <div className="mt-4 p-3 bg-green-50 border border-green-200 rounded-[2px] flex items-start gap-2 text-xs text-green-900 font-bold">
              <CheckCircle2 className="w-4 h-4 text-green-700 shrink-0 mt-0.5" />
              <span>
                Strict Zero-Spam Guarantee: We NEVER sell, rent, trade, or share your contact details with external third-party telemarketers, lead brokers, or marketing agencies.
              </span>
            </div>
          </section>

          {/* Section 3: How We Use Your Information */}
          <section className="bg-white border-2 border-slate-200 rounded-[3px] p-6 sm:p-8 shadow-xs">
            <h2 className="text-lg sm:text-xl font-black text-slate-900 mb-3">
              3. How We Use Your Information
            </h2>
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed mb-3">
              We process your personal information strictly for legitimate business purposes:
            </p>
            <ol className="text-xs sm:text-sm text-slate-700 space-y-2 list-decimal list-inside ml-2">
              <li>Scheduling free on-site inspections and precision laser balcony measurements.</li>
              <li>Providing transparent, fixed-rate written quotations.</li>
              <li>Coordinating technician arrival and installation timing.</li>
              <li>Issuing your signed 5-year replacement warranty certificate post-installation.</li>
              <li>Customer service, post-installation support, and warranty claims assistance.</li>
              <li>Measuring the effectiveness of our Google Ads and Meta advertising campaigns.</li>
            </ol>
          </section>

          {/* Section 4: Data Storage & Security */}
          <section className="bg-white border-2 border-slate-200 rounded-[3px] p-6 sm:p-8 shadow-xs">
            <h2 className="text-lg sm:text-xl font-black text-slate-900 mb-3">
              4. Data Retention & Security
            </h2>
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
              We retain customer contact records only as long as required to service your inquiry, complete your installation, and honor your 5-year written warranty obligations. All communication sent over WhatsApp is subject to end-to-end encryption. Our website is secured with 256-bit SSL encryption (HTTPS) to prevent unauthorized interception of form transmissions.
            </p>
          </section>

          {/* Section 5: Cookies and Analytics */}
          <section className="bg-white border-2 border-slate-200 rounded-[3px] p-6 sm:p-8 shadow-xs">
            <h2 className="text-lg sm:text-xl font-black text-slate-900 mb-3">
              5. Cookies & Advertising Analytics
            </h2>
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed mb-3">
              We use standard, privacy-preserving tracking technologies to improve user experience and measure ad campaigns:
            </p>
            <ul className="text-xs sm:text-sm text-slate-700 space-y-2 list-disc list-inside ml-2">
              <li>
                <strong>Google Analytics 4:</strong> Helps us understand anonymous site traffic patterns, browser types, and popular pages without identifying individual users.
              </li>
              <li>
                <strong>Google Ads Conversion Tracking:</strong> Measures when an advertisement leads to a phone call or inquiry form submission.
              </li>
            </ul>
            <p className="text-xs sm:text-sm text-slate-600 mt-3">
              You can disable cookies in your browser settings at any time without affecting your ability to browse our website or contact us.
            </p>
          </section>

          {/* Section 6: Your Rights */}
          <section className="bg-white border-2 border-slate-200 rounded-[3px] p-6 sm:p-8 shadow-xs">
            <h2 className="text-lg sm:text-xl font-black text-slate-900 mb-3">
              6. Your Privacy Rights
            </h2>
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
              Under applicable Indian data protection laws, you have the right to request access to the personal data we hold about you, request corrections, or request complete deletion of your contact records once warranty obligations have lapsed. To exercise these rights, please contact our privacy officer using the details below.
            </p>
          </section>

          {/* Section 7: Contact Us */}
          <section className="bg-slate-900 text-white border-2 border-slate-800 rounded-[3px] p-6 sm:p-8 shadow-xs">
            <h2 className="text-lg sm:text-xl font-black text-white mb-2">
              7. Contact Our Privacy Team
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 mb-5 leading-relaxed">
              If you have any questions about this Privacy Policy or how your inquiry data is managed, please reach out to us directly:
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm">
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-red-400 shrink-0" />
                <div>
                  <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Helpline</div>
                  <a href={defaultContact.phoneHref} className="font-bold text-white hover:text-blue-400">
                    {defaultContact.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-blue-400 shrink-0" />
                <div>
                  <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Email</div>
                  <a href={`mailto:${defaultContact.email}`} className="font-bold text-white hover:text-blue-400">
                    {defaultContact.email}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-3 sm:col-span-2">
                <MapPin className="w-4 h-4 text-green-400 shrink-0" />
                <div>
                  <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Office & Service Area</div>
                  <span className="font-bold text-white">
                    John Enterprises — Coimbatore (Kovai), Chennai, Pondicherry, and Trichy, Tamil Nadu, India.
                  </span>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
