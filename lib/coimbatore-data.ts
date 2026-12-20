/**
 * coimbatore-data.ts
 * ─────────────────────────────────────────────────────────────────────────────
 * All Coimbatore-specific content data: service definitions, area records,
 * and the publishability logic for neighbourhood pages.
 *
 * Rules:
 * - Service pages use pricing ONLY from siteConfig.pricing (no invented prices).
 * - Area pages are only published when isPublishable === true.
 * - Testimonials from Chennai/Pondicherry/Trichy MUST NOT appear here.
 * ─────────────────────────────────────────────────────────────────────────────
 */

import { pricing } from "./siteConfig";
import { coimbatoreExtraServices } from "./coimbatore-extra-services";

// ─── Coimbatore Service Data ──────────────────────────────────────────────────

export interface CoimbatoreService {
  slug: string;
  title: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  metaTitle: string;        // ≤ 60 chars
  metaDescription: string;  // 150–160 chars
  h1: string;
  shortAnswer: string;      // 60–80 word intro paragraph
  whyCoimbatore: string;    // Local context paragraph
  materials: { label: string; value: string }[];
  pricingNote: string;
  pricingRows: { type: string; priceRange: string; notes: string }[];
  installSteps: { step: string; desc: string }[];
  warrantyNote: string;
  comparisonTitle: string;
  comparisonRows: { feature: string; thisProduct: string; alternative: string; altLabel: string }[];
  faqs: { question: string; answer: string }[];
  relatedSlugs: string[];   // other Coimbatore service slugs
  genericServiceSlug: string; // matches /services/[slug] page
  image: string;            // placeholder until real Coimbatore photos supplied
  imageAlt: string;
}

