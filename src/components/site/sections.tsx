import { Link } from "@tanstack/react-router";
import { useRef, useState } from "react";
import { areas, business, faqs, filters, process, projects, services, why, type Project } from "@/lib/site";
import { cn } from "@/lib/utils";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Arrow, Container, CtaLink, Edit, Label, Reveal, useInView } from "./kit";

export function SectionHead({ label, title, children, className }: { label: string; title: React.ReactNode; children?: React.ReactNode; className?: string }) {
  return (
    <div className={cn("grid gap-8 lg:grid-cols-12 lg:items-end", className)}>
      <Reveal className="lg:col-span-7"><Label>{label}</Label><h2 className="display-lg mt-6">{title}</h2></Reveal>
      {children && <Reveal delay={150} className="text-muted-foreground lg:col-span-4 lg:col-start-9">{children}</Reveal>}
    </div>
  );
}

export function ServicesList() {
  return (
    <ul className="border-t border-border">
      {services.map((s, i) => (
        <Reveal as="li" key={s.slug} delay={i * 40}>
          <Link to="/services/$slug" params={{ slug: s.slug }} className="group grid grid-cols-[3rem_minmax(0,1fr)_auto] items-center gap-4 border-b border-border py-7 lg:grid-cols-[5rem_minmax(0,1.1fr)_minmax(0,1fr)_10rem_3rem] lg:gap-8 lg:py-9">
            <span className="eyebrow text-accent">{s.num}</span>
            <h3 className="display-md transition-transform duration-700 group-hover:translate-x-2">{s.name}</h3>
            <p className="hidden text-muted-foreground lg:block">{s.description}</p>
            <div className="hidden h-24 overflow-hidden lg:block">
              <img src={s.image} alt="" loading="lazy" className="h-full w-full scale-110 object-cover opacity-0 transition-all duration-700 group-hover:scale-100 group-hover:opacity-100" />
            </div>
            <span className="text-2xl text-accent"><Arrow /></span>
          </Link>
        </Reveal>
      ))}
    </ul>
  );
}

export function ProjectCard({ p, className, imgClass }: { p: Project; className?: string | undefined; imgClass?: string | undefined }) {
  return (
    <Link to="/projects/$slug" params={{ slug: p.slug }} className={cn("group block", className)}>
      <div className="relative overflow-hidden bg-charcoal">
        <img src={p.cover} alt={`${p.name} — ${p.location}`} loading="lazy" className={cn("w-full object-cover transition-transform duration-[1200ms] ease-[var(--ease-editorial)] group-hover:scale-[1.04]", imgClass)} />
        <div className="card-scrim absolute inset-0 opacity-0 transition-opacity duration-700 group-hover:opacity-100" />
        <span className="eyebrow section-dark absolute bottom-5 left-5 translate-y-3 bg-transparent opacity-0 transition-all duration-700 group-hover:translate-y-0 group-hover:opacity-100">View Project →</span>
      </div>
      <div className="mt-5 flex items-start justify-between gap-4">
        <div className="min-w-0">
          <h3 className="font-display text-2xl lg:text-3xl">{p.name}</h3>
          <p className="eyebrow mt-2 text-muted-foreground">{p.type} · {p.location}</p>
        </div>
        <span className="mt-2 shrink-0 text-xl text-accent"><Arrow /></span>
      </div>
    </Link>
  );
}

const layout = [
  "lg:col-span-7", "lg:col-span-4 lg:col-start-9 lg:mt-40", "lg:col-span-5 lg:col-start-2",
  "lg:col-span-6 lg:col-start-7 lg:mt-24", "lg:col-span-12", "lg:col-span-5 lg:col-start-4",
];
const ratios = ["aspect-[4/3]", "aspect-[4/5]", "aspect-[4/5]", "aspect-[4/3]", "aspect-[21/9]", "aspect-[4/5]"];

