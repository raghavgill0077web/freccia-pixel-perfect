import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { pageMeta, projects, type Project } from "@/lib/site";
import { Container, Edit, Label, Reveal } from "@/components/site/kit";
import { BeforeAfter, FinalCta, ProjectCard } from "@/components/site/sections";

export const Route = createFileRoute("/projects/$slug")({
  loader: ({ params }) => {
    const project = projects.find((p) => p.slug === params.slug);
    if (!project) throw notFound();
    return { project };
  },
  head: ({ loaderData }) => {
    if (!loaderData) return { meta: [{ title: "Project not found" }, { name: "robots", content: "noindex" }] };
    const p = loaderData.project;
    return pageMeta(`${p.name} — ${p.location} | Freccia Construction`, `${p.type} by Freccia Construction in ${p.location}. View the project brief, approach and photo gallery.`);
  },
  notFoundComponent: () => <div className="py-60 text-center"><h1 className="display-md">Project not found</h1><Link to="/projects" className="eyebrow mt-6 inline-block underline">All work</Link></div>,
  component: ProjectPage,
});

function ProjectPage() {
  const { project: p } = Route.useLoaderData();
  const [a, b, c, d] = p.gallery as [Project["gallery"][number], Project["gallery"][number], Project["gallery"][number], Project["gallery"][number]];
  const next = projects[(projects.findIndex((x) => x.slug === p.slug) + 1) % projects.length]!;
  return (
    <>
      <section className="section-dark relative flex min-h-[90svh] items-end overflow-hidden">
        <img src={p.cover} alt={p.name} className="anim-hero absolute inset-0 h-full w-full object-cover" />
        <div className="hero-scrim absolute inset-0" />
        <Container className="relative pb-16 pt-40">
          <Link to="/projects" className="eyebrow anim-fade text-foreground/70 hover:text-foreground">← All Work</Link>
          <h1 className="display-xl anim-fade mt-6 max-w-5xl" style={{ animationDelay: "150ms" }}>{p.name}</h1>
          <dl className="anim-fade mt-10 grid max-w-2xl grid-cols-2 gap-6 border-t border-border pt-6" style={{ animationDelay: "300ms" }}>
            <div><dt className="eyebrow text-muted-foreground">Location</dt><dd className="mt-2">{p.location}</dd></div>
            <div><dt className="eyebrow text-muted-foreground">Type</dt><dd className="mt-2">{p.type}</dd></div>
          </dl>
        </Container>
      </section>

      <section className="py-24 lg:py-36">
        <Container className="grid gap-px bg-border lg:grid-cols-3">
          {[["The Brief", "What the homeowners wanted to achieve."], ["The Approach", "How the project was planned and built."], ["The Result", "How the finished home lives today."]].map(([t, h], i) => (
            <Reveal key={t} delay={i * 100} className="bg-background p-8 lg:p-12">
              <Label>{`0${i + 1}`}</Label>
              <h2 className="display-md mt-6">{t}</h2>
              <p className="mt-4 text-muted-foreground">{h} <Edit>[EDIT: add verified project details]</Edit></p>
            </Reveal>
          ))}
        </Container>
      </section>

      <section className="pb-24 lg:pb-36">
        <Container className="space-y-6 lg:space-y-10">
          <Figure src={a.src} caption={a.caption} className="aspect-[21/10]" />
          <div className="grid gap-6 md:grid-cols-2 lg:gap-10">
            <Figure src={b.src} caption={b.caption} className="aspect-[4/5]" />
            <Figure src={c.src} caption={c.caption} className="aspect-[4/5] md:mt-24" />
          </div>
          <div className="grid gap-6 lg:grid-cols-12">
            <Figure src={d.src} caption={d.caption} className="aspect-[16/10]" wrap="lg:col-span-8" />
            <Reveal className="lg:col-span-3 lg:col-start-10 lg:self-end"><p className="eyebrow text-muted-foreground">Photography: <Edit>replace with authentic project photos</Edit></p></Reveal>
          </div>
        </Container>
      </section>

      {p.renovation && (
        <section className="section-dark py-24 lg:py-32">
          <Container><Label>Before / After</Label><div className="mt-12 max-w-5xl"><BeforeAfter after={p.cover} title={p.name} /></div></Container>
        </section>
      )}

      <section className="py-24">
        <Container className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-4"><Label>Next Project</Label></div>
          <div className="lg:col-span-8"><ProjectCard p={next} imgClass="aspect-[21/9]" /></div>
        </Container>
      </section>
      <FinalCta image={p.cover} />
    </>
  );
}

function Figure({ src, caption, className, wrap }: { src: string; caption: string; className?: string; wrap?: string | undefined }) {
  return (
    <Reveal img className={wrap}>
      <figure>
        <img src={src} alt={caption} loading="lazy" className={`w-full object-cover ${className ?? ""}`} />
        <figcaption className="eyebrow mt-3 flex justify-between text-muted-foreground"><span>{caption}</span></figcaption>
      </figure>
    </Reveal>
  );
}
