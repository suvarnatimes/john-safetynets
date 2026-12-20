"use client";

import { useState, useMemo } from "react";
import { Calculator, MessageCircle, Phone, Info } from "lucide-react";
import {
  pricing,
  coimbatoreContact,
  defaultContact,
  isReady,
} from "@/lib/siteConfig";
import { trackWhatsAppClick, trackCallClick } from "@/components/ui/ga-events";

type EstimatorServiceKey =
  | "balcony-safety-nets"
  | "pigeon-safety-nets"
  | "invisible-grills"
  | "pet-safety-nets"
  | "child-safety-nets";

interface EstimatorOption {
  key: EstimatorServiceKey;
  label: string;
  min: number;
  max: number;
  note: string;
}

const ESTIMATOR_OPTIONS: EstimatorOption[] = [
  {
    key: "balcony-safety-nets",
    label: "Balcony Safety Nets (HDPE)",
    min: pricing.balconyNets.min,
    max: pricing.balconyNets.max,
    note: "Includes virgin UV-stabilised HDPE net, stainless border rope, hooks & installation.",
  },
  {
    key: "pigeon-safety-nets",
    label: "Pigeon / Anti-Bird Nets (25 mm)",
    min: pricing.balconyNets.min,
    max: pricing.balconyNets.max,
    note: "Fine mesh stops pigeons & doves while keeping natural airflow and sunlight.",
  },
  {
    key: "child-safety-nets",
    label: "Child Safety Balcony Nets",
    min: pricing.balconyNets.min,
    max: pricing.balconyNets.max,
    note: "Tightly tensioned perimeter anchoring to prevent climbing or pass-through.",
  },
  {
    key: "pet-safety-nets",
    label: "Heavy-Duty Pet Safety Nets",
    min: pricing.balconyNets.max,
    max: pricing.balconyNets.max,
    note: "Thicker bite- & claw-resistant twine (1.5–2.5 mm) with zero bottom gap.",
  },
  {
    key: "invisible-grills",
    label: "316 Stainless Steel Invisible Grills",
    min: pricing.invisibleGrills.min,
    max: pricing.invisibleGrills.max,
    note: "400kg+ tensile tested 316 marine cables, aluminium track channels & 5-yr warranty.",
  },
];

interface CoimbatoreCostEstimatorProps {
  defaultService?: EstimatorServiceKey;
  defaultArea?: string;
  pagePath?: string;
}

