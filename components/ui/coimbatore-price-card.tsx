import Link from "next/link";
import { CheckCircle2, ShieldCheck } from "lucide-react";
import { pricing } from "@/lib/siteConfig";

interface CoimbatorePriceCardProps {
  heading?: string;
  compact?: boolean;
}

export function CoimbatorePriceCard({
  heading = "Coimbatore Safety Net & Invisible Grill Price Card",
  compact = false,
}: CoimbatorePriceCardProps) {
  const rows = [
    {
      service: "Balcony Safety Nets (HDPE)",
      href: "/location/coimbatore/balcony-safety-nets",
      rate: `${pricing.balconyNets.currency}${pricing.balconyNets.min}–${pricing.balconyNets.currency}${pricing.balconyNets.max} / sq.ft`,
      example: "₹1,080 – ₹1,680 (60 sq.ft)",
      spec: "UV-stabilised virgin HDPE, SS wire border & hooks",
    },
    {
      service: "Pigeon / Anti-Bird Nets (25 mm)",
      href: "/location/coimbatore/pigeon-safety-nets",
      rate: `${pricing.balconyNets.currency}${pricing.balconyNets.min}–${pricing.balconyNets.currency}${pricing.balconyNets.max} / sq.ft`,
      example: "₹1,080 – ₹1,680 (60 sq.ft)",
      spec: "Translucent fine mesh, blocks pigeons & keeps breeze",
    },
    {
      service: "Heavy-Duty Pet Safety Nets",
      href: "/location/coimbatore/pet-safety-nets",
      rate: `${pricing.balconyNets.currency}${pricing.balconyNets.max} / sq.ft`,
      example: "₹1,680 (60 sq.ft)",
      spec: "1.5–2.5 mm claw- & bite-resistant braided mesh",
    },
    {
      service: "316 Stainless Steel Invisible Grills",
      href: "/location/coimbatore/invisible-grills",
      rate: `${pricing.invisibleGrills.currency}${pricing.invisibleGrills.min}–${pricing.invisibleGrills.currency}${pricing.invisibleGrills.max} / sq.ft`,
      example: "₹6,600 – ₹9,600 (60 sq.ft)",
      spec: "SS 316 marine cables, 400kg+ tested, track channels",
    },
    {
      service: "Coconut Tree Safety Nets",
      href: "/location/coimbatore/coconut-tree-safety-nets",
      rate: "After free site visit",
      example: "Depends on height & span",
      spec: "2.5–4 mm knotted impact twine for nuts & fronds",
    },
    {
      service: "Bird Spikes / Mosquito / Industrial",
      href: "/location/coimbatore/bird-spikes",
      rate: "Custom site quote",
      example: "Per running ft / sq.ft",
      spec: "SS/polycarbonate spikes, pleated mesh, fall-arrest nets",
    },
  ];

  return (
    <div className="bg-white border-2 border-slate-300 rounded-[3px] overflow-hidden shadow-xs">
      <div className="bg-slate-900 text-white px-5 py-4 flex flex-wrap items-center justify-between gap-2">
        <div>
          <div className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest text-yellow-400 mb-0.5">
            <ShieldCheck className="w-3.5 h-3.5" />
            Transparent All-Inclusive Rates
          </div>
          <h2 className="text-base sm:text-xl font-black text-white tracking-tight">
            {heading}
          </h2>
        </div>
        <span className="text-[11px] font-bold text-slate-300">
          Free site visit &amp; written quote
        </span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse text-xs sm:text-sm">
          <thead>
            <tr className="bg-slate-100 border-b border-slate-200 text-slate-700">
              <th className="py-3 px-4 font-black">Service</th>
              <th className="py-3 px-4 font-black">Installed Rate</th>
              {!compact && (
                <th className="py-3 px-4 font-black">Sample 60 sq.ft Cost</th>
              )}
              <th className="py-3 px-4 font-black">Key Specification</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row, idx) => (
              <tr
                key={row.service}
                className={`border-b border-slate-200 last:border-b-0 ${
                  idx % 2 === 0 ? "bg-white" : "bg-slate-50/70"
                }`}
              >
                <td className="py-3 px-4 font-black text-slate-900">
                  <Link
                    href={row.href}
                    className="hover:text-blue-600 hover:underline transition-colors"
                  >
                    {row.service}
                  </Link>
                </td>
                <td className="py-3 px-4 font-black text-blue-700 whitespace-nowrap">
                  {row.rate}
                </td>
                {!compact && (
                  <td className="py-3 px-4 font-bold text-slate-700 whitespace-nowrap">
                    {row.example}
                  </td>
                )}
                <td className="py-3 px-4 text-slate-600 font-medium">
                  {row.spec}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="bg-blue-50 border-t border-blue-200 px-5 py-3 flex flex-wrap items-center gap-x-5 gap-y-1 text-[11px] font-bold text-blue-900">
        <span className="inline-flex items-center gap-1">
          <CheckCircle2 className="w-3.5 h-3.5 text-blue-600" />
          Material + Stainless Anchors + Labour Included
        </span>
        <span className="inline-flex items-center gap-1">
          <CheckCircle2 className="w-3.5 h-3.5 text-blue-600" />
          5-Year Written Warranty on Standard Nets &amp; Grills
        </span>
        <span className="inline-flex items-center gap-1">
          <CheckCircle2 className="w-3.5 h-3.5 text-blue-600" />
          Zero Site Visit Fee in Coimbatore
        </span>
      </div>
    </div>
  );
}
