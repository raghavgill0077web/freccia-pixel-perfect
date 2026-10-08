import { createFileRoute, Link } from "@tanstack/react-router";
import { areas, images, pageMeta, services } from "@/lib/site";
import { Container, Label, PageHero, Reveal } from "@/components/site/kit";
import { AreasList, FinalCta } from "@/components/site/sections";

export const Route = createFileRoute("/service-areas")({
  head: () => pageMeta("Service Areas — Austin, Lakeway, Westlake & More | Freccia Construction", "Freccia Construction builds and renovates homes in Austin, Lakeway, West Lake Hills, Rollingwood, Dripping Springs, Bee Cave, Leander, Cedar Park, Georgetown, Round Rock, Pflugerville and Hutto."),
  component: AreasPage,
});

function AreasPage() {
  return (
    <>
      <PageHero label="Service Areas" title="Building across Austin." intro="We work across the Austin metro, from the Hill Country west of town to the growing communities north and east." image={images.outdoor} />
      <section className="py-28 lg:py-40"><Container><AreasList large /></Container></section>
      <section className="border-t border-border py-24">
        <Container className="grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-4">
          {areas.map((a, i) => (
            <Reveal key={a} delay={(i % 4) * 60} className="bg-background p-8">
              <h2 className="font-display text-3xl">{a}, TX</h2>
              <p className="mt-3 text-sm text-muted-foreground">Custom homes, renovations, additions and outdoor living in {a}.</p>
            </Reveal>
          ))}
        </Container>
      </section>
      <section className="section-dark py-24">
        <Container>
          <Label>Services in every area</Label>
          <ul className="mt-10 grid gap-4 font-display text-2xl sm:grid-cols-2 lg:grid-cols-4">
            {services.map((s) => <li key={s.slug}><Link to="/services/$slug" params={{ slug: s.slug }} className="hover:text-accent">{s.keyword.replace(/^Austin /, "").replace(/^./, (c) => c.toUpperCase())} →</Link></li>)}
          </ul>
        </Container>
      </section>
      <FinalCta image={images.hero} />
    </>
  );
}
