/**
 * faq-schema.tsx
 * ─────────────────────────────────────────────────────────────────────────────
 * SEO-safe FAQ component: renders ALL answers in the initial HTML
 * (for search engine indexing and AEO/GEO snippet eligibility).
 *
 * Uses <details>/<summary> for progressive disclosure — no JS required,
 * all content is in the HTML from the server, search engines can read it.
 *
 * The first item is open by default via the `open` attribute.
 * ─────────────────────────────────────────────────────────────────────────────
 */

export interface FAQSchemaItem {
  question: string;
  answer: string;
  tag?: string;
}

interface FAQSchemaProps {
  items: FAQSchemaItem[];
  /** If true, renders all items open by default (useful for schema-only blocks) */
  allOpen?: boolean;
}

export function FAQSchema({ items, allOpen }: FAQSchemaProps) {
  return (
    <div className="space-y-3">
      {items.map((item, idx) => (
        <details
          key={idx}
          open={allOpen || idx === 0}
          className="border-2 border-slate-200 rounded-[3px] overflow-hidden group open:border-blue-600 open:shadow-sm"
        >
          <summary className="flex items-center justify-between gap-3 p-4 sm:p-5 cursor-pointer list-none select-none hover:bg-slate-50 transition-colors">
            <div className="flex items-center gap-3">
              <div className="w-7 h-7 rounded-[2px] flex items-center justify-center shrink-0 text-xs font-black bg-slate-100 text-slate-700 group-open:bg-blue-600 group-open:text-white transition-colors">
                Q{idx + 1}
              </div>
              <span className="text-xs sm:text-sm md:text-base font-black text-slate-900 leading-snug">
                {item.question}
              </span>
            </div>
            {/* CSS-only chevron: rotates when open */}
            <svg
              className="w-4 h-4 shrink-0 text-slate-400 group-open:rotate-180 group-open:text-blue-600 transition-transform duration-200"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2.5}
              aria-hidden="true"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
            </svg>
          </summary>

          {/* Answer is ALWAYS in the HTML — only visually hidden when closed */}
          <div className="px-4 pb-4 sm:px-5 sm:pb-5 pt-0 border-t border-slate-100">
            <p className="text-xs sm:text-sm text-slate-600 font-medium leading-relaxed mt-3">
              {item.answer}
            </p>
            {item.tag && (
              <div className="mt-3 inline-flex items-center gap-1.5 px-2.5 py-0.5 bg-blue-50 border border-blue-200 text-blue-700 text-[10px] font-black uppercase tracking-wider rounded-[2px]">
                <svg className="w-3 h-3" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 21 12 17.77 5.82 21 7 14.14l-5-4.87 6.91-1.01L12 2z" />
                </svg>
                <span>{item.tag}</span>
              </div>
            )}
          </div>
        </details>
      ))}
    </div>
  );
}

/**
 * Builds a FAQPage JSON-LD schema object from the given FAQ items.
 * Include it via <script type="application/ld+json"> on any page with FAQs.
 */
export function buildFAQSchema(items: FAQSchemaItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}
