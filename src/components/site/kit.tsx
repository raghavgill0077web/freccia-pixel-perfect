import { Link, type LinkProps } from "@tanstack/react-router";
import { cva, type VariantProps } from "class-variance-authority";
import { useEffect, useRef, useState, type ReactNode, type ElementType } from "react";
import { cn } from "@/lib/utils";

export const cta = cva(
  "group inline-flex items-center justify-center gap-3 eyebrow transition-all duration-500 ease-[var(--ease-editorial)] hover:-translate-y-0.5 focus-visible:outline-2 min-h-12 px-7",
  {
    variants: {
      variant: {
        solid: "bg-primary text-primary-foreground hover:bg-accent hover:text-accent-foreground",
        bronze: "bg-accent text-accent-foreground hover:brightness-110",
        outline: "border border-foreground/40 text-foreground hover:border-foreground hover:bg-foreground hover:text-background",
        text: "px-0 min-h-0 text-foreground border-b border-foreground/30 pb-1 hover:border-accent hover:translate-y-0",
      },
    },
    defaultVariants: { variant: "solid" },
  },
);

export function Arrow() {
  return <span aria-hidden className="inline-block transition-transform duration-500 group-hover:translate-x-1">→</span>;
}

type CtaLinkProps = LinkProps & VariantProps<typeof cta> & { className?: string; children: ReactNode; arrow?: boolean };
export function CtaLink({ variant, className, children, arrow = true, ...props }: CtaLinkProps) {
  return (
    <Link {...props} className={cn(cta({ variant }), className)}>
      {children}
      {arrow && <Arrow />}
    </Link>
  );
}

export function useInView<T extends Element>(threshold = 0.15) {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e?.isIntersecting) { setInView(true); io.disconnect(); } }, { threshold });
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return [ref, inView] as const;
}

export function Reveal({ as: Tag = "div", className, children, delay = 0, img = false }: { as?: ElementType; className?: string | undefined; children: ReactNode; delay?: number; img?: boolean }) {
  const [ref, inView] = useInView<HTMLDivElement>();
  return (
    <Tag ref={ref} className={cn(img ? "reveal-img" : "reveal", inView && "is-in", className)} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </Tag>
  );
}

export function Label({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p className={cn("eyebrow flex items-center gap-3 text-muted-foreground", className)}>
      <span aria-hidden className="h-px w-8 bg-accent" />
      {children}
    </p>
  );
}

export function Edit({ children }: { children: ReactNode }) {
  return <span className="border border-dashed border-accent/60 px-1.5 py-0.5 text-[0.85em] text-accent">{children}</span>;
}

export function Container({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12", className)}>{children}</div>;
}

export function PageHero({ label, title, intro, image }: { label: string; title: ReactNode; intro?: ReactNode; image?: string }) {
  return (
    <section className="section-dark grain relative overflow-hidden pt-40 pb-20 lg:pt-52 lg:pb-28">
      {image && (
        <>
          <img src={image} alt="" className="anim-hero absolute inset-0 h-full w-full object-cover opacity-45" />
          <div className="hero-scrim absolute inset-0" />
        </>
      )}
      <Container className="relative">
        <Label className="anim-fade">{label}</Label>
        <h1 className="display-lg mt-8 max-w-5xl anim-fade" style={{ animationDelay: "120ms" }}>{title}</h1>
        {intro && <p className="mt-8 max-w-2xl text-lg text-muted-foreground anim-fade" style={{ animationDelay: "260ms" }}>{intro}</p>}
      </Container>
    </section>
  );
}