export const coimbatoreServices: CoimbatoreService[] = [
  // ─────────────────────────────────────────────────────────────────────────
  // 1. Balcony Safety Nets
  // ─────────────────────────────────────────────────────────────────────────
  {
    slug: "balcony-safety-nets",
    title: "Balcony Safety Nets",
    primaryKeyword: "balcony safety nets in Coimbatore",
    secondaryKeywords: [
      "balcony net installation Coimbatore",
      "balcony safety net price Coimbatore",
      "apartment balcony net Coimbatore",
      "child safety balcony net Coimbatore",
      "high-rise balcony net Coimbatore",
      "safety nets Coimbatore",
      "balcony safety nets Kovai",
    ],
    metaTitle: "Balcony Safety Nets in Coimbatore | John Enterprises",
    metaDescription:
      "Professional balcony safety net installation in Coimbatore (Kovai). HDPE nets from ₹18/sq.ft. Child-safe, UV-stabilised, 5-yr warranty. Free site visit.",
    h1: "Balcony Safety Nets in Coimbatore (Kovai)",
    shortAnswer:
      "John Enterprises installs HDPE balcony safety nets across Coimbatore for apartment residents, families with young children, and pet owners. Nets start at ₹18 per sq.ft and most standard balcony installations are completed within 2–4 hours, with a 5-year written warranty included.",
    whyCoimbatore:
      "Coimbatore's rapidly growing apartment corridor — from Saravanampatti and Peelamedu in the east to Avinashi Road and Race Course in the heart of the city — has seen a surge in high-rise residential towers over the last decade. Open balconies on the 5th floor and above pose real fall risks for children and pets. Coimbatore also sits at the foothills of the Nilgiri range, meaning windier conditions than coastal Tamil Nadu cities; a properly tensioned balcony net handles that additional load easily. For families relocating from independent houses to multi-storey flats in Saravanampatti or Vadavalli, a balcony net is often the first safety upgrade they seek.",
    materials: [
      { label: "Net Material", value: "UV-stabilised HDPE monofilament (virgin grade)" },
      { label: "Twine Thickness", value: "0.8 mm – 2.5 mm (single or double layer)" },
      { label: "Mesh Size", value: "25 mm, 40 mm or 50 mm square mesh" },
      { label: "Frame", value: "Stainless steel wire border rope + stainless hooks" },
      { label: "Anchoring", value: "Hilti-grade stainless steel expansion anchors" },
      { label: "UV Life", value: "5+ years outdoor UV stabilisation" },
      { label: "Colour Options", value: "Transparent / Black / White" },
    ],
    pricingNote: `Pricing is per square foot of net area installed, including material, border rope, hooks, and labour. These are the same rates charged across all our service areas.`,
    pricingRows: [
      {
        type: "Standard HDPE Balcony Net",
        priceRange: `${pricing.balconyNets.currency}${pricing.balconyNets.min} – ${pricing.balconyNets.currency}${pricing.balconyNets.max} ${pricing.balconyNets.unit}`,
        notes: "Single-layer 40 mm mesh, stainless wire frame",
      },
      {
        type: "Fine-mesh (Pigeon-grade) Net",
        priceRange: `${pricing.balconyNets.currency}${pricing.balconyNets.min} – ${pricing.balconyNets.currency}${pricing.balconyNets.max} ${pricing.balconyNets.unit}`,
        notes: "25 mm mesh, blocks birds and prevents child arm/leg pass-through",
      },
      {
        type: "Heavy-duty Pet / Monkey Net",
        priceRange: `${pricing.balconyNets.currency}${pricing.balconyNets.max} ${pricing.balconyNets.unit}`,
        notes: "Thicker 1.5–2.5 mm twine, bite-resistant for cats, dogs or monkeys",
      },
    ],
    installSteps: [
      { step: "Free Site Visit", desc: "Our Coimbatore technician visits, measures the balcony area, and assesses the wall type and anchor points — no charge." },
      { step: "Quote & Confirmation", desc: "You receive a written quote within 24 hours. No hidden costs." },
      { step: "Anchor Drilling", desc: "Stainless expansion anchors are drilled into the balcony concrete at measured intervals." },
      { step: "Border Rope Installation", desc: "A strong stainless wire rope is threaded through the hooks, forming the perimeter frame." },
      { step: "Net Lacing", desc: "The HDPE net is laced tightly to the frame, leaving zero gaps at the edges." },
      { step: "Quality Check", desc: "The installer applies hand pressure from multiple directions to verify no movement or gaps exist." },
    ],
    warrantyNote:
      "Every balcony safety net installation by John Enterprises includes a 5-year written warranty covering UV degradation, net tearing, and anchor pull-out. Replacement is free within the warranty period.",
    comparisonTitle: "Balcony Safety Nets vs Invisible Grills vs Iron Grills",
    comparisonRows: [
      { feature: "Cost per sq.ft", thisProduct: "₹18–28", alternative: "₹110–160", altLabel: "Invisible Grills" },
      { feature: "View obstruction", thisProduct: "< 5% (translucent)", alternative: "< 1% (near-invisible)", altLabel: "Invisible Grills" },
      { feature: "Child-safe", thisProduct: "Yes — mesh blocks pass-through", alternative: "Yes — cables block climbing", altLabel: "Invisible Grills" },
      { feature: "Pet-safe", thisProduct: "Yes (choose heavier gauge)", alternative: "Yes", altLabel: "Invisible Grills" },
      { feature: "Bird control", thisProduct: "Yes (25 mm mesh)", alternative: "Limited (cable gaps)", altLabel: "Invisible Grills" },
      { feature: "Maintenance", thisProduct: "Rinse with water", alternative: "Wipe with damp cloth", altLabel: "Invisible Grills" },
    ],
    faqs: [
      {
        question: "What is the price of balcony safety nets in Coimbatore?",
        answer: `Balcony safety net installation in Coimbatore costs between ${pricing.balconyNets.currency}${pricing.balconyNets.min} and ${pricing.balconyNets.currency}${pricing.balconyNets.max} per sq.ft, all-inclusive (material, border rope, stainless hooks, labour). A standard 60 sq.ft apartment balcony typically costs between ₹1,080 and ₹1,680 total. Contact us for a free site visit and exact quote.`,
      },
      {
        question: "How long does balcony net installation take in Coimbatore?",
        answer: "A standard 60–100 sq.ft apartment balcony installation takes 2 to 4 hours. Larger or multi-balcony installations may take a full day. Our Coimbatore team schedules visits Monday through Sunday.",
      },
      {
        question: "Will the balcony net block airflow or sunlight?",
        answer: "No. HDPE monofilament nets are thin (0.8–2.5 mm) with large mesh openings (25–50 mm). They allow full air circulation and transmit more than 95% of natural light. Many residents on Coimbatore's Avinashi Road and Saravanampatti report no difference in ventilation after installation.",
      },
      {
        question: "Are balcony nets allowed by apartment associations in Coimbatore?",
        answer: "Yes. Unlike bulky iron grills that alter building facades, transparent HDPE nets are almost invisible from the street and are accepted by virtually all apartment associations in Coimbatore. We recommend informing your association before installation, and we can provide documentation if required.",
      },
      {
        question: "Can the net stop my cat from jumping off the balcony?",
        answer: "Yes, but we recommend the heavier-gauge pet net (1.5–2.5 mm twine, 30–40 mm mesh) for cats. This resists scratching and clawing. The installation leaves no gaps at the bottom or sides that a cat could squeeze through.",
      },
      {
        question: "What happens if the net tears? Is there a warranty?",
        answer: "Every installation comes with a 5-year written warranty covering tearing, UV degradation, and anchor pull-out. We replace the net free of charge within the warranty period if it fails under normal use.",
      },
      {
        question: "Do you serve all Coimbatore areas, including suburbs like Sulur and Kovaipudur?",
        answer: "Yes. Our team covers the entire Coimbatore city limits, including Saravanampatti, RS Puram, Peelamedu, Gandhipuram, Vadavalli, Race Course, Singanallur, Ganapathy, Sulur, Kovaipudur, and all surrounding suburbs.",
      },
      {
        question: "How is the balcony net anchored — will it damage the wall?",
        answer: "We use small-diameter (6–8 mm) stainless expansion anchors drilled into the concrete balcony slab or beam. The drill holes are approximately the diameter of a pencil. The anchors and hooks are stainless steel, so there is no rusting or staining of the wall surface over time.",
      },
    ],
    relatedSlugs: ["invisible-grills", "pigeon-safety-nets", "child-safety-nets", "pet-safety-nets"],
    genericServiceSlug: "invisible-grill-balcony-safety-nets",
    image: "/balcony-safety-nets-coimbatore.jpg",
    imageAlt: "Balcony safety net installation at a high-rise apartment in Coimbatore",
  },

  // ─────────────────────────────────────────────────────────────────────────
  // 2. Invisible Grills
  // ─────────────────────────────────────────────────────────────────────────
  {
    slug: "invisible-grills",
    title: "Invisible Grills",
    primaryKeyword: "invisible grills in Coimbatore",
    secondaryKeywords: [
      "invisible grill for balcony Coimbatore",
      "invisible grill price per sq ft Coimbatore",
      "316 stainless steel invisible grill Coimbatore",
      "window invisible grill Coimbatore",
      "invisible grills Kovai",
    ],
    metaTitle: "Invisible Grills in Coimbatore | John Enterprises",
    metaDescription:
      "316 marine-grade invisible grills in Coimbatore (Kovai). Tested to 400kg+. From ₹110/sq.ft, 5-yr warranty, free site visit. Child & pet safe.",
    h1: "Invisible Grills in Coimbatore (Kovai)",
    shortAnswer:
      "John Enterprises installs 316 marine-grade stainless steel invisible grills across Coimbatore apartments and villas. Priced from ₹110 to ₹160 per sq.ft, they provide near-zero visual obstruction and tested tensile strength up to 400 kg+. Standard balcony installations are typically completed in 4–6 hours.",
    whyCoimbatore:
      "Coimbatore's premium residential corridors — particularly Avinashi Road, Race Course, and RS Puram — have seen a strong uptake in invisible grills as apartment owners prioritise clean building elevations. Apartment associations in gated communities such as those in Peelamedu and Saravanampatti specifically prefer invisible grills over iron grills because they maintain the building's architectural profile. Unlike coastal cities, Coimbatore's inland climate is drier and less corrosive, which means 316-grade steel retains its appearance for even longer. For families with young children in Coimbatore's newer multi-storey housing, invisible grills are the most effective child-safety solution that also satisfies HOA guidelines.",
    materials: [
      { label: "Cable Material", value: "316 Marine Grade Stainless Steel (2 mm core)" },
      { label: "Coating", value: "Transparent nano-polymer nylon sheathing (total 2.5–3 mm)" },
      { label: "Track System", value: "Powder-coated aluminium or stainless steel channels" },
      { label: "Anchoring", value: "Hilti expansion anchors into structural concrete" },
      { label: "Tensioning", value: "Hidden stainless steel turnbuckles" },
      { label: "Cable Spacing", value: "2 inches / 3 inches / 4 inches (customisable)" },
      { label: "Tensile Strength", value: "400 kg – 850 kg breaking load per cable" },
    ],
    pricingNote:
      "Invisible grill pricing includes cable, aluminium track channels, Hilti anchors, tensioning hardware, and installation. The 5-year warranty is included at no extra charge.",
    pricingRows: [
      {
        type: "316 Invisible Grill (2-inch spacing)",
        priceRange: `${pricing.invisibleGrills.currency}${pricing.invisibleGrills.min} – ${pricing.invisibleGrills.currency}${pricing.invisibleGrills.max} ${pricing.invisibleGrills.unit}`,
        notes: "Child-safe 2-inch gap; most popular for balconies with toddlers",
      },
      {
        type: "316 Invisible Grill (3-inch spacing)",
        priceRange: `${pricing.invisibleGrills.currency}${pricing.invisibleGrills.min} – ${pricing.invisibleGrills.currency}${pricing.invisibleGrills.max} ${pricing.invisibleGrills.unit}`,
        notes: "3-inch gap; good for adults and pet safety on upper floors",
      },
      {
        type: "316 Invisible Grill (4-inch / window)",
        priceRange: `${pricing.invisibleGrills.currency}${pricing.invisibleGrills.min} – ${pricing.invisibleGrills.currency}${pricing.invisibleGrills.max} ${pricing.invisibleGrills.unit}`,
        notes: "Wider spacing for windows where child safety is not the primary concern",
      },
    ],
    installSteps: [
      { step: "Free Site Visit", desc: "Our Coimbatore installer visits, measures the opening, assesses the wall construction type, and notes aesthetic requirements." },
      { step: "Written Quote", desc: "A fixed-price written quote is provided within 24 hours — price does not change after the visit." },
      { step: "Track Drilling", desc: "Top and bottom aluminium channels are precision-drilled into the structural concrete using carbide-tipped drill bits." },
      { step: "Cable Threading", desc: "316-grade stainless cables are threaded through the channels at the specified spacing (2, 3, or 4 inches)." },
      { step: "Tensioning", desc: "Each cable is individually tensioned using hidden stainless turnbuckles to the correct tautness — not too tight, not slack." },
      { step: "Load Test", desc: "The installer applies lateral hand pressure to simulate a child or pet leaning against the cables, confirming zero deflection." },
    ],
    warrantyNote:
      "316 invisible grill installations include a 5-year written warranty covering cable snapping, coating peeling, and track anchor pull-out. The warranty covers both material and labour for replacement.",
    comparisonTitle: "Invisible Grills vs Safety Nets vs Iron Grills",
    comparisonRows: [
      { feature: "Cost per sq.ft", thisProduct: "₹110–160", alternative: "₹18–28", altLabel: "HDPE Safety Nets" },
      { feature: "View obstruction", thisProduct: "< 1% (near-invisible)", alternative: "< 5% (translucent net)", altLabel: "HDPE Safety Nets" },
      { feature: "Bird control", thisProduct: "Limited (cable gaps allow small birds)", alternative: "Full (25 mm mesh)", altLabel: "HDPE Safety Nets" },
      { feature: "Child-safe", thisProduct: "Yes — cables cannot be climbed", alternative: "Yes — mesh blocks pass-through", altLabel: "HDPE Safety Nets" },
      { feature: "HOA acceptability", thisProduct: "Very high — premium look", alternative: "High — near-invisible", altLabel: "HDPE Safety Nets" },
      { feature: "Rust risk", thisProduct: "Zero (316 marine grade)", alternative: "Zero (polymer)", altLabel: "HDPE Safety Nets" },
    ],
    faqs: [
      {
        question: "What is the price of invisible grills in Coimbatore?",
        answer: `Invisible grill installation in Coimbatore costs between ${pricing.invisibleGrills.currency}${pricing.invisibleGrills.min} and ${pricing.invisibleGrills.currency}${pricing.invisibleGrills.max} per sq.ft, including 316-grade cables, aluminium track, anchors, tensioning hardware, and installation. A standard 60 sq.ft balcony typically costs ₹6,600 to ₹9,600 total. Contact us for a free site visit and fixed-price quote.`,
      },
      {
        question: "What is the difference between 316 and 304 stainless steel for invisible grills?",
        answer: "316-grade steel contains 2–3% molybdenum, which gives it superior resistance to chloride corrosion and pitting. For Coimbatore's dry inland climate, 304-grade is acceptable, but we always install 316-grade as it lasts longer and retains its appearance without any surface treatment or polishing for 10+ years.",
      },
      {
        question: "Can my cat or dog push through the invisible grill cables?",
        answer: "No. Each 316 cable has a tensile breaking load of 400–850 kg, making it completely impossible for a pet or child to push through or break. Cables are spaced 2–3 inches apart — too narrow for cats to squeeze through. We also recommend 2-inch spacing for households with small breeds or cats.",
      },
      {
        question: "Will invisible grills be accepted by my apartment association in Coimbatore?",
        answer: "In virtually all cases, yes. Invisible grills preserve the building's facade because the cables are almost invisible from street level. Most Coimbatore apartment associations that ban bulky iron grills specifically permit invisible grills. We can provide a product specification sheet for your association if required.",
      },
      {
        question: "How long does invisible grill installation take in Coimbatore?",
        answer: "A standard balcony invisible grill installation takes 4–6 hours. Window installations typically take 2–3 hours. Multi-balcony or full-flat installations are usually completed in one full day.",
      },
      {
        question: "Do invisible grills need any maintenance?",
        answer: "Very little. Wipe the cables with a damp cloth once a month to remove dust. Occasionally check the tension with your hand — if any cable feels slack, call us and we'll re-tension it free of charge within the warranty period.",
      },
      {
        question: "Can invisible grills be installed on windows as well as balconies?",
        answer: "Yes. Invisible grills are equally popular for windows, especially in homes where children or cats are present. We install them on casement windows, sliding windows, and open-well staircases as well.",
      },
      {
        question: "What happens in an emergency — can invisible grills be removed quickly?",
        answer: "Yes. Unlike welded iron grills, invisible grill cables can be cut with heavy-duty wire cutters by fire rescue personnel in seconds if needed during an emergency. This is one reason fire safety norms and apartment associations prefer them over iron grills.",
      },
    ],
    relatedSlugs: ["balcony-safety-nets", "pigeon-safety-nets", "child-safety-nets", "staircase-invisible-grills"],
    genericServiceSlug: "invisible-grill-balcony-safety-nets",
    image: "/invisible-grills-coimbatore.jpg",
    imageAlt: "316 stainless steel invisible grills installed on a Coimbatore apartment balcony",
  },

  // ─────────────────────────────────────────────────────────────────────────
  // 3. Pigeon Safety Nets
  // ─────────────────────────────────────────────────────────────────────────
  {
    slug: "pigeon-safety-nets",
    title: "Pigeon Safety Nets",
    primaryKeyword: "pigeon safety nets in Coimbatore",
    secondaryKeywords: [
      "pigeon net for balcony Coimbatore",
      "bird nets for balcony Coimbatore",
      "anti bird net Coimbatore",
      "invisible pigeon net Coimbatore",
      "pigeon nets Kovai",
      "புறா வலை கோயம்புத்தூர்",
    ],
    metaTitle: "Pigeon Safety Nets in Coimbatore | John Enterprises",
    metaDescription:
      "Stop pigeons on your Coimbatore balcony without blocking light or air. HDPE pigeon nets from ₹18/sq.ft. Humane, UV-safe, 5-yr warranty. Free site visit.",
    h1: "Pigeon Safety Nets in Coimbatore (Kovai)",
    shortAnswer:
      "Pigeon droppings, nesting debris, and feathers on the balcony are a daily nuisance for many Coimbatore apartment residents. John Enterprises installs UV-stabilised, translucent HDPE pigeon nets that block birds completely while maintaining full ventilation and daylight. Installation starts at ₹18 per sq.ft with a 5-year warranty.",
    whyCoimbatore:
      "Coimbatore's urban pigeon population has grown significantly as the city's apartment density increased. Balconies in Saravanampatti, Peelamedu, and Gandhipuram are particularly affected because these areas have many mid-rise and high-rise residential blocks close together, giving pigeons numerous ledges and sheltered spaces to nest. Pigeons carry diseases including histoplasmosis and cryptococcosis, and their droppings are acidic enough to corrode concrete and stain flooring over time. A properly installed pigeon net is a permanent, humane solution that removes the nesting incentive without harming the birds.",
    materials: [
      { label: "Net Material", value: "HDPE monofilament (High-Density Polyethylene)" },
      { label: "Transparency", value: "Less than 10% visual blockage from 5 metres" },
      { label: "Mesh Size", value: "25 mm (pigeon-proof) or 40 mm (sparrow + pigeon)" },
      { label: "UV Stabilisation", value: "5+ years, tested against direct sunlight" },
      { label: "Colour", value: "Transparent / Black / White" },
      { label: "Twine", value: "0.8 mm – 1.2 mm monofilament" },
    ],
    pricingNote:
      "Pigeon net pricing is the same as standard balcony safety net pricing. The 25 mm mesh size is recommended for complete pigeon exclusion.",
    pricingRows: [
      {
        type: "Pigeon Net (25 mm mesh, transparent)",
        priceRange: `${pricing.balconyNets.currency}${pricing.balconyNets.min} – ${pricing.balconyNets.currency}${pricing.balconyNets.max} ${pricing.balconyNets.unit}`,
        notes: "Recommended for complete bird exclusion; near-invisible from street",
      },
      {
        type: "Pigeon Net (40 mm mesh, black)",
        priceRange: `${pricing.balconyNets.currency}${pricing.balconyNets.min} – ${pricing.balconyNets.currency}${pricing.balconyNets.max} ${pricing.balconyNets.unit}`,
        notes: "Durable, low-visibility option for larger openings",
      },
    ],
    installSteps: [
      { step: "Inspection", desc: "We identify active nesting spots, droppings concentrations, and bird entry paths on your Coimbatore balcony." },
      { step: "Basic Clean", desc: "The installation area is cleared of loose nesting material before anchoring begins." },
      { step: "Stainless Frame", desc: "A border rope of galvanised or stainless steel wire is anchored around the perimeter." },
      { step: "Net Lacing", desc: "The pigeon-grade HDPE net is laced tightly onto the frame with no gaps at corners, bottom, or sides." },
      { step: "Gap Seal", desc: "Any irregular edges around pipes, AC units, or beam protrusions are sealed with zip ties and supplementary net sections." },
    ],
    warrantyNote:
      "5-year warranty against UV degradation, net tearing, and anchor failure. We will re-install or replace free of charge if any gap larger than 25 mm appears within the warranty period.",
    comparisonTitle: "Pigeon Nets vs Invisible Grills vs Bird Spikes",
    comparisonRows: [
      { feature: "Bird exclusion", thisProduct: "Complete (25 mm mesh blocks all species)", alternative: "Partial (cable gaps allow small birds)", altLabel: "Invisible Grills" },
      { feature: "Cost per sq.ft", thisProduct: "₹18–28", alternative: "₹110–160", altLabel: "Invisible Grills" },
      { feature: "Aesthetic impact", thisProduct: "< 10% from 5 m", alternative: "< 1%", altLabel: "Invisible Grills" },
      { feature: "Covers entire opening", thisProduct: "Yes", alternative: "Yes", altLabel: "Invisible Grills" },
      { feature: "Child-safe", thisProduct: "Yes", alternative: "Yes", altLabel: "Invisible Grills" },
      { feature: "Works on ledges/pipes", thisProduct: "No (needs frame)", alternative: "No", altLabel: "Invisible Grills" },
    ],
    faqs: [
      {
        question: "What is the price of pigeon nets in Coimbatore?",
        answer: `Pigeon net installation in Coimbatore costs between ${pricing.balconyNets.currency}${pricing.balconyNets.min} and ${pricing.balconyNets.currency}${pricing.balconyNets.max} per sq.ft, all-inclusive. A typical 60 sq.ft balcony costs ₹1,080 to ₹1,680 total. Contact us for a free site visit.`,
      },
      {
        question: "Will the pigeon net block airflow to my balcony?",
        answer: "No. The 25 mm and 40 mm mesh openings are large enough to allow full air circulation and admit more than 95% of natural daylight. Many residents in Coimbatore's Peelamedu and Gandhipuram areas specifically chose pigeon nets over grills for this reason.",
      },
      {
        question: "Are pigeon nets harmful to the birds?",
        answer: "No. Pigeon nets are a humane exclusion method. They create a physical barrier that prevents birds from entering the space. Birds simply land elsewhere — they are not harmed or trapped in any way.",
      },
      {
        question: "What mesh size should I choose for complete pigeon control?",
        answer: "For complete pigeon exclusion, choose the 25 mm mesh. This size prevents pigeons, doves, and mynahs from entering. If you also want to block sparrows, 19 mm mesh is available. We recommend 25 mm as the best balance between exclusion and visibility.",
      },
      {
        question: "Can pigeon nets be installed in duct areas and ventilation shafts?",
        answer: "Yes. We install pigeon nets horizontally in duct areas and vertically across shaft openings. This is a specialised installation — see our Duct Area Nets service for details.",
      },
      {
        question: "How long do pigeon nets last in Coimbatore's climate?",
        answer: "Our UV-stabilised HDPE pigeon nets are rated for 5+ years outdoors. Coimbatore's dry climate (less humidity than coastal cities) means the nets often last longer than the warranty period. We have customers in Coimbatore who have had their nets for 7–8 years without replacement.",
      },
    ],
    relatedSlugs: ["balcony-safety-nets", "invisible-grills", "duct-area-nets", "monkey-safety-nets"],
    genericServiceSlug: "invisible-pigeon-net",
    image: "/pigeon-safety-nets-coimbatore.jpg",
    imageAlt: "Pigeon safety net installed on a Coimbatore apartment balcony to prevent bird nesting",
  },

  // ─────────────────────────────────────────────────────────────────────────
  // 4. Child Safety Nets
  // ─────────────────────────────────────────────────────────────────────────
  {
    slug: "child-safety-nets",
    title: "Child Safety Nets",
    primaryKeyword: "child safety net Coimbatore",
    secondaryKeywords: [
      "baby safety net balcony Coimbatore",
      "toddler balcony safety Coimbatore",
      "window safety net Coimbatore",
      "child safety net Kovai",
    ],
    metaTitle: "Child Safety Nets in Coimbatore | John Enterprises",
    metaDescription:
      "Child-safe balcony and window nets for Coimbatore flats. 316 invisible grills or HDPE nets — both rated safe for toddlers. Free site visit.",
    h1: "Child Safety Nets & Grills in Coimbatore (Kovai)",
    shortAnswer:
      "Falls from balconies and windows are one of the leading causes of serious injury in young children living in multi-storey apartments. John Enterprises installs child-specific safety nets and 316 invisible grills in Coimbatore homes, with spacings and mesh sizes engineered specifically to prevent toddlers and young children from squeezing through, climbing over, or falling past the barrier.",
    whyCoimbatore:
      "Coimbatore's housing boom has meant many young families have moved from individual houses to multi-storey apartment blocks in Saravanampatti, Peelamedu, and Vadavalli. For parents of toddlers and young children, an open balcony railing — often the only barrier between the child and a 20- or 30-foot drop — is a constant source of anxiety. Child safety nets and invisible grills eliminate that risk permanently. We use 2-inch spacing for invisible grills (too narrow to put a small arm through) and 25–30 mm mesh nets for complete fall protection.",
    materials: [
      { label: "Option A: Invisible Grills", value: "316 Marine Grade Stainless Steel, 2-inch cable spacing" },
      { label: "Option B: HDPE Safety Net", value: "0.8–1.2 mm monofilament, 25–30 mm mesh" },
      { label: "Anchoring", value: "Hilti expansion anchors into structural concrete" },
      { label: "Certifiable gap", value: "2-inch (50 mm) or less — standard child-safety requirement" },
    ],
    pricingNote:
      "Child safety solutions are priced at the standard service rates depending on which product is chosen.",
    pricingRows: [
      {
        type: "HDPE Child Safety Net (25 mm mesh)",
        priceRange: `${pricing.balconyNets.currency}${pricing.balconyNets.min} – ${pricing.balconyNets.currency}${pricing.balconyNets.max} ${pricing.balconyNets.unit}`,
        notes: "Recommended for complete fall protection at low cost",
      },
      {
        type: "316 Invisible Grill (2-inch spacing)",
        priceRange: `${pricing.invisibleGrills.currency}${pricing.invisibleGrills.min} – ${pricing.invisibleGrills.currency}${pricing.invisibleGrills.max} ${pricing.invisibleGrills.unit}`,
        notes: "Premium option — near-zero view obstruction with rigid cable barrier",
      },
    ],
    installSteps: [
      { step: "Safety Assessment", desc: "We identify all vulnerable points — balcony railings, low window sills, staircase voids — in your Coimbatore home." },
      { step: "Measurement", desc: "Precise measurements taken to ensure the barrier covers the full opening with no exploitable gaps." },
      { step: "Child-safe Installation", desc: "All anchors and hardware are installed flush so there are no sharp projections a child could hurt themselves on." },
      { step: "Impact Test", desc: "We apply force from the inside to simulate a child leaning or pushing — the barrier must not flex or move." },
    ],
    warrantyNote:
      "5-year written warranty. We will inspect annually at your request and re-tension or replace any section showing wear, free of charge within the warranty period.",
    comparisonTitle: "HDPE Child Net vs 316 Invisible Grills for Child Safety",
    comparisonRows: [
      { feature: "Cost", thisProduct: "₹18–28/sq.ft", alternative: "₹110–160/sq.ft", altLabel: "Invisible Grills" },
      { feature: "Bird control", thisProduct: "Yes (complete)", alternative: "Limited", altLabel: "Invisible Grills" },
      { feature: "View", thisProduct: "< 5% obstruction", alternative: "< 1% obstruction", altLabel: "Invisible Grills" },
      { feature: "HOA approval", thisProduct: "High", alternative: "Very High", altLabel: "Invisible Grills" },
      { feature: "Child can climb", thisProduct: "No (mesh provides no foothold)", alternative: "No (vertical cables)", altLabel: "Invisible Grills" },
    ],
    faqs: [
      {
        question: "Which is safer for toddlers — invisible grills or safety nets?",
        answer: "Both are safe when installed correctly with the right specifications. Invisible grills with 2-inch spacing are rigid and cannot be climbed; HDPE nets with 25–30 mm mesh block all pass-through. For complete bird control as well as child safety, the HDPE net is better value. For premium aesthetics, choose invisible grills.",
      },
      {
        question: "What spacing is child-safe for invisible grills?",
        answer: "We recommend 2-inch (50 mm) cable spacing as the standard for child safety. This is too narrow for a toddler's head to fit through, and the vertical cable orientation prevents climbing. We never install 3-inch or 4-inch spacing on balconies where young children are present.",
      },
      {
        question: "Can safety nets be installed on windows too?",
        answer: "Yes. We install child safety nets on casement windows, sliding windows, and even exhaust window openings in Coimbatore apartments. The same 25 mm mesh and stainless frame system is used.",
      },
      {
        question: "How quickly can you install child safety solutions in Coimbatore?",
        answer: "In most cases, we can schedule a free site visit within 24 hours and complete the installation within 48–72 hours of the visit. We prioritise families with young children — please mention this when calling.",
      },
      {
        question: "Will the net or grill rust or corrode over time?",
        answer: "No. HDPE monofilament is a polymer — it cannot rust. The stainless wire frame and anchors are 316 grade or galvanised, which resists corrosion for the full warranty period and beyond.",
      },
    ],
    relatedSlugs: ["balcony-safety-nets", "invisible-grills", "staircase-invisible-grills", "pet-safety-nets"],
    genericServiceSlug: "invisible-childrens-safety",
    image: "/child-safety-nets-coimbatore.jpg",
    imageAlt: "Child safety net installed on a balcony in a Coimbatore apartment to protect toddlers",
  },

  // ─────────────────────────────────────────────────────────────────────────
  // 5. Pet Safety Nets
  // ─────────────────────────────────────────────────────────────────────────
  {
    slug: "pet-safety-nets",
    title: "Pet Safety Nets",
    primaryKeyword: "pet safety net Coimbatore",
    secondaryKeywords: [
      "cat safety net balcony Coimbatore",
      "dog balcony net Coimbatore",
      "pet safety net Kovai",
    ],
    metaTitle: "Pet Safety Nets in Coimbatore | John Enterprises",
    metaDescription:
      "Bite-proof, claw-resistant pet safety nets for Coimbatore apartments. Protects cats and dogs from balcony falls. ₹18–28/sq.ft. Free site visit.",
    h1: "Pet Safety Nets for Coimbatore Apartments (Kovai)",
    shortAnswer:
      "Cats and dogs love open balconies, but high-rise falls — sometimes called 'High-Rise Syndrome' — can be fatal. John Enterprises installs bite-proof, claw-resistant pet safety nets in Coimbatore flats, using heavier HDPE twine and tighter mesh than standard balcony nets, leaving zero gaps that a curious pet can squeeze or claw through.",
    whyCoimbatore:
      "Coimbatore's growing pet-owning apartment population — particularly in areas like RS Puram, Saravanampatti, and Peelamedu — increasingly requests pet-specific netting. Cats in particular are drawn to balcony railings and can miscalculate a jump. Standard safety nets may not resist sustained clawing by an adult cat. Our pet-grade nets use 1.5–2.5 mm twine with bite-resistant and claw-resistant properties, installed with zero bottom-edge gap so pets cannot slip under.",
    materials: [
      { label: "Net Material", value: "Heavy-duty HDPE monofilament or nylon copolymer" },
      { label: "Twine Thickness", value: "1.5 mm – 2.5 mm (thicker than standard nets)" },
      { label: "Mesh Size", value: "30 mm (cats) / 40 mm (dogs)" },
      { label: "Bite Resistance", value: "Medium–High (resists sustained cat chewing)" },
      { label: "Bottom Gap", value: "Zero — net is pinned to the floor edge" },
    ],
    pricingNote:
      "Pet safety nets are priced at the standard balcony net rate. The heavy-gauge option may be at the upper end of the range.",
    pricingRows: [
      {
        type: "Pet Safety Net (30–40 mm mesh, heavy gauge)",
        priceRange: `${pricing.balconyNets.currency}${pricing.balconyNets.min} – ${pricing.balconyNets.currency}${pricing.balconyNets.max} ${pricing.balconyNets.unit}`,
        notes: "Heavy 1.5–2.5 mm twine; zero bottom gap; bite and claw resistant",
      },
    ],
    installSteps: [
      { step: "Pet Behaviour Assessment", desc: "We ask about your pet's size, breed, and typical balcony behaviour to choose the right mesh and twine gauge." },
      { step: "Gap Analysis", desc: "We check every corner, pipe penetration, and railing gap to ensure zero escape routes." },
      { step: "Zero-gap Bottom Fixing", desc: "The net bottom edge is pinned to the balcony floor edge — cats cannot flip the net up from below." },
      { step: "Side Sealing", desc: "Side edges are fixed to wall anchors with no slack — no gaps to push through." },
      { step: "Push Test", desc: "We test the net by pushing firmly from inside — the net must not move or create any opening." },
    ],
    warrantyNote:
      "5-year warranty on all pet safety nets. If a pet manages to damage the net through sustained chewing or clawing, we will assess and repair at no charge within the warranty period.",
    comparisonTitle: "Pet Safety Net vs Invisible Grills for Pets",
    comparisonRows: [
      { feature: "Cost", thisProduct: "₹18–28/sq.ft", alternative: "₹110–160/sq.ft", altLabel: "Invisible Grills" },
      { feature: "Bird control", thisProduct: "Yes (complete)", alternative: "Limited", altLabel: "Invisible Grills" },
      { feature: "Cat can scratch", thisProduct: "Resistant (heavy twine)", alternative: "No damage possible", altLabel: "Invisible Grills" },
      { feature: "Dog can push through", thisProduct: "No (anchored frame)", alternative: "No (rigid cables)", altLabel: "Invisible Grills" },
    ],
    faqs: [
      {
        question: "Can my cat chew or scratch through the pet safety net?",
        answer: "Our pet nets use 1.5–2.5 mm twine, which is significantly thicker and harder to chew than standard netting. While no net is infinitely scratch-proof, our pet-grade material resists sustained clawing and chewing better than standard options. If your cat does manage to wear through a section, we repair it free of charge within the 5-year warranty.",
      },
      {
        question: "What mesh size is right for a large dog?",
        answer: "For large dogs, we recommend 40 mm mesh with 2–2.5 mm twine. For small breeds (under 5 kg) or cats, 30 mm mesh with 1.5–2 mm twine is better. We will assess your specific pet's size during the free site visit.",
      },
      {
        question: "Will my cat be able to get its claws stuck in the net?",
        answer: "Very unlikely. HDPE monofilament is slippery and smooth — claws slide off rather than catch. We also use a knotted mesh design which reduces the chance of a claw catching on a knot.",
      },
      {
        question: "Can the net be installed on a balcony with an existing iron railing?",
        answer: "Yes. We anchor the net directly to the existing railing using stainless steel clips and hooks, so no wall drilling is required in many cases.",
      },
      {
        question: "Is the installation safe if my pet is present during the work?",
        answer: "We recommend securing your pet in another room during the 2–4 hour installation to avoid stress and to allow our team to work safely. Once complete, you can introduce your pet to the balcony immediately.",
      },
    ],
    relatedSlugs: ["balcony-safety-nets", "child-safety-nets", "monkey-safety-nets", "invisible-grills"],
    genericServiceSlug: "pets-safety-nets",
    image: "/pet-safety-nets-coimbatore.jpg",
    imageAlt: "Pet safety net on a Coimbatore apartment balcony protecting a cat from falling",
  },

  // ─────────────────────────────────────────────────────────────────────────
  // 6. Sports Practice Nets
  // ─────────────────────────────────────────────────────────────────────────
  {
    slug: "sports-practice-nets",
    title: "Sports Practice Nets",
    primaryKeyword: "cricket practice net Coimbatore",
    secondaryKeywords: [
      "sports net Coimbatore",
      "terrace cricket net Coimbatore",
      "football net Coimbatore",
      "cricket nets Kovai",
    ],
    metaTitle: "Cricket & Sports Practice Nets in Coimbatore | John Enterprises",
    metaDescription:
      "Professional cricket and sports practice net installation in Coimbatore. Terrace, ground or indoor setups. Durable knotted nylon. Free site visit.",
    h1: "Cricket & Sports Practice Nets in Coimbatore (Kovai)",
    shortAnswer:
      "John Enterprises installs professional-grade cricket and multi-sport practice nets in Coimbatore for homes, apartments, schools, and sports academies. Setups include terrace cricket nets, side nets, and full cage installations with pole systems. Pricing depends on the size and configuration — contact us for a free site measurement.",
    whyCoimbatore:
      "Coimbatore has a strong cricket culture, with many residential societies and independent house owners setting up backyard or terrace practice nets for their children. The city's large open terraces — common in independent bungalows near RS Puram, Race Course, and Saravanampatti — are ideal for cricket net installations. Schools and sports academies in Peelamedu and Sulur also regularly request professional-grade setups. Our sports nets use high-tenacity nylon or HDPE knotted netting tested against high-velocity cricket balls and footballs.",
    materials: [
      { label: "Net Material", value: "High-tenacity knotted nylon or HDPE" },
      { label: "Twine Thickness", value: "2 mm – 4 mm (cricket/football grade)" },
      { label: "Mesh Size", value: "40 mm (cricket) / 100 mm (football)" },
      { label: "Breaking Strength", value: "180 kg – 350 kg per mesh" },
      { label: "Frame", value: "GI or steel poles, steel cable support structure" },
      { label: "Life Span", value: "5–8 years outdoor use" },
    ],
    pricingNote:
      "Sports net pricing depends on the size of the cage, net quality, and pole system required. Contact us for a free site visit and quote.",
    pricingRows: [
      {
        type: "Home / Terrace Cricket Net (no poles)",
        priceRange: "Contact for quote",
        notes: "Stretched between existing walls or roof anchors; no freestanding poles needed",
      },
      {
        type: "Full Cricket Cage (with poles)",
        priceRange: "Contact for quote",
        notes: "Freestanding steel poles, cable support, roof net + side nets",
      },
      {
        type: "Football / Multi-Sport Goal Net",
        priceRange: "Contact for quote",
        notes: "100 mm mesh, heavy HDPE, goal frame or wall-fixed",
      },
    ],
    installSteps: [
      { step: "Site Survey", desc: "We measure the available space and assess the surface (concrete terrace, grass ground, or indoor floor) to plan pole positions and cable runs." },
      { step: "Pole Installation", desc: "GI or mild steel poles are anchored into the ground or concrete surface at the calculated positions." },
      { step: "Cable Support", desc: "Steel cables are run between poles at roof height to form the primary support for the top net." },
      { step: "Net Hanging", desc: "Side nets and the roof net are hung and clipped to the cable frame." },
      { step: "Bottom Sealing", desc: "The net bottom edge is fixed to the ground using ground stakes or concrete anchors to prevent ball escape." },
    ],
    warrantyNote:
      "Sports nets carry a 2-year warranty against manufacturing defects. Normal wear from cricket balls and footballs is expected and not covered under warranty.",
    comparisonTitle: "Home Terrace Setup vs Professional Academy Net",
    comparisonRows: [
      { feature: "Setup type", thisProduct: "Stretched between walls/anchors", alternative: "Freestanding steel cage", altLabel: "Academy Net" },
      { feature: "Space needed", thisProduct: "10×6 ft minimum", alternative: "22×11 ft minimum", altLabel: "Academy Net" },
      { feature: "Poles required", thisProduct: "No (uses existing structure)", alternative: "Yes (GI poles)", altLabel: "Academy Net" },
      { feature: "Ball containment", thisProduct: "Partial (open bottom possible)", alternative: "Full cage containment", altLabel: "Academy Net" },
    ],
    faqs: [
      {
        question: "Can I install a cricket practice net on my apartment terrace in Coimbatore?",
        answer: "Yes, if your terrace has adequate dimensions (at least 15×8 ft for a basic setup) and the building structure allows anchor drilling. We assess this during the free site visit. Many Coimbatore apartment terraces in Saravanampatti and Sulur have been successfully fitted with home cricket nets.",
      },
      {
        question: "What mesh size is best for cricket practice nets?",
        answer: "40 mm knotted nylon or HDPE mesh is the standard for cricket practice. It stops a ball moving at over 120 km/h without tearing. For tennis ball practice, the same 40 mm mesh is fine; for tennis (rubber) ball only, a larger 50 mm mesh can be used to reduce cost.",
      },
      {
        question: "How long do outdoor sports nets last in Coimbatore?",
        answer: "In Coimbatore's climate, our UV-stabilised knotted nylon and HDPE sports nets typically last 5–8 years outdoors with regular use. We recommend rolling up the roof net during heavy rains if it's a removable setup.",
      },
      {
        question: "Do you install nets for football, volleyball, and badminton too?",
        answer: "Yes. We install goal nets, volleyball nets, and badminton court boundary nets. Each sport uses a different mesh size and twine thickness. Contact us with your requirements for a customised quote.",
      },
      {
        question: "Can sports nets be installed at a school or sports academy in Coimbatore?",
        answer: "Yes. We handle institutional installations with professional steel cage systems, floor anchors, and heavier net materials rated for high-volume daily use.",
      },
    ],
    relatedSlugs: ["duct-area-nets", "pet-safety-nets", "monkey-safety-nets"],
    genericServiceSlug: "sports-practice-nets",
    image: "/sports-practice-nets-coimbatore.jpg",
    imageAlt: "Cricket practice net installation on a Coimbatore terrace for home practice",
  },

  // ─────────────────────────────────────────────────────────────────────────
  // 7. Cloth Hanger Services
  // ─────────────────────────────────────────────────────────────────────────
  {
    slug: "cloth-hanger-services",
    title: "Cloth Hanger Services",
    primaryKeyword: "ceiling cloth hanger Coimbatore",
    secondaryKeywords: [
      "cloth drying hanger Coimbatore",
      "balcony cloth dryer Coimbatore",
      "pulley cloth hanger Coimbatore",
      "ceiling hanger Kovai",
    ],
    metaTitle: "Ceiling Cloth Hangers in Coimbatore | John Enterprises",
    metaDescription:
      "Space-saving ceiling cloth hangers in Coimbatore. Stainless steel pulley system frees your balcony floor. Quick install. Free site visit.",
    h1: "Ceiling Cloth Hangers in Coimbatore (Kovai)",
    shortAnswer:
      "Reclaim your apartment balcony floor with a ceiling-mounted cloth drying hanger. John Enterprises installs stainless steel pulley-operated ceiling hangers in Coimbatore flats — lower the pipes to waist height for loading, then raise them to the ceiling for fast drying. Installation is typically done within 2 hours.",
    whyCoimbatore:
      "Coimbatore's warm, dry climate means clothes dry quickly when hung at height — using the ceiling space makes drying faster than any floor rack. For the many 2BHK and 3BHK apartments in Saravanampatti, Peelamedu, and Gandhipuram where balcony space is limited, a ceiling hanger transforms the balcony from a cluttered drying space into a usable outdoor area. Our stainless steel hangers do not stain clothes (unlike painted iron), do not rust even in the rainy season, and require zero maintenance beyond occasional rope inspection.",
    materials: [
      { label: "Pipes", value: "Stainless steel (Jindal/equivalent grade)" },
      { label: "Number of Pipes", value: "4, 5, or 6 pipes (choose on site)" },
      { label: "Pipe Length", value: "4 ft to 8 ft (custom to your balcony width)" },
      { label: "Pulley Rope", value: "High-strength nylon trekking rope" },
      { label: "Pulley Brackets", value: "Heavy-duty ceiling brackets, drilled into RCC ceiling" },
      { label: "Weight Capacity", value: "5–8 kg per pipe (wet clothes)" },
    ],
    pricingNote:
      "Ceiling cloth hanger pricing is based on the number of pipes and balcony dimensions. Contact us for a free site visit and quote.",
    pricingRows: [
      {
        type: "4-pipe Ceiling Hanger",
        priceRange: "Contact for quote",
        notes: "Suitable for smaller balconies (< 5 ft width)",
      },
      {
        type: "5 or 6-pipe Ceiling Hanger",
        priceRange: "Contact for quote",
        notes: "Standard for 2BHK/3BHK apartment balconies",
      },
    ],
    installSteps: [
      { step: "Measurement", desc: "We measure your balcony ceiling length and width to determine the optimal number, length, and spacing of pipes." },
      { step: "Marking", desc: "Pulley bracket positions are marked on the ceiling at equal intervals." },
      { step: "Drilling", desc: "Pilot holes are drilled into the RCC ceiling using hammer drills. Stainless expansion anchors are fixed." },
      { step: "Bracket & Pulley Assembly", desc: "Pulley brackets are mounted and the rope is threaded through the system." },
      { step: "Pipe Attachment", desc: "Stainless steel pipes are attached to the rope ends and adjusted for balance." },
      { step: "Demonstration", desc: "We show you how to operate the pulley — lower for loading, raise for drying — and confirm smooth operation." },
    ],
    warrantyNote:
      "2-year warranty on the pulley mechanism and rope. Stainless pipes are covered for 5 years against rust or staining.",
    comparisonTitle: "Ceiling Hanger vs Floor Rack vs Wall-fixed Rail",
    comparisonRows: [
      { feature: "Floor space used", thisProduct: "Zero — pipes hang at ceiling", alternative: "30–50% of balcony", altLabel: "Floor Rack" },
      { feature: "Drying speed", thisProduct: "Faster (warm air rises)", alternative: "Slower (ground level)", altLabel: "Floor Rack" },
      { feature: "Rust risk", thisProduct: "Zero (stainless)", alternative: "High (painted iron)", altLabel: "Floor Rack" },
      { feature: "Ease of use", thisProduct: "Very easy (one pulley action)", alternative: "Easy", altLabel: "Floor Rack" },
    ],
    faqs: [
      {
        question: "How many pipes do I need for a standard apartment balcony in Coimbatore?",
        answer: "For a typical 2BHK apartment balcony (5–6 ft wide), 4 or 5 pipes of 5 ft length each is sufficient for a full wash load. We will assess during the free site visit and recommend the right configuration.",
      },
      {
        question: "Will drilling into my RCC ceiling damage the slab?",
        answer: "No. We use standard 8–10 mm pilot holes for the expansion anchors — well within the tolerance of a standard 125 mm RCC slab. The holes are sealed around the anchor with waterproofing compound.",
      },
      {
        question: "Can the pulley system handle heavy items like blankets?",
        answer: "Yes. Each pipe is rated for 5–8 kg of wet load. A single heavy blanket weighs 2–3 kg when wet, so there is comfortable headroom. We do not recommend hanging carpets or items over 10 kg.",
      },
      {
        question: "Will the rope wear out? How often does it need replacing?",
        answer: "High-strength nylon trekking rope is very durable. Under normal daily use, the rope typically lasts 3–5 years before showing wear. Replacement rope is inexpensive and can be re-threaded by our team.",
      },
      {
        question: "Can a ceiling hanger be installed in a bathroom or utility room as well?",
        answer: "Yes. Many Coimbatore customers install a ceiling hanger in the utility area as well as the balcony. The stainless pipes do not rust in humid bathroom conditions.",
      },
    ],
    relatedSlugs: ["balcony-safety-nets", "pigeon-safety-nets", "invisible-grills"],
    genericServiceSlug: "cloth-hanger-services",
    image: "/cloth-hanger-coimbatore.jpg",
    imageAlt: "Stainless steel ceiling cloth hanger installed in a Coimbatore apartment balcony",
  },

  // ─────────────────────────────────────────────────────────────────────────
  // 8. Duct Area Nets
  // ─────────────────────────────────────────────────────────────────────────
  {
    slug: "duct-area-nets",
    title: "Duct Area Safety Nets",
    primaryKeyword: "duct area safety net Coimbatore",
    secondaryKeywords: [
      "shaft net Coimbatore",
      "pigeon net for duct Coimbatore",
      "duct net Kovai",
    ],
    metaTitle: "Duct Area Safety Nets in Coimbatore | John Enterprises",
    metaDescription:
      "Duct area and shaft safety nets for Coimbatore apartments. Prevents pigeon nesting and accidental falls into shafts. Heavy-duty HDPE. Free site visit.",
    h1: "Duct Area Safety Nets in Coimbatore (Kovai)",
    shortAnswer:
      "Open ventilation shafts and service ducts in Coimbatore apartment buildings are hazards for falling debris, nesting pigeons, and in rare cases, accidental falls. John Enterprises installs heavy-duty HDPE safety nets horizontally across duct openings, sealing shafts against birds and debris while maintaining full ventilation.",
    whyCoimbatore:
      "Multi-storey apartment complexes across Coimbatore — particularly in Saravanampatti, Peelamedu, and Singanallur — frequently have open ventilation ducts running vertically through the building. Pigeons find these sheltered shafts ideal for nesting, leading to foul odours, disease risk, and blocked drainage. Building managers and housing association secretaries in Coimbatore regularly contact us to retrofit duct nets after a pigeon infestation or after a domestic incident (a falling item or pet reaching a low ledge). Our industrial rope access technicians can install nets in shafts of any depth.",
    materials: [
      { label: "Net Material", value: "Heavy-duty HDPE or Garware knotted net" },
      { label: "Mesh Size", value: "25 mm (bird exclusion) or 50 mm (safety/debris)" },
      { label: "Load Capacity", value: "Up to 500 kg impact load" },
      { label: "Installation Method", value: "Industrial rope access (for deep shafts)" },
      { label: "UV Warranty", value: "3 years against UV degradation" },
    ],
    pricingNote:
      "Duct area net pricing depends on the shaft dimensions and depth. Contact us for a free site assessment.",
    pricingRows: [
      {
        type: "Duct Area Net (per sq.ft of opening)",
        priceRange: "Contact for quote",
        notes: "Price depends on shaft depth, access difficulty, and mesh type required",
      },
    ],
    installSteps: [
      { step: "Risk Assessment", desc: "We evaluate the shaft dimensions, depth, and access conditions for safe installation." },
      { step: "Anchor Drilling", desc: "Heavy-duty hooks are drilled into the shaft walls at the required depth." },
      { step: "Border Rope Framework", desc: "A strong perimeter rope is rigged at the designated level within the shaft." },
      { step: "Net Lacing", desc: "The heavy-duty net is laced tightly to the frame with no gaps." },
      { step: "Tensioning & Cinching", desc: "Double knots and additional tensioning ensure the net cannot sag or be displaced by pigeon activity." },
    ],
    warrantyNote:
      "3-year warranty on duct area nets against UV degradation and tearing under normal load.",
    comparisonTitle: "Duct Nets vs Solid Covers for Shaft Protection",
    comparisonRows: [
      { feature: "Ventilation preserved", thisProduct: "Yes — full airflow through mesh", alternative: "No — blocks all air", altLabel: "Solid Cover" },
      { feature: "Bird exclusion", thisProduct: "Yes (25 mm mesh)", alternative: "Yes", altLabel: "Solid Cover" },
      { feature: "Debris catch", thisProduct: "Yes", alternative: "Yes", altLabel: "Solid Cover" },
      { feature: "Safety load", thisProduct: "Up to 500 kg", alternative: "Varies", altLabel: "Solid Cover" },
    ],
    faqs: [
      {
        question: "Why do apartment ducts in Coimbatore need safety nets?",
        answer: "Open ventilation ducts attract pigeons for nesting, which causes hygiene problems, foul smells, and blocked drainage. They are also a risk for falling objects. Safety nets seal the shaft against birds and debris while maintaining the ventilation the duct is designed for.",
      },
      {
        question: "How do you install nets in a deep ventilation shaft?",
        answer: "Our technicians are trained in industrial rope access techniques. They rig from the top of the shaft and descend to the installation level to drill anchors and lace the net. No specialist equipment access inside flats is needed in most cases.",
      },
      {
        question: "Will the duct net block airflow in my apartment?",
        answer: "No. The mesh openings (25–50 mm) allow full air movement through the shaft. Only birds, large debris, and objects are excluded.",
      },
      {
        question: "How often does the duct net need to be inspected?",
        answer: "We recommend an annual inspection, especially after the monsoon season. Our 3-year warranty covers UV degradation and tearing; we inspect and repair free of charge within the warranty period.",
      },
    ],
    relatedSlugs: ["pigeon-safety-nets", "balcony-safety-nets", "monkey-safety-nets"],
    genericServiceSlug: "duct-area-nets",
    image: "/duct-area-nets-coimbatore.jpg",
    imageAlt: "Duct area safety net installed in a Coimbatore apartment building ventilation shaft",
  },

  // ─────────────────────────────────────────────────────────────────────────
  // 9. Monkey Safety Nets
  // ─────────────────────────────────────────────────────────────────────────
  {
    slug: "monkey-safety-nets",
    title: "Monkey Safety Nets",
    primaryKeyword: "monkey safety net Coimbatore",
    secondaryKeywords: [
      "monkey grill Coimbatore",
      "anti monkey net Coimbatore",
      "monkey net Kovai",
    ],
    metaTitle: "Monkey Safety Nets in Coimbatore | John Enterprises",
    metaDescription:
      "Heavy-duty bite-proof monkey safety nets for Coimbatore homes near the Nilgiri foothills. Primates cannot tear or untie them. Free site visit.",
    h1: "Monkey Safety Nets in Coimbatore (Kovai)",
    shortAnswer:
      "Coimbatore's proximity to the Nilgiri foothills means certain neighbourhoods — particularly those near Vadavalli, Kovaipudur, and the Mettupalayam Road corridor — experience regular monkey intrusions on balconies and terraces. John Enterprises installs bite-proof, high-tensile monkey safety nets using reinforced HDPE or stainless steel core nets that primates cannot tear, chew through, or untie.",
    whyCoimbatore:
      "Coimbatore is uniquely positioned at the edge of the Western Ghats. Residential layouts near Vadavalli, Kovaipudur, and along Mettupalayam Road border forested or semi-forested land where bonnet macaques are common. As these areas urbanise, monkey groups increasingly explore apartment balconies seeking food — entering kitchens, damaging property, and frightening residents. Standard bird nets are completely inadequate for monkeys, which can apply significant pulling and biting force. Our monkey nets use reinforced stainless steel core rope or heavy HDPE rated for 600 kg+ dynamic load.",
    materials: [
      { label: "Net Material", value: "Stainless steel core rope or reinforced HDPE (3–4 mm gauge)" },
      { label: "Breaking Load", value: "600 kg+ dynamic load" },
      { label: "Mesh", value: "Heavy-duty knotted mesh (cannot be slid apart by fingers or claws)" },
      { label: "Frame", value: "Heavy-duty stainless border rope with triple-knotted anchor points" },
    ],
    pricingNote:
      "Monkey net pricing is based on the opening dimensions and chosen material. Contact us for a free site visit.",
    pricingRows: [
      {
        type: "Monkey Safety Net (reinforced HDPE)",
        priceRange: "Contact for quote",
        notes: "3–4 mm heavy gauge; rated for primate-level force",
      },
      {
        type: "Monkey Safety Net (stainless core)",
        priceRange: "Contact for quote",
        notes: "Premium — stainless wire core inside HDPE sheathing; maximum bite resistance",
      },
    ],
    installSteps: [
      { step: "Entry Path Analysis", desc: "We identify the specific routes monkeys use to access your balcony or terrace — gaps between slabs, pipes, adjacent trees." },
      { step: "Heavy-duty Framing", desc: "Oversized stainless anchors and brackets capable of withstanding high torque loads are installed." },
      { step: "Net Rigging", desc: "The heavy-gauge net is rigged with steel wire or structural rope for the primary border." },
      { step: "Triple-knot Lacing", desc: "Every knot in the net boundary is triple-knotted to prevent monkeys from working the rope loose." },
      { step: "Structural Pull Test", desc: "We test anchor and net integrity by applying force equivalent to a 20 kg dynamic load." },
    ],
    warrantyNote:
      "2-year warranty on monkey nets against material failure. Monkey-induced wear is monitored at the warranty check; we repair or reinforce affected sections.",
    comparisonTitle: "Monkey Nets vs Standard Pigeon Nets",
    comparisonRows: [
      { feature: "Monkey-proof", thisProduct: "Yes (3–4 mm reinforced)", alternative: "No — monkeys can tear", altLabel: "Standard Pigeon Net" },
      { feature: "Bite resistance", thisProduct: "High (stainless core optional)", alternative: "Low", altLabel: "Standard Pigeon Net" },
      { feature: "Breaking load", thisProduct: "600 kg+ dynamic", alternative: "150–250 kg", altLabel: "Standard Pigeon Net" },
      { feature: "Bird control", thisProduct: "Yes", alternative: "Yes", altLabel: "Standard Pigeon Net" },
    ],
    faqs: [
      {
        question: "Why are monkeys a problem in certain Coimbatore neighbourhoods?",
        answer: "Areas like Vadavalli, Kovaipudur, and properties along Mettupalayam Road are close to forested areas of the Western Ghats where bonnet macaques live. As residential development expands toward the ghats, monkey groups increasingly enter homes searching for food, particularly during summer months when forest resources are scarce.",
      },
      {
        question: "Can monkeys pull out the net anchors?",
        answer: "With standard anchors, possibly — which is why monkey nets use oversized stainless expansion anchors capable of withstanding high dynamic loads. We test every anchor point during installation.",
      },
      {
        question: "Will a monkey net also keep birds out?",
        answer: "Yes. Because monkey nets use small, reinforced mesh (25–40 mm), they also function as effective bird exclusion nets.",
      },
      {
        question: "Can monkeys untie the rope lacing?",
        answer: "With triple-knotted lacing at every mesh point along the border, it is extremely difficult for monkeys to work the net loose. We also use stainless wire at the highest-risk points (bottom edge, entry-side seams) for added security.",
      },
      {
        question: "Is the monkey net suitable for a third-floor terrace?",
        answer: "Yes. We install monkey nets on balconies, terraces, windows, and even across AC ledges at any height.",
      },
    ],
    relatedSlugs: ["balcony-safety-nets", "pigeon-safety-nets", "pet-safety-nets", "duct-area-nets"],
    genericServiceSlug: "monkey-safety-nets",
    image: "/monkey-safety-nets-coimbatore.jpg",
    imageAlt: "Monkey safety net installed on a Coimbatore terrace near the Nilgiri foothills",
  },

  // ─────────────────────────────────────────────────────────────────────────
  // 10. Staircase Invisible Grills
  // ─────────────────────────────────────────────────────────────────────────
  {
    slug: "staircase-invisible-grills",
    title: "Staircase Invisible Grills",
    primaryKeyword: "staircase invisible grill Coimbatore",
    secondaryKeywords: [
      "staircase safety net Coimbatore",
      "staircase grill Kovai",
    ],
    metaTitle: "Staircase Invisible Grills in Coimbatore | John Enterprises",
    metaDescription:
      "Staircase invisible grills for Coimbatore homes and villas. 316 SS vertical cables keep children and pets safe on open staircases. Free site visit.",
    h1: "Staircase Invisible Grills in Coimbatore (Kovai)",
    shortAnswer:
      "Open-well staircases and staircase voids are common in Coimbatore's independent bungalows and duplex apartments, and they can be a serious fall hazard for young children, toddlers, and elderly residents. John Enterprises installs 316 marine-grade stainless steel invisible grills as elegant, near-invisible vertical safety barriers on open staircases across Coimbatore.",
    whyCoimbatore:
      "Coimbatore's large inventory of independent houses and villas — particularly in RS Puram, Race Course, Saravanampatti, and older residential areas — often features open-well staircases with traditional wooden or iron railings. These are aesthetically appealing but leave gaps that children can fall through. As these homes are modernised or as families with young children move in, staircase invisible grills provide a permanent, minimalist safety upgrade that preserves the staircase's visual openness while eliminating fall risk.",
    materials: [
      { label: "Cable Material", value: "316 Marine Grade Stainless Steel (2 mm)" },
      { label: "Cable Spacing", value: "2 inches to 4 inches (vertical)" },
      { label: "Track System", value: "Top and bottom aluminium or stainless channels" },
      { label: "Tensioning", value: "Hidden stainless steel turnbuckles" },
      { label: "Finish Options", value: "Chrome / Satin / Powder Coated" },
    ],
    pricingNote:
      "Staircase invisible grill pricing is the same as balcony invisible grill pricing per sq.ft of opening covered.",
    pricingRows: [
      {
        type: "Staircase Invisible Grill (316 SS)",
        priceRange: `${pricing.invisibleGrills.currency}${pricing.invisibleGrills.min} – ${pricing.invisibleGrills.currency}${pricing.invisibleGrills.max} ${pricing.invisibleGrills.unit}`,
        notes: "Per sq.ft of vertical opening, including tracks, cables, and tensioning hardware",
      },
    ],
    installSteps: [
      { step: "Interior Design Check", desc: "We confirm cable spacing and finish that complements your staircase decor." },
      { step: "Precision Drilling", desc: "Top and bottom tracks are drilled into marble, wood, or concrete using appropriate drill bits to protect your finishes." },
      { step: "Track Mounting", desc: "Aluminium or stainless channels are secured horizontally at the top and bottom of the opening." },
      { step: "Cable Threading", desc: "Individual vertical cables are threaded through the channels at the specified spacing." },
      { step: "Tensioning", desc: "Hidden turnbuckles are adjusted until each cable is perfectly vertical and taut." },
    ],
    warrantyNote:
      "5-year warranty on staircase invisible grills covering cable snap, coating peel, and track anchor failure.",
    comparisonTitle: "Staircase Invisible Grills vs Traditional Wooden Balusters",
    comparisonRows: [
      { feature: "Visual obstruction", thisProduct: "< 1% (near-invisible)", alternative: "35–50% (solid wood)", altLabel: "Wood Balusters" },
      { feature: "Maintenance", thisProduct: "Wipe with damp cloth — no painting", alternative: "Annual sanding and polish", altLabel: "Wood Balusters" },
      { feature: "Child safety", thisProduct: "Yes (2-inch spacing, anti-climb)", alternative: "Depends on baluster spacing", altLabel: "Wood Balusters" },
      { feature: "Modern aesthetic", thisProduct: "Very high", alternative: "Traditional/classic", altLabel: "Wood Balusters" },
      { feature: "Dust collection", thisProduct: "Minimal", alternative: "High (carved surfaces)", altLabel: "Wood Balusters" },
    ],
    faqs: [
      {
        question: "Can staircase invisible grills be installed on marble or wooden stair railings?",
        answer: "Yes. We use marble-grade and wood-grade drill bits to mount the top and bottom tracks cleanly without cracking marble or splitting wood. The result is a clean, flush installation that does not damage your existing finishes.",
      },
      {
        question: "What spacing is safest for staircases with young children?",
        answer: "We recommend 2-inch spacing for staircases with toddlers or young children — this is too narrow for a child's head to fit through and provides vertical cables that cannot be climbed.",
      },
      {
        question: "Will staircase invisible grills affect the natural light in my stairwell?",
        answer: "Not at all. The 2 mm cables obstruct less than 1% of light. Many Coimbatore homeowners specifically choose invisible grills over wooden balusters to keep the stairwell feeling open and bright.",
      },
      {
        question: "Can the grills be extended to cover a full open-well void?",
        answer: "Yes. We can install the grill across the full height of a staircase void, from ground floor to top floor, or only on the most dangerous sections. Each installation is measured and quoted individually.",
      },
      {
        question: "What is the price of staircase invisible grills in Coimbatore?",
        answer: `Staircase invisible grills in Coimbatore cost between ${pricing.invisibleGrills.currency}${pricing.invisibleGrills.min} and ${pricing.invisibleGrills.currency}${pricing.invisibleGrills.max} per sq.ft, the same as balcony invisible grills. Contact us for a free site visit and measurement.`,
      },
    ],
    relatedSlugs: ["invisible-grills", "child-safety-nets", "pet-safety-nets", "balcony-safety-nets"],
    genericServiceSlug: "staircase-invisible-grills",
    image: "/staircase-invisible-grills-coimbatore.jpg",
    imageAlt: "Staircase invisible grills installed at a Coimbatore villa to protect children from staircase falls",
  },
  ...coimbatoreExtraServices,
];

