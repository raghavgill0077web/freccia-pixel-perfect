import { createFileRoute } from "@tanstack/react-router";
import { images, pageMeta, projects } from "@/lib/site";
import { Container, Label, PageHero, Reveal } from "@/components/site/kit";
import { BeforeAfter, FinalCta, ProjectGrid } from "@/components/site/sections";

export const Route = createFileRoute("/projects/")({
  head: () => pageMeta("Selected Work — Austin Custom Homes & Renovations | Freccia", "Explore custom homes, full renovations, additions and outdoor living projects built by Freccia Construction across Austin."),
  component: ProjectsPage,
});

function ProjectsPage() {
  const reno = projects.filter((p) => p.renovation);
  return (
    <>
      <PageHero label="Work" title="Selected work." intro="Custom homes, renovations and outdoor spaces across the Austin area." image={images.hero} />
      <section className="py-24 lg:py-32"><Container><ProjectGrid withFilters /></Container></section>
      <section className="section-dark py-28 lg:py-36">
        <Container>
          <Reveal><Label>Before / After</Label><h2 className="display-lg mt-6">Renovations, side by side.</h2></Reveal>
          <div className="mt-16 grid gap-16 lg:grid-cols-2">
            {reno.map((p) => <Reveal key={p.slug}><BeforeAfter after={p.cover} title={p.name} /><p className="font-display mt-4 text-2xl">{p.name}</p></Reveal>)}
          </div>
          <p className="eyebrow mt-10 text-muted-foreground">More examples — Avery Ranch, North Shoal Creek: [EDIT: add when real before/after photos are available]</p>
        </Container>
      </section>
      <FinalCta image={images.living} />
    </>
  );
}
