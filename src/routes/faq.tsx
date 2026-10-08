import { createFileRoute } from "@tanstack/react-router";
import { faqs, images, pageMeta } from "@/lib/site";
import { Container, PageHero } from "@/components/site/kit";
import { FaqList, FinalCta } from "@/components/site/sections";

export const Route = createFileRoute("/faq")({
  head: () => ({
    ...pageMeta("FAQ — Building & Remodeling in Austin | Freccia Construction", "Answers to common questions about cost, timelines, design services, permits, communication and service areas for Freccia Construction projects."),
    scripts: [{ type: "application/ld+json", children: JSON.stringify({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }) }],
  }),
  component: () => (
    <>
      <PageHero label="FAQ" title="Questions homeowners ask." />
      <section className="py-24 lg:py-36"><Container className="max-w-5xl"><FaqList /></Container></section>
      <FinalCta image={images.bathroom} />
    </>
  ),
});