export function ProjectGrid({ limit, withFilters = false }: { limit?: number; withFilters?: boolean }) {
  const [f, setF] = useState<(typeof filters)[number]["id"]>("all");
  const list = projects.filter((p) => f === "all" || p.categories.includes(f)).slice(0, limit);
  return (
    <>
      {withFilters && (
        <div role="tablist" aria-label="Filter projects" className="mb-14 flex gap-2 overflow-x-auto pb-2">
          {filters.map((x) => (
            <button key={x.id} role="tab" aria-selected={f === x.id} onClick={() => setF(x.id)}
              className={cn("eyebrow shrink-0 border px-4 py-3 transition-colors duration-500", f === x.id ? "border-foreground bg-foreground text-background" : "border-border text-muted-foreground hover:text-foreground")}>
              {x.label}
            </button>
          ))}
        </div>
      )}
      <div key={f} className="grid gap-x-8 gap-y-16 lg:grid-cols-12 lg:gap-y-24">
        {list.map((p, i) => (
          <Reveal key={p.slug} className={layout[i % layout.length]}>
            <ProjectCard p={p} imgClass={ratios[i % ratios.length]} />
          </Reveal>
        ))}
        {list.length === 0 && <p className="text-muted-foreground lg:col-span-12">No projects in this category yet. <Edit>Add projects</Edit></p>}
      </div>
    </>
  );
}

export function WhyFreccia() {
  return (
    <div className="grid gap-px border-y border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
      {why.map((w, i) => (
        <Reveal key={w.num} delay={i * 100} className="bg-background p-8 lg:p-10">
          <span className="eyebrow text-accent">{w.num}</span>
          <h3 className="mt-10 font-display text-3xl">{w.name}</h3>
          <p className="mt-4 text-muted-foreground">{w.text}</p>
        </Reveal>
      ))}
    </div>
  );
}

