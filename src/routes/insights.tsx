import { createFileRoute } from "@tanstack/react-router";
import { images, pageMeta } from "@/lib/site";
import { Container, Edit, PageHero, Reveal } from "@/components/site/kit";
import { FinalCta } from "@/components/site/sections";

export const Route = createFileRoute("/insights")({
  head: () => pageMeta("Insights — Planning a Home Project in Austin | Freccia Construction", "Notes from Freccia Construction on planning custom homes, renovations, additions and ADUs in the Austin area."),
  component: InsightsPage,
});

const topics = [
  { t: "Planning a custom home in Austin", c: "Custom Homes", img: images.exterior },
  { t: "What to decide before a kitchen renovation", c: "Kitchens", img: images.kitchen },
  { t: "Is an ADU right for your lot?", c: "ADUs", img: images.adu },
];

function InsightsPage() {
  return (
    <>
      <PageHero label="Insights" title="Notes from the jobsite." intro="Practical guidance for Austin homeowners planning a build or renovation." />
      <section className="py-24 lg:py-36">
        <Container className="grid gap-12 md:grid-cols-3">
          {topics.map((x, i) => (
            <Reveal key={x.t} delay={i * 100}>
              <article>
                <img src={x.img} alt="" loading="lazy" className="aspect-[4/5] w-full object-cover" />
                <p className="eyebrow mt-5 text-accent">{x.c}</p>
                <h2 className="mt-3 font-display text-3xl">{x.t}</h2>
                <p className="mt-3 text-sm text-muted-foreground"><Edit>[EDIT: article coming soon]</Edit></p>
              </article>
            </Reveal>
          ))}
        </Container>
      </section>
      <FinalCta image={images.living} />
    </>
  );
}
