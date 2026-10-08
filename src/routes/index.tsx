import { createFileRoute, Link } from "@tanstack/react-router";
import { business, images, pageMeta } from "@/lib/site";
import { Container, CtaLink, Edit, Label, Reveal, useInView } from "@/components/site/kit";
import { AreasList, FaqList, FinalCta, ProcessSteps, ProjectGrid, Reviews, SectionHead, ServicesList, WhyFreccia } from "@/components/site/sections";
import { faqs } from "@/lib/site";
import { useEffect, useState } from "react";

export const Route = createFileRoute("/")({
  head: () => pageMeta(
    "Freccia Construction — Austin Custom Home Builder & Remodeler",
    "Family-owned Austin-area residential builder. Custom homes, full renovations, kitchens, baths, additions, outdoor living and ADUs across the Austin metro.",
  ),
  component: Home,
});

function Home() {
  return (
    <>
      <Hero />
      <TrustStrip />
      <Intro />
      <section className="py-28 lg:py-40">
        <Container>
          <SectionHead label="Services" title="What we build.">
            Eight ways we help Austin homeowners — each delivered with the same planning and care. <Link to="/services" className="text-foreground underline decoration-accent underline-offset-4">All services</Link>
          </SectionHead>
          <div className="mt-16"><ServicesList /></div>
        </Container>
      </section>
      <section className="section-dark py-28 lg:py-40">
        <Container>
          <SectionHead label="Portfolio" title="Selected work.">Recent homes and renovations across Austin.</SectionHead>
          <div className="mt-20"><ProjectGrid limit={6} /></div>
          <div className="mt-20"><CtaLink to="/projects" variant="outline">View All Work</CtaLink></div>
        </Container>
      </section>
      <section className="py-28 lg:py-40">
        <Container>
          <SectionHead label="Why Freccia" title="Built on the basics, done well." />
          <div className="mt-16"><WhyFreccia /></div>
        </Container>
      </section>
      <section className="bg-secondary py-28 lg:py-40">
        <Container>
          <SectionHead label="Process" title="From idea to completion." />
          <div className="mt-20"><ProcessSteps /></div>
        </Container>
      </section>
      <About />
      <section className="py-28 lg:py-40"><Container><Reviews /></Container></section>
      <section className="section-dark py-28 lg:py-40">
        <Container>
          <Reveal><Label>Service Areas</Label><h2 className="display-lg mt-6">Building across Austin.</h2></Reveal>
          <div className="mt-16"><AreasList /></div>
        </Container>
      </section>
      <section className="py-28 lg:py-40">
        <Container className="grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-4"><Label>FAQ</Label><h2 className="display-md mt-6">Questions homeowners ask.</h2><Link to="/faq" className="eyebrow mt-8 inline-block border-b border-accent pb-1">All questions →</Link></Reveal>
          <div className="lg:col-span-8"><FaqList items={faqs.slice(0, 5)} /></div>
        </Container>
      </section>
      <FinalCta image={images.outdoor} />
    </>
  );
}

function Hero() {
  const lines = ["Your home.", "Built around", "your life."];
  return (
    <section className="section-dark relative flex min-h-[100svh] items-end overflow-hidden">
      <img src={images.hero} alt="Modern limestone and glass custom home with pool at sunset in the Austin area" width={1920} height={1088} fetchPriority="high" className="anim-hero absolute inset-0 h-full w-full object-cover" />
      <div className="hero-scrim absolute inset-0" />
      <Container className="relative pb-24 pt-40 lg:pb-28">
        <p className="eyebrow anim-fade text-foreground/80">Austin Metro <span className="mx-2 text-accent">•</span> Residential Construction</p>
        <h1 className="display-xl mt-8 uppercase">
          {lines.map((l, i) => (
            <span key={l} className="block overflow-hidden pb-1"><span className="anim-line block" style={{ animationDelay: `${250 + i * 140}ms` }}>{l}</span></span>
          ))}
        </h1>
        <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:items-end">
          <p className="anim-fade max-w-md text-lg text-foreground/85 lg:col-span-5" style={{ animationDelay: "800ms" }}>
            Custom homes, thoughtful renovations and beautifully executed additions across the Austin metro area.
          </p>
          <div className="anim-fade flex flex-col gap-4 sm:flex-row lg:col-span-7 lg:justify-end" style={{ animationDelay: "1000ms" }}>
            <CtaLink to="/contact" variant="bronze">Start a Residential Project</CtaLink>
            <CtaLink to="/projects" variant="outline">View Our Work</CtaLink>
          </div>
        </div>
      </Container>
      <div className="absolute bottom-8 right-8 hidden flex-col items-center gap-3 lg:flex" aria-hidden>
        <span className="eyebrow [writing-mode:vertical-rl]">Scroll</span>
        <span className="h-14 w-px bg-foreground/20"><span className="anim-scroll block h-full w-full bg-accent" /></span>
      </div>
      <p className="eyebrow absolute bottom-8 left-8 hidden text-foreground/60 lg:block">30.2672° N, 97.7431° W</p>
    </section>
  );
}

