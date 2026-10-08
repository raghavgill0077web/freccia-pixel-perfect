import hero from "@/assets/hero.jpg";
import kitchen from "@/assets/kitchen.jpg";
import bathroom from "@/assets/bathroom.jpg";
import outdoor from "@/assets/outdoor.jpg";
import exterior from "@/assets/exterior.jpg";
import living from "@/assets/living.jpg";
import adu from "@/assets/adu.jpg";
import detail from "@/assets/detail.jpg";

export const images = { hero, kitchen, bathroom, outdoor, exterior, living, adu, detail };

/* Demo business data — every value here is editable */
export const business = {
  name: "Freccia Construction",
  phone: "512-551-8660",
  phoneDisplay: "512.551.8660",
  phoneHref: "tel:+15125518660",
  region: "Austin Metro, Texas",
  email: "[EDIT: email address]",
  address: "[EDIT: office address]",
  hours: "[EDIT: business hours]",
  license: "[EDIT: license / registration details]",
  reviewsUrl: "", // [EDIT: verified Google reviews URL]
  stats: { projects: 27, rating: 4.9, reviews: 70 }, // demo values — editable
};

export const areas = [
  "Austin", "Lakeway", "West Lake Hills", "Rollingwood", "Dripping Springs", "Bee Cave",
  "Leander", "Cedar Park", "Georgetown", "Round Rock", "Pflugerville", "Hutto",
];

export type Service = {
  slug: string; num: string; name: string; short: string; keyword: string;
  description: string; image: string; points: string[];
};

export const services: Service[] = [
  { slug: "custom-home-build", num: "01", name: "Custom Home Build", short: "Custom Homes", keyword: "Austin custom home builder", image: exterior,
    description: "A home planned around how you actually live — from lot and layout to the last piece of trim.",
    points: ["Site and lot review before design is locked", "Coordination with your architect or our design partners", "Detailed preconstruction budgeting and scheduling", "One point of contact from groundwork to walkthrough"] },
  { slug: "full-home-renovation", num: "02", name: "Full Home Renovation", short: "Full Renovations", keyword: "Austin home remodeling", image: living,
    description: "Rework an existing house top to bottom while keeping what you love about it.",
    points: ["Assessment of structure, systems and existing conditions", "Phased planning when you need to stay nearby", "Layout changes, finishes and system upgrades", "Clear scope so surprises are handled, not hidden"] },
  { slug: "kitchen-remodeling", num: "03", name: "Kitchen Renovation", short: "Kitchens", keyword: "Austin kitchen remodeling", image: kitchen,
    description: "Kitchens with honest materials, careful millwork and a layout that works on a Tuesday night.",
    points: ["Layout planning around how you cook and gather", "Cabinetry, stone and fixture coordination", "Lighting, ventilation and electrical updates", "Finish carpentry with tight, clean details"] },
  { slug: "bathroom-remodeling", num: "04", name: "Bathroom Renovation", short: "Bathrooms", keyword: "Austin bathroom remodeling", image: bathroom,
    description: "Calm, well-built bathrooms where waterproofing and tile work are done right the first time.",
    points: ["Primary suites, guest baths and powder rooms", "Proper waterproofing and drainage", "Tile, plumbing fixture and lighting selections", "Storage and accessibility considered early"] },
  { slug: "home-additions", num: "05", name: "Home Additions", short: "Additions", keyword: "Austin home additions", image: living,
    description: "More room that looks like it was always part of the house — inside and from the street.",
    points: ["Rooflines and materials matched to the existing home", "Structural tie-ins planned before demo", "Second stories, primary suites and living space", "Permitting coordination [EDIT: confirm scope]"] },
  { slug: "outdoor-living", num: "06", name: "Outdoor Living", short: "Outdoor Living", keyword: "Austin outdoor living", image: outdoor,
    description: "Covered patios, outdoor kitchens and pool areas built for long Central Texas evenings.",
    points: ["Covered patios and pavilions", "Outdoor kitchens and fireplaces", "Pool surrounds and hardscape coordination", "Shade, airflow and lighting for Texas summers"] },
  { slug: "adus", num: "07", name: "ADUs", short: "ADUs", keyword: "Austin ADU construction", image: adu,
    description: "Guest houses, studios and backyard units that add space and flexibility to your property.",
    points: ["Feasibility review for your lot", "Compact plans that live larger than their footprint", "Utilities and site work planned up front", "Built to the same standard as the main house"] },
  { slug: "design-build", num: "08", name: "Design-Build", short: "Design-Build", keyword: "Austin general contractor", image: detail,
    description: "Design and construction under one roof, so budget and drawings stay in step.",
    points: ["Design decisions informed by real construction costs", "Fewer handoffs and less back-and-forth", "Selections guided by one coordinated team", "A single contract and point of accountability"] },
];

export type ProjectCategory = "new-builds" | "full-renovations" | "kitchens" | "bathrooms" | "outdoor-living" | "additions";

export const filters: { id: "all" | ProjectCategory; label: string }[] = [
  { id: "all", label: "All" },
  { id: "kitchens", label: "Kitchens" },
  { id: "bathrooms", label: "Bathrooms" },
  { id: "outdoor-living", label: "Outdoor Living" },
  { id: "additions", label: "Additions" },
  { id: "new-builds", label: "New Builds" },
  { id: "full-renovations", label: "Full Home Renovations" },
];