export function CoimbatoreCostEstimator({
  defaultService = "balcony-safety-nets",
  defaultArea = "",
  pagePath = "/location/coimbatore",
}: CoimbatoreCostEstimatorProps) {
  const [serviceKey, setServiceKey] = useState<EstimatorServiceKey>(defaultService);
  const [widthFt, setWidthFt] = useState<string>("10");
  const [heightFt, setHeightFt] = useState<string>("6");
  const [balconies, setBalconies] = useState<string>("1");

  const activePhone = isReady(coimbatoreContact.phone)
    ? coimbatoreContact.phone
    : defaultContact.phone;
  const activePhoneHref = isReady(coimbatoreContact.phoneHref)
    ? coimbatoreContact.phoneHref
    : defaultContact.phoneHref;
  const activeWhatsapp = isReady(coimbatoreContact.whatsapp)
    ? coimbatoreContact.whatsapp
    : defaultContact.whatsapp;

  const selected =
    ESTIMATOR_OPTIONS.find((opt) => opt.key === serviceKey) ||
    ESTIMATOR_OPTIONS[0];

  const estimate = useMemo(() => {
    const w = Math.max(0, parseFloat(widthFt) || 0);
    const h = Math.max(0, parseFloat(heightFt) || 0);
    const count = Math.max(1, parseInt(balconies, 10) || 1);
    const areaSqFt = Math.round(w * h * count * 10) / 10;
    const minTotal = Math.round(areaSqFt * selected.min);
    const maxTotal = Math.round(areaSqFt * selected.max);
    return { areaSqFt, minTotal, maxTotal, count };
  }, [widthFt, heightFt, balconies, selected]);

  const formatINR = (num: number) =>
    new Intl.NumberFormat("en-IN").format(num);

  const areaSuffix = defaultArea ? ` in ${defaultArea}, Coimbatore` : " in Coimbatore";
  const whatsappText =
    `Hi John Enterprises, I used your Cost Estimator${areaSuffix}:\n` +
    `• Service: ${selected.label}\n` +
    `• Dimensions: ${widthFt || 0} ft × ${heightFt || 0} ft × ${estimate.count} opening(s) = ${estimate.areaSqFt} sq.ft\n` +
    `• Estimated range: ₹${formatINR(estimate.minTotal)}${estimate.maxTotal > estimate.minTotal ? ` – ₹${formatINR(estimate.maxTotal)}` : ""}\n` +
    `Please confirm exact quote after a free site visit.`;

  const whatsappHref = `https://wa.me/${activeWhatsapp}?text=${encodeURIComponent(
    whatsappText
  )}`;

  return (
    <div className="bg-white border-2 border-slate-300 rounded-[3px] p-5 sm:p-7 shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-5 border-b border-slate-200">
        <div>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-[2px] bg-blue-100 border border-blue-200 text-blue-800 text-[10px] font-black uppercase tracking-wider mb-1.5">
            <Calculator className="w-3.5 h-3.5" />
            Instant Coimbatore Estimator
          </span>
          <h3 className="text-lg sm:text-2xl font-black text-slate-900 tracking-tight">
            Estimate Your Safety Net or Invisible Grill Cost
          </h3>
        </div>
        <div className="text-[11px] font-bold text-slate-500">
          Live rates from our published price card
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Inputs */}
        <div className="lg:col-span-7 space-y-4">
          <div>
            <label
              htmlFor="est-service"
              className="block text-xs font-black uppercase tracking-wider text-slate-700 mb-1.5"
            >
              1. Select Service Type
            </label>
            <select
              id="est-service"
              value={serviceKey}
              onChange={(e) =>
                setServiceKey(e.target.value as EstimatorServiceKey)
              }
              className="w-full h-11 px-3.5 bg-slate-50 border border-slate-300 rounded-[3px] text-sm font-bold text-slate-900 focus:bg-white focus:border-blue-600 outline-none"
            >
              {ESTIMATOR_OPTIONS.map((opt) => (
                <option key={opt.key} value={opt.key}>
                  {opt.label} (₹{opt.min}
                  {opt.max > opt.min ? `–₹${opt.max}` : ""}/sq.ft)
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div>
              <label
                htmlFor="est-width"
                className="block text-[11px] font-black uppercase tracking-wider text-slate-700 mb-1.5"
              >
                Width (ft)
              </label>
              <input
                id="est-width"
                type="number"
                min="1"
                step="0.5"
                inputMode="decimal"
                value={widthFt}
                onChange={(e) => setWidthFt(e.target.value)}
                className="w-full h-11 px-3 bg-slate-50 border border-slate-300 rounded-[3px] text-sm font-bold text-slate-900 focus:bg-white focus:border-blue-600 outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="est-height"
                className="block text-[11px] font-black uppercase tracking-wider text-slate-700 mb-1.5"
              >
                Height (ft)
              </label>
              <input
                id="est-height"
                type="number"
                min="1"
                step="0.5"
                inputMode="decimal"
                value={heightFt}
                onChange={(e) => setHeightFt(e.target.value)}
                className="w-full h-11 px-3 bg-slate-50 border border-slate-300 rounded-[3px] text-sm font-bold text-slate-900 focus:bg-white focus:border-blue-600 outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="est-count"
                className="block text-[11px] font-black uppercase tracking-wider text-slate-700 mb-1.5"
              >
                Openings
              </label>
              <input
                id="est-count"
                type="number"
                min="1"
                max="20"
                step="1"
                inputMode="numeric"
                value={balconies}
                onChange={(e) => setBalconies(e.target.value)}
                className="w-full h-11 px-3 bg-slate-50 border border-slate-300 rounded-[3px] text-sm font-bold text-slate-900 focus:bg-white focus:border-blue-600 outline-none"
              />
            </div>
          </div>

          <p className="text-xs text-slate-600 font-medium flex items-start gap-2 bg-slate-50 border border-slate-200 rounded-[2px] p-3">
            <Info className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
            <span>
              <strong>{selected.label}:</strong> {selected.note}
            </span>
          </p>
        </div>

        {/* Live Output Box */}
        <div className="lg:col-span-5 bg-slate-900 text-white rounded-[3px] p-5 border-2 border-slate-800 space-y-4">
          <div className="flex items-center justify-between text-xs font-bold text-slate-400 border-b border-slate-700 pb-2">
            <span>Calculated Area</span>
            <span className="text-white font-black">
              {estimate.areaSqFt} sq.ft
            </span>
          </div>

          <div>
            <div className="text-[11px] font-black uppercase tracking-wider text-blue-300 mb-1">
              Estimated Installed Cost
            </div>
            <div className="text-2xl sm:text-3xl font-black text-white tracking-tight">
              {estimate.areaSqFt > 0 ? (
                <>
                  ₹{formatINR(estimate.minTotal)}
                  {estimate.maxTotal > estimate.minTotal && (
                    <> – ₹{formatINR(estimate.maxTotal)}</>
                  )}
                </>
              ) : (
                "Enter dimensions"
              )}
            </div>
            <div className="text-[11px] text-slate-400 mt-1 font-medium">
              Rate used: ₹{selected.min}
              {selected.max > selected.min ? `–₹${selected.max}` : ""}/sq.ft •
              Final quote confirmed after free site measurement.
            </div>
          </div>

          <div className="space-y-2 pt-1">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackWhatsAppClick(pagePath, serviceKey, defaultArea || undefined)
              }
              className="w-full h-11 px-4 rounded-[3px] bg-[#25D366] hover:bg-[#20bd5a] text-white font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-colors"
            >
              <MessageCircle className="w-4 h-4 fill-white" />
              <span>Send Estimate on WhatsApp</span>
            </a>
            <a
              href={activePhoneHref}
              onClick={() =>
                trackCallClick(pagePath, serviceKey, defaultArea || undefined)
              }
              className="w-full h-10 px-4 rounded-[3px] bg-white hover:bg-slate-100 text-slate-900 font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-colors"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>Call {activePhone}</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