function Counter({ value, decimals = 0 }: { value: number; decimals?: number }) {
  const [ref, inView] = useInView<HTMLSpanElement>();
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const start = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / 1400);
      setN(value * (1 - Math.pow(1 - p, 3)));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, value]);
  return <span ref={ref}>{n.toFixed(decimals)}</span>;
}

function TrustStrip() {
  const s = business.stats;
  const items = [
    { k: "Austin Metro", v: "Local Builder" },
    { k: <Counter value={s.projects} />, v: "Residential Projects" },
    { k: <Counter value={s.rating} decimals={1} />, v: "Google Rating" },
    { k: <Counter value={s.reviews} />, v: "Google Reviews" },
    { k: <a href={business.phoneHref} className="hover:text-accent">{business.phoneDisplay}</a>, v: "Call / Text" },
  ];
  return (
    <section aria-label="At a glance" className="section-dark border-t border-border">
      <Container className="grid grid-cols-2 lg:grid-cols-5">
        {items.map((it, i) => (
          <div key={i} className="border-b border-r border-border px-2 py-8 last:col-span-2 lg:border-b-0 lg:px-6 lg:last:col-span-1 lg:last:border-r-0">
            <p className="font-display text-3xl lg:text-4xl">{it.k}</p>
            <p className="eyebrow mt-2 text-muted-foreground">{it.v}</p>
          </div>
        ))}
      </Container>
      <p className="sr-only">Figures are demo values and editable.</p>
    </section>
  );
}

function Intro() {
  return (
    <section className="py-28 lg:py-44">
      <Container className="grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Reveal><Label>The Freccia Approach</Label></Reveal>
          <Reveal delay={100}><h2 className="display-xl mt-8">Built with intention.</h2></Reveal>
        </div>
        <div className="space-y-6 text-lg text-muted-foreground lg:col-span-6 lg:col-start-7 lg:pt-20">
          <Reveal delay={150}><p className="text-2xl leading-snug text-foreground">A good home starts long before the first footing is poured — with careful planning, honest numbers and a builder who listens.</p></Reveal>
          <Reveal delay={250}><p>We're a family-owned residential builder in the Austin area. We keep our project load focused so every home gets real attention: from early decisions on layout and budget, to the craftsmanship in the finish work, to clear updates throughout construction.</p></Reveal>
          <Reveal delay={350}><p>The result is a process that feels personal and a house that feels considered.</p></Reveal>
          <Reveal delay={450} className="pt-4"><CtaLink to="/about" variant="text">About Freccia</CtaLink></Reveal>
        </div>
      </Container>
    </section>
  );
}

function About() {
  return (
    <section className="section-dark grain overflow-hidden py-28 lg:py-40">
      <Container className="grid gap-14 lg:grid-cols-12 lg:items-center">
        <Reveal img className="lg:col-span-6">
          <img src={images.detail} alt="White oak stair and steel handrail detail" loading="lazy" className="aspect-[4/5] w-full object-cover" />
          <p className="eyebrow mt-4 text-muted-foreground">Detail — stair & handrail · <Edit>replace with team/owner photo</Edit></p>
        </Reveal>
        <div className="lg:col-span-5 lg:col-start-8">
          <Reveal><Label>About</Label><h2 className="display-lg mt-6">A local builder. A personal approach.</h2></Reveal>
          <Reveal delay={150}><p className="mt-8 text-lg text-muted-foreground">Freccia is an Austin-area, family-owned residential builder. We believe in thoughtful planning, quality execution and straightforward communication — and in being the people you can call directly.</p></Reveal>
          <Reveal delay={250} className="mt-10"><CtaLink to="/about" variant="outline">Our Story</CtaLink></Reveal>
        </div>
      </Container>
    </section>
  );
}