// ─── Coimbatore Area Data ─────────────────────────────────────────────────────

export interface AreaService {
  slug: "balcony-safety-nets" | "pigeon-safety-nets" | "invisible-grills";
  primaryKeyword: string;
}

export interface CoimbatoreAreaData {
  slug: string;
  name: string;
  tier: 1 | 2;
  /**
   * isPublishable: set to true only when ALL of the following are filled:
   * - buildingTypes, landmarks, localProblem, nearbyAreas
   * - hasPhoto is true
   * Pages with isPublishable === false get noindex and are excluded from sitemap.
   */
  isPublishable: boolean;
  hasPhoto: boolean;
  buildingTypes: string;      // e.g. "multi-storey apartments and IT campus housing"
  landmarks: string;          // e.g. "near Coimbatore IT Park and TIDEL Zone"
  localProblem: string;       // e.g. "pigeons nesting on AC ledges and balcony railings"
  nearbyAreas: string[];      // slugs of 3 nearby areas
  services: AreaService[];
  intro: string;              // 2-3 sentence unique intro for this area
  coordinates?: { lat: number; lng: number }; // for map embed
}

export const coimbatoreAreaData: CoimbatoreAreaData[] = [
  // ─── TIER 1 ───────────────────────────────────────────────────────────────
  {
    slug: "saravanampatti",
    name: "Saravanampatti",
    tier: 1,
    isPublishable: true,
    hasPhoto: false, // Owner to supply photo before launch
    buildingTypes: "modern multi-storey apartment complexes, IT campus housing colonies, and recently developed gated communities",
    landmarks: "near Coimbatore IT Park, TIDEL Zone, and Sobha City",
    localProblem: "pigeons nesting on AC ledges and apartment balcony railings, with high-rise wind load on upper floors",
    nearbyAreas: ["peelamedu", "sulur", "singanallur"],
    services: [
      { slug: "balcony-safety-nets", primaryKeyword: "balcony safety nets in Saravanampatti Coimbatore" },
      { slug: "pigeon-safety-nets", primaryKeyword: "pigeon nets in Saravanampatti Coimbatore" },
      { slug: "invisible-grills", primaryKeyword: "invisible grills in Saravanampatti Coimbatore" },
    ],
    intro:
      "Saravanampatti is Coimbatore's fastest-growing IT and residential hub, home to thousands of families in multi-storey apartment blocks near the Coimbatore IT Park. High-rise balconies here face stronger winds than lower-lying city areas, making proper balcony net tensioning especially important. John Enterprises serves Saravanampatti and its surrounding gated communities with same-day site visits.",
    coordinates: { lat: 11.0724, lng: 77.0298 },
  },
  {
    slug: "rs-puram",
    name: "RS Puram",
    tier: 1,
    isPublishable: true,
    hasPhoto: false,
    buildingTypes: "established residential apartments, independent houses, and commercial-to-residential conversions",
    landmarks: "near DB Road, Avinashi Road junction, and Big Bazaar Street",
    localProblem: "pigeons and crows nesting on older building ledges; child safety concerns on open-well staircases in independent houses",
    nearbyAreas: ["gandhipuram", "race-course", "vadavalli"],
    services: [
      { slug: "balcony-safety-nets", primaryKeyword: "balcony safety nets in RS Puram Coimbatore" },
      { slug: "pigeon-safety-nets", primaryKeyword: "pigeon nets in RS Puram Coimbatore" },
      { slug: "invisible-grills", primaryKeyword: "invisible grills in RS Puram Coimbatore" },
    ],
    intro:
      "RS Puram is one of Coimbatore's most established residential and commercial areas, with a mix of older apartment buildings and independent houses. The older building stock means more ledges and cornices where pigeons nest, making this one of our busiest service areas in the city. We cover all streets and lanes in RS Puram for safety net and invisible grill installations.",
    coordinates: { lat: 11.0053, lng: 76.9596 },
  },
  {
    slug: "peelamedu",
    name: "Peelamedu",
    tier: 1,
    isPublishable: true,
    hasPhoto: false,
    buildingTypes: "university campus-adjacent housing, mid-rise residential apartments, and newly built gated communities",
    landmarks: "near Coimbatore International Airport, PSG Tech, and Peelamedu water tank road",
    localProblem: "pigeons near the airport corridor and high-density residential blocks with limited balcony space",
    nearbyAreas: ["saravanampatti", "singanallur", "ganapathy"],
    services: [
      { slug: "balcony-safety-nets", primaryKeyword: "balcony safety nets in Peelamedu Coimbatore" },
      { slug: "pigeon-safety-nets", primaryKeyword: "pigeon nets in Peelamedu Coimbatore" },
      { slug: "invisible-grills", primaryKeyword: "invisible grills in Peelamedu Coimbatore" },
    ],
    intro:
      "Peelamedu's proximity to the Coimbatore International Airport and PSG Tech has made it a densely populated mixed-use area. Many young families and students live in mid-rise apartments here, where compact balconies and shared terraces benefit most from space-efficient balcony nets and invisible grills. John Enterprises provides free site visits across all Peelamedu zones.",
    coordinates: { lat: 11.0325, lng: 77.0266 },
  },
  {
    slug: "gandhipuram",
    name: "Gandhipuram",
    tier: 1,
    isPublishable: true,
    hasPhoto: false,
    buildingTypes: "dense urban apartments above commercial spaces, older multi-storey residential blocks, and mixed-use buildings",
    landmarks: "near Gandhipuram bus stand, Coimbatore Central Railway Station area, and VOC Park",
    localProblem: "heavy pigeon and crow activity from commercial waste bins and food stalls nearby; older buildings with many ledges",
    nearbyAreas: ["rs-puram", "race-course", "ganapathy"],
    services: [
      { slug: "balcony-safety-nets", primaryKeyword: "balcony safety nets in Gandhipuram Coimbatore" },
      { slug: "pigeon-safety-nets", primaryKeyword: "pigeon nets in Gandhipuram Coimbatore" },
      { slug: "invisible-grills", primaryKeyword: "invisible grills in Gandhipuram Coimbatore" },
    ],
    intro:
      "Gandhipuram is the commercial heart of Coimbatore, with one of the highest concentrations of apartments above shops and offices in the city. The proximity to bus stands and food stalls sustains a large urban pigeon population. Residents in Gandhipuram apartments frequently require comprehensive balcony netting that blocks birds completely — our 25 mm mesh pigeon nets are the most popular choice here.",
    coordinates: { lat: 11.0176, lng: 76.9674 },
  },
  {
    slug: "vadavalli",
    name: "Vadavalli",
    tier: 1,
    isPublishable: true,
    hasPhoto: false,
    buildingTypes: "low-to-mid rise residential apartments, independent houses, and new villa developments near the ghats edge",
    landmarks: "near Vadavalli roundabout, Cowley Brown Road, and the foothills of the Nilgiris",
    localProblem: "monkey intrusions from nearby forested areas in addition to standard pigeon problems; families with children and pets in villa communities",
    nearbyAreas: ["kovaipudur", "rs-puram", "race-course"],
    services: [
      { slug: "balcony-safety-nets", primaryKeyword: "balcony safety nets in Vadavalli Coimbatore" },
      { slug: "pigeon-safety-nets", primaryKeyword: "pigeon nets in Vadavalli Coimbatore" },
      { slug: "invisible-grills", primaryKeyword: "invisible grills in Vadavalli Coimbatore" },
    ],
    intro:
      "Vadavalli sits on the western fringe of Coimbatore, close to the Nilgiri foothills. This makes it unique among Coimbatore's residential areas — along with standard pigeon problems, some homes here also face monkey intrusions from forested land nearby. John Enterprises installs both standard balcony nets and heavy-duty monkey-proof nets in Vadavalli and neighbouring villa communities.",
    coordinates: { lat: 11.0023, lng: 76.9203 },
  },
  {
    slug: "race-course",
    name: "Race Course",
    tier: 1,
    isPublishable: true,
    hasPhoto: false,
    buildingTypes: "premium residential apartments, luxury villas, and high-end independent houses",
    landmarks: "near Coimbatore Race Course (TNRSC), Krishnaswamy Road, and Royal enclave residential areas",
    localProblem: "invisible grill demand from premium apartment communities; child safety in high-end multi-storey homes",
    nearbyAreas: ["rs-puram", "gandhipuram", "vadavalli"],
    services: [
      { slug: "balcony-safety-nets", primaryKeyword: "balcony safety nets in Race Course Coimbatore" },
      { slug: "pigeon-safety-nets", primaryKeyword: "pigeon nets in Race Course Coimbatore" },
      { slug: "invisible-grills", primaryKeyword: "invisible grills in Race Course Coimbatore" },
    ],
    intro:
      "Race Course is one of Coimbatore's most prestigious residential addresses, home to premium gated communities and luxury apartments. Invisible grills are particularly popular here because residents and apartment associations insist on maintaining the high-end aesthetic of the building facade. John Enterprises installs 316 marine-grade invisible grills in Race Course apartments with the same precision and care as we bring to all locations.",
    coordinates: { lat: 11.0100, lng: 76.9550 },
  },
  {
    slug: "singanallur",
    name: "Singanallur",
    tier: 1,
    isPublishable: true,
    hasPhoto: false,
    buildingTypes: "mid-rise residential apartments, industrial-area adjacent housing, and suburban gated communities",
    landmarks: "near Singanallur Lake, KMCH hospital road, and Coimbatore–Erode NH",
    localProblem: "pigeons nesting around the lake area and on apartment AC ledges; child safety in mid-rise family apartments",
    nearbyAreas: ["peelamedu", "ganapathy", "saravanampatti"],
    services: [
      { slug: "balcony-safety-nets", primaryKeyword: "balcony safety nets in Singanallur Coimbatore" },
      { slug: "pigeon-safety-nets", primaryKeyword: "pigeon nets in Singanallur Coimbatore" },
      { slug: "invisible-grills", primaryKeyword: "invisible grills in Singanallur Coimbatore" },
    ],
    intro:
      "Singanallur is a large, well-established residential area straddling Coimbatore's eastern corridor. Proximity to the Singanallur Lake sustains a year-round bird population, making pigeon nets one of the most requested services here. John Enterprises covers all residential streets in Singanallur for balcony net, pigeon net, and invisible grill installations.",
    coordinates: { lat: 11.0040, lng: 77.0183 },
  },
  {
    slug: "ganapathy",
    name: "Ganapathy",
    tier: 1,
    isPublishable: true,
    hasPhoto: false,
    buildingTypes: "established suburban apartments, independent houses with terraces, and low-rise family residences",
    landmarks: "near Ganapathy bus stop, Coimbatore–Pollachi road junction, and Ganapathy post office area",
    localProblem: "pigeons and crows using terrace spaces; families with children requiring balcony and terrace safety",
    nearbyAreas: ["singanallur", "peelamedu", "gandhipuram"],
    services: [
      { slug: "balcony-safety-nets", primaryKeyword: "balcony safety nets in Ganapathy Coimbatore" },
      { slug: "pigeon-safety-nets", primaryKeyword: "pigeon nets in Ganapathy Coimbatore" },
      { slug: "invisible-grills", primaryKeyword: "invisible grills in Ganapathy Coimbatore" },
    ],
    intro:
      "Ganapathy is a quiet, family-oriented suburb in south Coimbatore with a mix of independent houses and low-rise apartments. Many homes here have open terraces, which are both a lifestyle asset and a pigeon magnet. We install terrace safety nets and balcony nets throughout Ganapathy, with same-day site visit availability.",
    coordinates: { lat: 10.9900, lng: 76.9900 },
  },
  {
    slug: "sulur",
    name: "Sulur",
    tier: 1,
    isPublishable: true,
    hasPhoto: false,
    buildingTypes: "new residential plotted developments, mid-rise apartments near the airport, and defence personnel housing",
    landmarks: "near Sulur Air Force Station, Coimbatore International Airport (eastern approach), and Sulur SIPCOT area",
    localProblem: "pigeons near the airport corridor; new apartment communities needing balcony safety as the area develops",
    nearbyAreas: ["saravanampatti", "peelamedu", "singanallur"],
    services: [
      { slug: "balcony-safety-nets", primaryKeyword: "balcony safety nets in Sulur Coimbatore" },
      { slug: "pigeon-safety-nets", primaryKeyword: "pigeon nets in Sulur Coimbatore" },
      { slug: "invisible-grills", primaryKeyword: "invisible grills in Sulur Coimbatore" },
    ],
    intro:
      "Sulur is an expanding residential area east of Coimbatore, growing rapidly as the airport corridor attracts new housing developments. Many defence and civil aviation families live here in well-planned apartment blocks. John Enterprises covers Sulur for all safety net and invisible grill services, with no additional travel charge.",
    coordinates: { lat: 11.0215, lng: 77.0906 },
  },
  {
    slug: "kovaipudur",
    name: "Kovaipudur",
    tier: 1,
    isPublishable: true,
    hasPhoto: false,
    buildingTypes: "luxury villa communities, low-density gated developments, and farm house conversions near the Nilgiri range",
    landmarks: "near Coimbatore–Palakkad NH (NH-544), Anaimalai Tiger Reserve buffer zone, and Chinnavedampatti junction",
    localProblem: "monkey intrusions from the forest buffer; premium villa residents require aesthetic invisible grills over standard nets",
    nearbyAreas: ["vadavalli", "race-course", "rs-puram"],
    services: [
      { slug: "balcony-safety-nets", primaryKeyword: "balcony safety nets in Kovaipudur Coimbatore" },
      { slug: "pigeon-safety-nets", primaryKeyword: "pigeon nets in Kovaipudur Coimbatore" },
      { slug: "invisible-grills", primaryKeyword: "invisible grills in Kovaipudur Coimbatore" },
    ],
    intro:
      "Kovaipudur is Coimbatore's most scenic residential destination, with villa communities set against the backdrop of the Western Ghats. Its proximity to the Anaimalai Tiger Reserve buffer zone means some properties experience occasional monkey visits. John Enterprises installs both standard balcony nets and primate-resistant monkey nets in Kovaipudur, with invisible grills popular among villa owners who want premium aesthetics.",
    coordinates: { lat: 10.9700, lng: 76.9100 },
  },

  // ─── TIER 2 (not published until owner supplies photos + data) ────────────
  {
    slug: "vilankurichi",
    name: "Vilankurichi",
    tier: 2,
    isPublishable: false,
    hasPhoto: false,
    buildingTypes: "PLACEHOLDER",
    landmarks: "PLACEHOLDER",
    localProblem: "PLACEHOLDER",
    nearbyAreas: ["saravanampatti", "sulur", "peelamedu"],
    services: [
      { slug: "balcony-safety-nets", primaryKeyword: "balcony safety nets in Vilankurichi Coimbatore" },
      { slug: "pigeon-safety-nets", primaryKeyword: "pigeon nets in Vilankurichi Coimbatore" },
      { slug: "invisible-grills", primaryKeyword: "invisible grills in Vilankurichi Coimbatore" },
    ],
    intro: "PLACEHOLDER",
  },
  {
    slug: "podanur",
    name: "Podanur",
    tier: 2,
    isPublishable: false,
    hasPhoto: false,
    buildingTypes: "PLACEHOLDER",
    landmarks: "PLACEHOLDER",
    localProblem: "PLACEHOLDER",
    nearbyAreas: ["singanallur", "ganapathy", "gandhipuram"],
    services: [
      { slug: "balcony-safety-nets", primaryKeyword: "balcony safety nets in Podanur Coimbatore" },
      { slug: "pigeon-safety-nets", primaryKeyword: "pigeon nets in Podanur Coimbatore" },
      { slug: "invisible-grills", primaryKeyword: "invisible grills in Podanur Coimbatore" },
    ],
    intro: "PLACEHOLDER",
  },
  {
    slug: "kuniyamuthur",
    name: "Kuniyamuthur",
    tier: 2,
    isPublishable: false,
    hasPhoto: false,
    buildingTypes: "PLACEHOLDER",
    landmarks: "PLACEHOLDER",
    localProblem: "PLACEHOLDER",
    nearbyAreas: ["vadavalli", "kovaipudur", "ganapathy"],
    services: [
      { slug: "balcony-safety-nets", primaryKeyword: "balcony safety nets in Kuniyamuthur Coimbatore" },
      { slug: "pigeon-safety-nets", primaryKeyword: "pigeon nets in Kuniyamuthur Coimbatore" },
      { slug: "invisible-grills", primaryKeyword: "invisible grills in Kuniyamuthur Coimbatore" },
    ],
    intro: "PLACEHOLDER",
  },
  {
    slug: "thudiyalur",
    name: "Thudiyalur",
    tier: 2,
    isPublishable: false,
    hasPhoto: false,
    buildingTypes: "PLACEHOLDER",
    landmarks: "PLACEHOLDER",
    localProblem: "PLACEHOLDER",
    nearbyAreas: ["saravanampatti", "ganapathy", "sulur"],
    services: [
      { slug: "balcony-safety-nets", primaryKeyword: "balcony safety nets in Thudiyalur Coimbatore" },
      { slug: "pigeon-safety-nets", primaryKeyword: "pigeon nets in Thudiyalur Coimbatore" },
      { slug: "invisible-grills", primaryKeyword: "invisible grills in Thudiyalur Coimbatore" },
    ],
    intro: "PLACEHOLDER",
  },
  {
    slug: "ukkadam",
    name: "Ukkadam",
    tier: 2,
    isPublishable: false,
    hasPhoto: false,
    buildingTypes: "PLACEHOLDER",
    landmarks: "PLACEHOLDER",
    localProblem: "PLACEHOLDER",
    nearbyAreas: ["gandhipuram", "ganapathy", "singanallur"],
    services: [
      { slug: "balcony-safety-nets", primaryKeyword: "balcony safety nets in Ukkadam Coimbatore" },
      { slug: "pigeon-safety-nets", primaryKeyword: "pigeon nets in Ukkadam Coimbatore" },
      { slug: "invisible-grills", primaryKeyword: "invisible grills in Ukkadam Coimbatore" },
    ],
    intro: "PLACEHOLDER",
  },
  {
    slug: "saibaba-colony",
    name: "Saibaba Colony",
    tier: 2,
    isPublishable: false,
    hasPhoto: false,
    buildingTypes: "PLACEHOLDER",
    landmarks: "PLACEHOLDER",
    localProblem: "PLACEHOLDER",
    nearbyAreas: ["rs-puram", "race-course", "gandhipuram"],
    services: [
      { slug: "balcony-safety-nets", primaryKeyword: "balcony safety nets in Saibaba Colony Coimbatore" },
      { slug: "pigeon-safety-nets", primaryKeyword: "pigeon nets in Saibaba Colony Coimbatore" },
      { slug: "invisible-grills", primaryKeyword: "invisible grills in Saibaba Colony Coimbatore" },
    ],
    intro: "PLACEHOLDER",
  },
  {
    slug: "town-hall",
    name: "Town Hall",
    tier: 2,
    isPublishable: false,
    hasPhoto: false,
    buildingTypes: "PLACEHOLDER",
    landmarks: "PLACEHOLDER",
    localProblem: "PLACEHOLDER",
    nearbyAreas: ["gandhipuram", "rs-puram", "ganapathy"],
    services: [
      { slug: "balcony-safety-nets", primaryKeyword: "balcony safety nets near Town Hall Coimbatore" },
      { slug: "pigeon-safety-nets", primaryKeyword: "pigeon nets near Town Hall Coimbatore" },
      { slug: "invisible-grills", primaryKeyword: "invisible grills near Town Hall Coimbatore" },
    ],
    intro: "PLACEHOLDER",
  },
  {
    slug: "annur",
    name: "Annur",
    tier: 2,
    isPublishable: false,
    hasPhoto: false,
    buildingTypes: "PLACEHOLDER",
    landmarks: "PLACEHOLDER",
    localProblem: "PLACEHOLDER",
    nearbyAreas: ["sulur", "saravanampatti", "peelamedu"],
    services: [
      { slug: "balcony-safety-nets", primaryKeyword: "balcony safety nets in Annur Coimbatore" },
      { slug: "pigeon-safety-nets", primaryKeyword: "pigeon nets in Annur Coimbatore" },
      { slug: "invisible-grills", primaryKeyword: "invisible grills in Annur Coimbatore" },
    ],
    intro: "PLACEHOLDER",
  },
  {
    slug: "kalapatti",
    name: "Kalapatti",
    tier: 2,
    isPublishable: false,
    hasPhoto: false,
    buildingTypes: "PLACEHOLDER",
    landmarks: "PLACEHOLDER",
    localProblem: "PLACEHOLDER",
    nearbyAreas: ["saravanampatti", "peelamedu", "sulur"],
    services: [
      { slug: "balcony-safety-nets", primaryKeyword: "balcony safety nets in Kalapatti Coimbatore" },
      { slug: "pigeon-safety-nets", primaryKeyword: "pigeon nets in Kalapatti Coimbatore" },
      { slug: "invisible-grills", primaryKeyword: "invisible grills in Kalapatti Coimbatore" },
    ],
    intro: "PLACEHOLDER",
  },
  {
    slug: "avinashi-road",
    name: "Avinashi Road",
    tier: 2,
    isPublishable: false,
    hasPhoto: false,
    buildingTypes: "PLACEHOLDER",
    landmarks: "PLACEHOLDER",
    localProblem: "PLACEHOLDER",
    nearbyAreas: ["peelamedu", "saravanampatti", "sulur"],
    services: [
      { slug: "balcony-safety-nets", primaryKeyword: "balcony safety nets on Avinashi Road Coimbatore" },
      { slug: "pigeon-safety-nets", primaryKeyword: "pigeon nets on Avinashi Road Coimbatore" },
      { slug: "invisible-grills", primaryKeyword: "invisible grills on Avinashi Road Coimbatore" },
    ],
    intro: "PLACEHOLDER",
  },
  {
    slug: "mettupalayam-road",
    name: "Mettupalayam Road",
    tier: 2,
    isPublishable: false,
    hasPhoto: false,
    buildingTypes: "PLACEHOLDER",
    landmarks: "PLACEHOLDER",
    localProblem: "PLACEHOLDER",
    nearbyAreas: ["vadavalli", "kovaipudur", "rs-puram"],
    services: [
      { slug: "balcony-safety-nets", primaryKeyword: "balcony safety nets on Mettupalayam Road Coimbatore" },
      { slug: "pigeon-safety-nets", primaryKeyword: "pigeon nets on Mettupalayam Road Coimbatore" },
      { slug: "invisible-grills", primaryKeyword: "invisible grills on Mettupalayam Road Coimbatore" },
    ],
    intro: "PLACEHOLDER",
  },
  {
    slug: "koundampalayam",
    name: "Koundampalayam",
    tier: 2,
    isPublishable: false,
    hasPhoto: false,
    buildingTypes: "PLACEHOLDER",
    landmarks: "PLACEHOLDER",
    localProblem: "PLACEHOLDER",
    nearbyAreas: ["vadavalli", "rs-puram", "kovaipudur"],
    services: [
      { slug: "balcony-safety-nets", primaryKeyword: "balcony safety nets in Koundampalayam Coimbatore" },
      { slug: "pigeon-safety-nets", primaryKeyword: "pigeon nets in Koundampalayam Coimbatore" },
      { slug: "invisible-grills", primaryKeyword: "invisible grills in Koundampalayam Coimbatore" },
    ],
    intro: "PLACEHOLDER",
  },
  {
    slug: "neelambur",
    name: "Neelambur",
    tier: 2,
    isPublishable: false,
    hasPhoto: false,
    buildingTypes: "PLACEHOLDER",
    landmarks: "PLACEHOLDER",
    localProblem: "PLACEHOLDER",
    nearbyAreas: ["saravanampatti", "sulur", "peelamedu"],
    services: [
      { slug: "balcony-safety-nets", primaryKeyword: "balcony safety nets in Neelambur Coimbatore" },
      { slug: "pigeon-safety-nets", primaryKeyword: "pigeon nets in Neelambur Coimbatore" },
      { slug: "invisible-grills", primaryKeyword: "invisible grills in Neelambur Coimbatore" },
    ],
    intro: "PLACEHOLDER",
  },
  {
    slug: "kurichi",
    name: "Kurichi",
    tier: 2,
    isPublishable: false,
    hasPhoto: false,
    buildingTypes: "PLACEHOLDER",
    landmarks: "PLACEHOLDER",
    localProblem: "PLACEHOLDER",
    nearbyAreas: ["ganapathy", "singanallur", "ukkadam"],
    services: [
      { slug: "balcony-safety-nets", primaryKeyword: "balcony safety nets in Kurichi Coimbatore" },
      { slug: "pigeon-safety-nets", primaryKeyword: "pigeon nets in Kurichi Coimbatore" },
      { slug: "invisible-grills", primaryKeyword: "invisible grills in Kurichi Coimbatore" },
    ],
    intro: "PLACEHOLDER",
  },
];

