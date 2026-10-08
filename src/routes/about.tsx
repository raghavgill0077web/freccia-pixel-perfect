import { createFileRoute } from "@tanstack/react-router";
import { images, pageMeta } from "@/lib/site";
import { Container, Edit, Label, PageHero, Reveal } from "@/components/site/kit";
import { FinalCta, Reviews, SectionHead, WhyFreccia } from "@/components/site/sections";

export const Route = createFileRoute("/about")({
  head: () => pageMeta("About Freccia Construction — Family-Owned Austin Builder", "Meet Freccia Construction, a family-owned residential builder serving the Austin metro with careful planning, quality execution and clear communication."),
  component: AboutPage,
});

function AboutPage() {
  return (
    <>
      <PageHero label="About" title="A local builder. A personal approach." intro="Family-owned and focused on residential construction across the Austin metro." image={images.living} />
      <section className="py-28 lg:py-40">
        <Container className="grid gap-14 lg:grid-cols-12">
          <Reveal img className="lg:col-span-5">
            <div className="flex aspect-[4/5] items-center justify-center border border-dashed border-accent/60 bg-muted p-8 text-center">
              <p className="eyebrow text-muted-foreground">[EDIT: Owner / team photo]</p>
            </div>
          </Reveal>
          <div className="space-y-6 text-lg text-muted-foreground lg:col-span-6 lg:col-start-7">
            <Reveal><Label>Our Philosophy</Label></Reveal>
            <Reveal delay={100}><p className="font-display text-4xl leading-tight text-foreground">We build homes the way we'd want our own built: planned carefully, executed well, and explained clearly.</p></Reveal>
            <Reveal delay={200}><p>Freccia Construction is an Austin-area, family-owned residential builder focused on custom homes and residential construction. Our work spans new homes, full renovations, kitchens and baths, additions, outdoor living and ADUs.</p></Reveal>
            <Reveal delay={300}><p>Good projects come from good preparation. We invest time early — understanding the site, the scope and the budget — so that construction runs with fewer surprises and decisions are made with real information.</p></Reveal>
            <Reveal delay={400}><p>Our story, team and history: <Edit>[EDIT: add verified company history, founders and team]</Edit></p></Reveal>
          </div>
        </Container>
      </section>
      <section className="py-20 lg:py-28"><Container><SectionHead label="What guides us" title="Four commitments." /><div className="mt-16"><WhyFreccia /></div></Container></section>
      <section className="py-28 lg:py-40"><Container><Reviews /></Container></section>
      <FinalCta image={images.exterior} />
    </>
  );
}