export type Project = {
  slug: string; name: string; type: string; location: string; categories: ProjectCategory[];
  cover: string; gallery: { src: string; caption: string }[]; renovation?: boolean;
};

export const projects: Project[] = [
  { slug: "windsor-park-custom-home", name: "Windsor Park Custom Home", type: "New Build", location: "Windsor Park, Austin, TX", categories: ["new-builds", "kitchens"], cover: exterior,
    gallery: [{ src: exterior, caption: "Exterior" }, { src: kitchen, caption: "Kitchen" }, { src: detail, caption: "Detail" }, { src: living, caption: "Living Space" }] },
  { slug: "rosewood-custom-home", name: "Rosewood Custom Home", type: "New Build", location: "Rosewood, East Austin", categories: ["new-builds", "bathrooms"], cover: hero,
    gallery: [{ src: hero, caption: "Exterior" }, { src: bathroom, caption: "Primary Suite" }, { src: detail, caption: "Detail" }, { src: kitchen, caption: "Kitchen" }] },
  { slug: "lost-creek-renovation-pool", name: "Lost Creek Home Renovation + Pool", type: "Full Home Renovation / Outdoor Living", location: "Lost Creek, Austin", categories: ["full-renovations", "outdoor-living"], cover: outdoor, renovation: true,
    gallery: [{ src: outdoor, caption: "Outdoor Living" }, { src: living, caption: "Living Space" }, { src: kitchen, caption: "Kitchen" }, { src: bathroom, caption: "Primary Suite" }] },
  { slug: "anderson-mill-renovation", name: "Anderson Mill Home Renovation", type: "Full Home Renovation", location: "Northwest Austin", categories: ["full-renovations", "kitchens", "bathrooms"], cover: kitchen, renovation: true,
    gallery: [{ src: kitchen, caption: "Kitchen" }, { src: bathroom, caption: "Primary Suite" }, { src: living, caption: "Living Space" }, { src: detail, caption: "Detail" }] },
  { slug: "tarrytown-pool-outdoor-living", name: "Tarrytown Pool + Outdoor Living", type: "Pool / Outdoor Living", location: "Tarrytown, Austin", categories: ["outdoor-living"], cover: hero,
    gallery: [{ src: outdoor, caption: "Outdoor Living" }, { src: hero, caption: "Exterior" }, { src: detail, caption: "Detail" }, { src: adu, caption: "Exterior" }] },
  { slug: "south-congress-addition", name: "South Congress Home Addition", type: "Home Addition", location: "South Congress, Austin", categories: ["additions"], cover: living,
    gallery: [{ src: living, caption: "Living Space" }, { src: adu, caption: "Exterior" }, { src: detail, caption: "Detail" }, { src: bathroom, caption: "Primary Suite" }] },
];

export const process = [
  { num: "01", name: "Discover", text: "We listen first: your goals, your property, how you live, and what a realistic budget looks like." },
  { num: "02", name: "Plan", text: "Scope, priorities and a working budget take shape before anything is drawn in detail." },
  { num: "03", name: "Design / Preconstruction", text: "Drawings, selections, pricing and scheduling come together so construction starts with fewer unknowns." },
  { num: "04", name: "Build", text: "Your project is built with regular updates, a clean site and clear next steps each week." },
  { num: "05", name: "Complete", text: "A final walkthrough, punch list and handover — and we stay reachable after move-in." },
];

export const why = [
  { num: "01", name: "Thoughtful Planning", text: "Most problems on a jobsite start on paper. We spend the time up front so decisions are made before they get expensive." },
  { num: "02", name: "Craftsmanship", text: "Clean reveals, straight lines, tight joints. The details you notice every day are the ones we care about most." },
  { num: "03", name: "Clear Communication", text: "You'll know what's happening this week, what's next, and what we need from you — without having to chase it." },
  { num: "04", name: "Local Knowledge", text: "We build across the Austin area and understand its soils, heat, neighborhoods and how homes here are used." },
];

export const faqs = [
  { q: "How much does a project typically cost?", a: "Every project is different, and cost depends on scope, size, site conditions and finish selections. We discuss budget ranges openly during the first conversation. [EDIT: add typical ranges if you wish to publish them]" },
  { q: "How long does a renovation take?", a: "Timelines depend on scope, design decisions and permitting. A working schedule is set during preconstruction. [EDIT: add typical durations]" },
  { q: "Do you provide design services?", a: "We offer a design-build approach and can also work with your architect or designer. [EDIT: confirm in-house vs. partner design]" },
  { q: "What areas do you serve?", a: `We build across the Austin metro, including ${areas.join(", ")}.` },
  { q: "How does the consultation process work?", a: "Start with the project inquiry form or a call. We'll talk through your goals, timing and budget, then schedule next steps. [EDIT: describe your consultation format]" },
  { q: "Do you handle permits?", a: "[EDIT: confirm how permitting is handled on your projects]" },
  { q: "How do you manage communication?", a: "Clear communication is central to how we work — you'll have a direct point of contact and regular updates. [EDIT: describe tools or cadence]" },
  { q: "What happens after an inquiry?", a: "We review your details and reach out to set up a first conversation. [EDIT: add your typical response time]" },
];

export const nav = [
  { to: "/projects", label: "Work" },
  { to: "/services", label: "Services" },
  { to: "/about", label: "About" },
  { to: "/process", label: "Process" },
  { to: "/service-areas", label: "Service Areas" },
  { to: "/contact", label: "Contact" },
] as const;

export function pageMeta(title: string, description: string) {
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  };
}
