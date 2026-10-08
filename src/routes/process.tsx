import { createFileRoute } from "@tanstack/react-router";
import { images, pageMeta, process } from "@/lib/site";
import { Container, Label, PageHero, Reveal } from "@/components/site/kit";
import { FinalCta, ProcessSteps } from "@/components/site/sections";

export const Route = createFileRoute("/process")({
  head: () => pageMeta("Our Building Process — Freccia Construction, Austin", "How Freccia Construction takes Austin homes from first conversation to final walkthrough: discover, plan, design and preconstruction, build, complete."),
  component: ProcessPage,
});

function ProcessPage() {
  return (
    <>
      <PageHero label="Process" title="From idea to completion." intro="Five clear stages, so you always know where your project stands and what comes next." image={images.detail} />
      <section className="py-28 lg:py-40"><Container><ProcessSteps /></Container></section>
      <section className="border-t border-border py-20 lg:py-28">
        <Container className="space-y-0">
          {process.map((s, i) => (
            <Reveal key={s.num} className="grid gap-6 border-b border-border py-12 lg:grid-cols-12">
              <p className="eyebrow text-accent lg:col-span-2">Stage {s.num}</p>
              <h2 className="display-md lg:col-span-4">{s.name}</h2>
              <p className="text-lg text-muted-foreground lg:col-span-5 lg:col-start-8">{s.text}{i === 2 && " Permitting and approvals are coordinated as part of this stage where applicable. [EDIT: confirm]"}</p>
            </Reveal>
          ))}
          <Reveal className="pt-10"><Label>Typical timelines: [EDIT: add verified durations]</Label></Reveal>
        </Container>
      </section>
      <FinalCta image={images.kitchen} />
    </>
  );
}