export function ProcessSteps() {
  const [ref, inView] = useInView<HTMLDivElement>(0.3);
  return (
    <div ref={ref} className="relative">
      <div aria-hidden className="absolute left-[7px] top-2 bottom-2 w-px bg-border lg:left-0 lg:right-0 lg:top-[7px] lg:bottom-auto lg:h-px lg:w-auto">
        <div className={cn("h-full w-full origin-top bg-accent transition-transform duration-[2000ms] ease-[var(--ease-editorial)] lg:origin-left", inView ? "scale-100" : "scale-y-0 lg:scale-y-100 lg:scale-x-0")} />
      </div>
      <ol className="grid gap-12 lg:grid-cols-5 lg:gap-8">
        {process.map((s, i) => (
          <li key={s.num} className={cn("reveal relative pl-10 lg:pl-0 lg:pt-12", inView && "is-in")} style={{ transitionDelay: `${300 + i * 250}ms` }}>
            <span aria-hidden className="absolute left-0 top-1 h-[15px] w-[15px] rounded-full border border-accent bg-background lg:top-0" />
            <span className="eyebrow text-accent">{s.num}</span>
            <h3 className="mt-3 font-display text-3xl">{s.name}</h3>
            <p className="mt-3 text-muted-foreground">{s.text}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}

export function Reviews() {
  return (
    <div className="grid gap-12 lg:grid-cols-12">
      <Reveal className="lg:col-span-5">
        <Label>Client Experience</Label>
        <p className="mt-8 font-display text-[120px] leading-none lg:text-[160px]">{business.stats.rating}</p>
        <p className="eyebrow mt-4 text-muted-foreground">Google rating · {business.stats.reviews} reviews <Edit>demo — edit</Edit></p>
        {business.reviewsUrl
          ? <a href={business.reviewsUrl} className="eyebrow mt-8 inline-block border-b border-accent pb-1">Read more reviews →</a>
          : <p className="eyebrow mt-8">Read more reviews → <Edit>add verified URL</Edit></p>}
      </Reveal>
      <div className="grid gap-px bg-border lg:col-span-7">
        {[1, 2].map((n) => (
          <Reveal key={n} delay={n * 120} className="bg-background py-10 lg:pl-12">
            <p className="font-display text-3xl leading-snug text-muted-foreground">“[EDIT: Paste a short, verified client review here.]”</p>
            <p className="eyebrow mt-6 text-muted-foreground">[EDIT: Client name] · [EDIT: Project] · [EDIT: Location]</p>
          </Reveal>
        ))}
      </div>
    </div>
  );
}

export function AreasList({ large = false }: { large?: boolean }) {
  return (
    <ul className={cn("flex flex-wrap gap-x-6 gap-y-2 font-display", large ? "text-4xl lg:text-7xl" : "text-3xl lg:text-5xl")}>
      {areas.map((a, i) => (
        <Reveal as="li" key={a} delay={i * 40} className="flex items-baseline gap-6">
          <Link to="/service-areas" className="transition-colors hover:text-accent">{a}</Link>
          {i < areas.length - 1 && <span aria-hidden className="text-accent text-xl">·</span>}
        </Reveal>
      ))}
    </ul>
  );
}

export function FaqList({ items = faqs }: { items?: typeof faqs }) {
  return (
    <Accordion type="single" collapsible className="border-t border-border">
      {items.map((f, i) => (
        <AccordionItem key={f.q} value={`f${i}`} className="border-b border-border">
          <AccordionTrigger className="py-7 text-left font-display text-2xl font-normal hover:no-underline lg:text-3xl">{f.q}</AccordionTrigger>
          <AccordionContent className="max-w-3xl pb-8 text-base text-muted-foreground">{f.a}</AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}

export function FinalCta({ image }: { image?: string }) {
  return (
    <section className="section-dark grain relative overflow-hidden py-32 lg:py-48">
      {image && <><img src={image} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-35" /><div className="hero-scrim absolute inset-0" /></>}
      <Container className="relative">
        <Reveal><Label>Next Step</Label></Reveal>
        <Reveal delay={100}><h2 className="display-xl mt-8 max-w-5xl">Have a project in mind?</h2></Reveal>
        <Reveal delay={200}><p className="mt-8 max-w-xl text-lg text-muted-foreground">Tell us what you're planning. We'll start the conversation.</p></Reveal>
        <Reveal delay={300} className="mt-12 flex flex-col gap-4 sm:flex-row">
          <CtaLink to="/contact" variant="bronze">Start a Residential Project</CtaLink>
          <a href={business.phoneHref} className="group eyebrow inline-flex min-h-12 items-center justify-center gap-3 border border-foreground/40 px-7 transition-all hover:-translate-y-0.5 hover:bg-foreground hover:text-background">Call {business.phoneDisplay}</a>
        </Reveal>
      </Container>
    </section>
  );
}

export function BeforeAfter({ after, title }: { after: string; title: string }) {
  const [pos, setPos] = useState(50);
  const box = useRef<HTMLDivElement>(null);
  const move = (x: number) => {
    const r = box.current?.getBoundingClientRect();
    if (r) setPos(Math.min(100, Math.max(0, ((x - r.left) / r.width) * 100)));
  };
  return (
    <div>
      <div ref={box} className="relative aspect-[16/10] select-none overflow-hidden bg-charcoal touch-none"
        onPointerDown={(e) => { (e.target as Element).setPointerCapture?.(e.pointerId); move(e.clientX); }}
        onPointerMove={(e) => e.buttons && move(e.clientX)}>
        <img src={after} alt={`${title} — after`} loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
        <div className="section-dark absolute inset-0 flex items-center justify-center bg-charcoal" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
          <p className="eyebrow max-w-[40%] text-center text-muted-foreground" style={{ marginRight: `${100 - pos}%` }}>[EDIT: Before photo — add real image]</p>
        </div>
        <div className="absolute inset-y-0 w-px bg-ivory" style={{ left: `${pos}%` }}>
          <span className="eyebrow section-dark absolute top-1/2 -translate-x-1/2 -translate-y-1/2 border border-border px-3 py-2">⟷</span>
        </div>
        <span className="eyebrow section-dark absolute left-4 top-4 bg-transparent">Before</span>
        <span className="eyebrow section-dark absolute right-4 top-4 bg-transparent">After</span>
      </div>
      <label className="mt-4 block">
        <span className="sr-only">Before / after comparison position</span>
        <input type="range" min={0} max={100} value={pos} onChange={(e) => setPos(+e.target.value)} className="w-full accent-[var(--bronze)]" />
      </label>
    </div>
  );
}
