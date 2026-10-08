import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { areas, pageMeta, projects, services } from "@/lib/site";
import { Container, CtaLink, Label, PageHero, Reveal } from "@/components/site/kit";
import { FinalCta, ProjectCard } from "@/components/site/sections";

export const Route = createFileRoute("/services/$slug")({
  loader: ({ params }) => {
    const service = services.find((s) => s.slug === params.slug);
    if (!service) throw notFound();
    return { service };
  },
  head: ({ loaderData }) => {
    if (!loaderData) return { meta: [{ title: "Service not found" }, { name: "robots", content: "noindex" }] };
    const s = loaderData.service;
    return pageMeta(`${s.name} in Austin, TX — Freccia Construction`, `${s.description} ${s.keyword.replace(/^./, (c) => c.toUpperCase())} serving ${areas.slice(0, 5).join(", ")} and more.`);
  },
  notFoundComponent: () => <div className="py-60 text-center"><h1 className="display-md">Service not found</h1><Link to="/services" className="eyebrow mt-6 inline-block underline">All services</Link></div>,
  component: ServicePage,
});

function ServicePage() {
  const { service: s } = Route.useLoaderData();
  const others = services.filter((x) => x.slug !== s.slug).slice(0, 4);
  const related = projects.slice(0, 2);
  return (
    <>
      <PageHero label={`Service ${s.num} · Austin, TX`} title={s.name} intro={s.description} image={s.image} />
      <section className="py-28 lg:py-40">
        <Container className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Reveal><Label>Scope</Label><h2 className="display-md mt-6">What's included.</h2></Reveal>
            <Reveal delay={100}><p className="mt-6 text-lg text-muted-foreground">As a residential builder serving the Austin metro, we approach every {s.short.toLowerCase()} project with the same planning, craftsmanship and communication.</p></Reveal>
            <Reveal delay={200} className="mt-10"><CtaLink to="/contact">Start a Project</CtaLink></Reveal>
          </div>
          <ul className="border-t border-border lg:col-span-6 lg:col-start-7">
            {s.points.map((p, i) => (
              <Reveal as="li" key={p} delay={i * 80} className="flex gap-6 border-b border-border py-6 text-lg">
                <span className="eyebrow pt-1.5 text-accent">0{i + 1}</span>{p}
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>
      <section className="section-dark py-28 lg:py-36">
        <Container>
          <Reveal><Label>Related Work</Label></Reveal>
          <div className="mt-14 grid gap-12 md:grid-cols-2">{related.map((p) => <ProjectCard key={p.slug} p={p} imgClass="aspect-[4/3]" />)}</div>
        </Container>
      </section>
      <section className="py-24">
        <Container className="grid gap-12 lg:grid-cols-2">
          <div><Label>Other Services</Label>
            <ul className="mt-8 space-y-3 font-display text-3xl">{others.map((o) => <li key={o.slug}><Link to="/services/$slug" params={{ slug: o.slug }} className="hover:text-accent">{o.name} →</Link></li>)}</ul>
          </div>
          <div><Label>Where we work</Label>
            <p className="mt-8 text-lg text-muted-foreground">{s.name} across {areas.join(", ")}. <Link to="/service-areas" className="text-foreground underline decoration-accent underline-offset-4">See service areas</Link></p>
          </div>
        </Container>
      </section>
      <FinalCta image={s.image} />
    </>
  );
}
