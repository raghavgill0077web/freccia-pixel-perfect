import { createFileRoute, Link } from "@tanstack/react-router";
import { images, pageMeta, services } from "@/lib/site";
import { Arrow, Container, PageHero, Reveal } from "@/components/site/kit";
import { FinalCta } from "@/components/site/sections";

export const Route = createFileRoute("/services/")({
  head: () => pageMeta("Residential Construction Services in Austin — Freccia Construction", "Custom homes, full home renovations, kitchen and bathroom remodeling, additions, outdoor living, ADUs and design-build across the Austin metro."),
  component: ServicesPage,
});

function ServicesPage() {
  return (
    <>
      <PageHero label="Services" title="What we build." intro="Residential construction across the Austin metro — from ground-up custom homes to focused renovations." image={images.kitchen} />
      <section className="py-28 lg:py-40">
        <Container className="grid gap-x-8 gap-y-20 md:grid-cols-2">
          {services.map((s, i) => (
            <Reveal key={s.slug} className={i % 2 ? "md:mt-32" : ""}>
              <Link to="/services/$slug" params={{ slug: s.slug }} className="group block">
                <div className="overflow-hidden"><img src={s.image} alt={s.name} loading="lazy" className="aspect-[4/3] w-full object-cover transition-transform duration-[1200ms] group-hover:scale-[1.04]" /></div>
                <div className="mt-6 grid grid-cols-[3rem_minmax(0,1fr)_auto] gap-4">
                  <span className="eyebrow pt-3 text-accent">{s.num}</span>
                  <div><h2 className="display-md">{s.name}</h2><p className="mt-3 text-muted-foreground">{s.description}</p></div>
                  <span className="pt-3 text-xl text-accent"><Arrow /></span>
                </div>
              </Link>
            </Reveal>
          ))}
        </Container>
      </section>
      <FinalCta image={images.outdoor} />
    </>
  );
}
