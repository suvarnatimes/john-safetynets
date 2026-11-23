"use client";

import React, { useState, useEffect } from "react";
import { coimbatoreServices } from "@/lib/coimbatore-data";
import { Send, CheckCircle2, MessageCircle, Phone, ArrowRight } from "lucide-react";
import { trackFormSubmit } from "@/components/ui/ga-events";
import { coimbatoreContact, defaultContact, isReady } from "@/lib/siteConfig";

interface CoimbatoreEnquiryFormProps {
  defaultServiceSlug?: string;
  className?: string;
}

export function CoimbatoreEnquiryForm({
  defaultServiceSlug,
  className = "",
}: CoimbatoreEnquiryFormProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [selectedService, setSelectedService] = useState(defaultServiceSlug || "balcony-safety-nets");
  const [area, setArea] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [whatsappLink, setWhatsappLink] = useState("");

  const [utmParams, setUtmParams] = useState({
    utmSource: "",
    utmMedium: "",
    utmCampaign: "",
    gclid: "",
  });

  useEffect(() => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      setUtmParams({
        utmSource: params.get("utm_source") || "",
        utmMedium: params.get("utm_medium") || "",
        utmCampaign: params.get("utm_campaign") || "",
        gclid: params.get("gclid") || "",
      });
    }
  }, []);

  const activePhone = isReady(coimbatoreContact.phone) ? coimbatoreContact.phone : defaultContact.phone;
  const activeWhatsapp = isReady(coimbatoreContact.whatsapp) ? coimbatoreContact.whatsapp : defaultContact.whatsapp;

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!name.trim() || !phone.trim()) return;

    const currentPath = typeof window !== "undefined" ? window.location.pathname : "/location/coimbatore";
    trackFormSubmit(currentPath, selectedService, area);

    const matchedService = coimbatoreServices.find((s) => s.slug === selectedService);
    const serviceTitle = matchedService ? matchedService.title : selectedService;

    const text =
      `*New Inquiry — Coimbatore (Kovai)*\n\n` +
      `*Name:* ${name.trim()}\n` +
      `*Phone:* ${phone.trim()}\n` +
      `*Service Needed:* ${serviceTitle}\n` +
      (area.trim() ? `*Area/Locality:* ${area.trim()}\n` : "") +
      (message.trim() ? `*Details/Message:* ${message.trim()}\n` : "") +
      (utmParams.utmSource ? `\n*Source:* ${utmParams.utmSource}` : "") +
      (utmParams.utmCampaign ? ` (${utmParams.utmCampaign})` : "");

    const waUrl = `https://wa.me/${activeWhatsapp}?text=${encodeURIComponent(text)}`;
    setWhatsappLink(waUrl);
    setSubmitted(true);

    // Open WhatsApp in a new tab for instant connection
    window.open(waUrl, "_blank");

    // Also send to backend API asynchronously for server logging / audit
    try {
      fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          phone: phone.trim(),
          service: serviceTitle,
          area: area.trim(),
          message: message.trim(),
          utm_source: utmParams.utmSource,
          utm_campaign: utmParams.utmCampaign,
          gclid: utmParams.gclid,
        }),
      }).catch(() => {});
    } catch {
      // Non-blocking
    }
  };

  return (
    <div
      className={`bg-white border-2 border-slate-300 rounded-[3px] p-5 sm:p-7 shadow-sm ${className}`}
    >
      <div className="mb-5 border-b border-slate-200 pb-4">
        <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-[2px] bg-blue-100 border border-blue-200 text-blue-800 text-[11px] font-black uppercase tracking-wider mb-2">
          Free Site Visit & Quote
        </div>
        <h3 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
          Book a Free On-Site Inspection in Coimbatore
        </h3>
        <p className="text-xs sm:text-sm text-slate-600 font-medium mt-1 leading-relaxed">
          Zero commitment. Our Coimbatore technician measures your balcony and provides a clear written quotation on the spot.
        </p>
      </div>

      {submitted ? (
        <div className="bg-green-50 border-2 border-green-300 rounded-[3px] p-6 text-center space-y-4">
          <div className="w-12 h-12 bg-green-500 text-white rounded-full flex items-center justify-center mx-auto shadow-sm">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <div>
            <h4 className="text-lg font-black text-slate-900">
              Thank You, {name}!
            </h4>
            <p className="text-xs sm:text-sm text-slate-700 font-medium mt-1">
              Your free site inspection request has been submitted. We are connecting you directly to our Coimbatore team on WhatsApp.
            </p>
            <p className="text-xs text-slate-600 font-semibold mt-2">
              Our safety engineer will also call you at <span className="font-black text-slate-900">{phone}</span> shortly to confirm your preferred visit time.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-2 pt-2">
            {whatsappLink && (
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto h-10 px-4 bg-[#25D366] hover:bg-[#20bd5a] text-white font-black text-xs uppercase tracking-wider rounded-[3px] inline-flex items-center justify-center gap-2 transition-all shadow-xs"
              >
                <MessageCircle className="w-4 h-4 fill-white" />
                <span>Open WhatsApp Chat</span>
              </a>
            )}
            <a
              href={`tel:${activePhone.replace(/\s+/g, "")}`}
              className="w-full sm:w-auto h-10 px-4 bg-red-600 hover:bg-red-700 text-white font-black text-xs uppercase tracking-wider rounded-[3px] inline-flex items-center justify-center gap-2 transition-all shadow-xs"
            >
              <Phone className="w-3.5 h-3.5 fill-white" />
              <span>Call: {activePhone}</span>
            </a>
          </div>

          <button
            type="button"
            onClick={() => {
              setSubmitted(false);
              setName("");
              setPhone("");
              setMessage("");
            }}
            className="text-xs font-bold text-slate-500 hover:text-blue-600 underline pt-2 block mx-auto cursor-pointer"
          >
            Submit another enquiry
          </button>
        </div>
      ) : (
        <form method="POST" action="/api/enquiry" onSubmit={handleSubmit} className="space-y-4">
          {/* Hidden UTM and tracking fields */}
          <input type="hidden" name="utm_source" value={utmParams.utmSource} />
          <input type="hidden" name="utm_medium" value={utmParams.utmMedium} />
          <input type="hidden" name="utm_campaign" value={utmParams.utmCampaign} />
          <input type="hidden" name="gclid" value={utmParams.gclid} />
          <input type="hidden" name="city" value="coimbatore" />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Full Name */}
            <div>
              <label
                htmlFor="enquiry-name"
                className="block text-xs font-black uppercase tracking-wider text-slate-700 mb-1.5"
              >
                Your Name <span className="text-red-600">*</span>
              </label>
              <input
                type="text"
                id="enquiry-name"
                name="name"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Ramesh Kumar"
                className="w-full h-11 px-3.5 bg-slate-50 border border-slate-300 rounded-[3px] text-sm font-semibold text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-blue-600 focus:ring-1 focus:ring-blue-600 outline-none transition-colors"
              />
            </div>

            {/* Phone Number */}
            <div>
              <label
                htmlFor="enquiry-phone"
                className="block text-xs font-black uppercase tracking-wider text-slate-700 mb-1.5"
              >
                Phone Number <span className="text-red-600">*</span>
              </label>
              <input
                type="tel"
                id="enquiry-phone"
                name="phone"
                required
                inputMode="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="e.g. 98765 43210"
                className="w-full h-11 px-3.5 bg-slate-50 border border-slate-300 rounded-[3px] text-sm font-semibold text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-blue-600 focus:ring-1 focus:ring-blue-600 outline-none transition-colors"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Service Needed */}
            <div>
              <label
                htmlFor="enquiry-service"
                className="block text-xs font-black uppercase tracking-wider text-slate-700 mb-1.5"
              >
                Service Needed
              </label>
              <select
                id="enquiry-service"
                name="service"
                value={selectedService}
                onChange={(e) => setSelectedService(e.target.value)}
                className="w-full h-11 px-3.5 bg-slate-50 border border-slate-300 rounded-[3px] text-sm font-semibold text-slate-900 focus:bg-white focus:border-blue-600 focus:ring-1 focus:ring-blue-600 outline-none transition-colors"
              >
                {coimbatoreServices.map((service) => (
                  <option key={service.slug} value={service.slug}>
                    {service.title}
                  </option>
                ))}
              </select>
            </div>

            {/* Area / Locality */}
            <div>
              <label
                htmlFor="enquiry-area"
                className="block text-xs font-black uppercase tracking-wider text-slate-700 mb-1.5"
              >
                Area / Locality in Coimbatore
              </label>
              <input
                type="text"
                id="enquiry-area"
                name="area"
                value={area}
                onChange={(e) => setArea(e.target.value)}
                placeholder="e.g. Saravanampatti, RS Puram, Peelamedu"
                className="w-full h-11 px-3.5 bg-slate-50 border border-slate-300 rounded-[3px] text-sm font-semibold text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-blue-600 focus:ring-1 focus:ring-blue-600 outline-none transition-colors"
              />
            </div>
          </div>

          {/* Message */}
          <div>
            <label
              htmlFor="enquiry-message"
              className="block text-xs font-black uppercase tracking-wider text-slate-700 mb-1.5"
            >
              Message / Details (Optional)
            </label>
            <textarea
              id="enquiry-message"
              name="message"
              rows={3}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Balcony dimensions, floor number, type of apartment, or preferred visit time..."
              className="w-full p-3 bg-slate-50 border border-slate-300 rounded-[3px] text-sm font-semibold text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-blue-600 focus:ring-1 focus:ring-blue-600 outline-none transition-colors resize-y"
            ></textarea>
          </div>

          <button
            type="submit"
            className="w-full h-12 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white font-black text-xs sm:text-sm uppercase tracking-wider rounded-[3px] shadow-sm flex items-center justify-center gap-2 transition-all cursor-pointer"
          >
            <Send className="w-4 h-4" />
            <span>Request Free Site Visit & Quote</span>
          </button>

          <p className="text-[11px] text-slate-500 text-center font-medium">
            We respect your privacy. No spam. A technician will contact you to confirm the convenient time.
          </p>
        </form>
      )}
    </div>
  );
}