// ─── Helper functions ─────────────────────────────────────────────────────────

export function getAreaBySlug(slug: string): CoimbatoreAreaData | undefined {
  return coimbatoreAreaData.find((a) => a.slug === slug);
}

export function getServiceBySlug(slug: string): CoimbatoreService | undefined {
  return coimbatoreServices.find((s) => s.slug === slug);
}

/**
 * Top 6 highest-demand Coimbatore localities published as single, comprehensive
 * area hubs (/location/coimbatore/areas/[area]) to avoid splitting thin content
 * across 3 near-duplicate area×service pages before real photos are added.
 */
export const PRIORITY_AREA_HUB_SLUGS = [
  "saravanampatti",
  "rs-puram",
  "peelamedu",
  "gandhipuram",
  "vadavalli",
  "kovaipudur",
] as const;

/** Returns the 6 consolidated high-demand area hubs for indexing & sitemap. */
export function getPriorityAreaHubs(): CoimbatoreAreaData[] {
  return PRIORITY_AREA_HUB_SLUGS.map((slug) => getAreaBySlug(slug)).filter(
    (a): a is CoimbatoreAreaData => a !== undefined
  );
}

/** Returns only areas that have full data AND verified local photos (ready for granular area×service indexing). */
export function getPublishableAreaServicePages(): CoimbatoreAreaData[] {
  return coimbatoreAreaData.filter((a) => a.isPublishable && a.hasPhoto);
}

/** Returns only Tier-1 areas that have complete local text data. */
export function getPublishableAreas(): CoimbatoreAreaData[] {
  return coimbatoreAreaData.filter((a) => a.isPublishable);
}

/** Returns the nearby area records for a given area slug. */
export function getNearbyAreas(area: CoimbatoreAreaData): CoimbatoreAreaData[] {
  return area.nearbyAreas
    .map((slug) => getAreaBySlug(slug))
    .filter((a): a is CoimbatoreAreaData => a !== undefined);
}
