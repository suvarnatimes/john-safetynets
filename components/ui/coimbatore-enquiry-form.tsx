"use client";

import React, { useState, useEffect } from "react";
import { coimbatoreServices } from "@/lib/coimbatore-data";
import { Send } from "lucide-react";
import { trackFormSubmit } from "@/components/ui/ga-events";

interface CoimbatoreEnquiryFormProps {
  defaultServiceSlug?: string;
  className?: string;
}

export function CoimbatoreEnquiryForm({
  defaultServiceSlug,
  className = "",
}: CoimbatoreEnquiryFormProps) {
  const [selectedService, setSelectedService] = useState(defaultServiceSlug || "balcony-safety-nets");
  const [area, setArea] = useState("");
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

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    trackFormSubmit(
      typeof window !== "undefined" ? window.location.pathname : "/location/coimbatore",
      selectedService,
      area
    );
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
              Your Name
            </label>
            <input
              type="text"
              id="enquiry-name"
              name="name"
              required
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
    </div>
  );
}
