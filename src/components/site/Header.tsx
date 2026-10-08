import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { business, nav } from "@/lib/site";
import { cn } from "@/lib/utils";
import { Arrow, CtaLink } from "./kit";

export function Logo() {
  return (
    <Link to="/" className="flex flex-col leading-none" aria-label="Freccia Construction — home">
      <span className="font-display text-2xl tracking-[0.18em]">FRECCIA</span>
      <span className="mt-1 text-[9px] font-semibold tracking-[0.42em] text-muted-foreground">CONSTRUCTION</span>
    </Link>
  );
}

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const path = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => setOpen(false), [path]);
  useEffect(() => { document.body.style.overflow = open ? "hidden" : ""; }, [open]);

  return (
    <header className={cn("section-dark fixed inset-x-0 top-0 z-50 transition-all duration-500", scrolled || open ? "bg-ink/85 backdrop-blur-md border-b border-border" : "bg-transparent")}>
      <div className="mx-auto flex h-20 max-w-[1440px] items-center justify-between gap-6 px-5 sm:px-8 lg:px-12">
        <Logo />
        <nav aria-label="Primary" className="hidden items-center gap-8 xl:flex">
          {nav.map((n) => (
            <Link key={n.to} to={n.to} className="eyebrow text-foreground/75 transition-colors hover:text-foreground" activeProps={{ className: "!text-accent" }}>
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-4">
          <CtaLink to="/contact" variant="bronze" className="hidden min-h-11 px-5 sm:inline-flex">Start a Project</CtaLink>
          <button
            className="flex h-11 w-11 flex-col items-center justify-center gap-1.5 xl:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
          >
            <span className={cn("h-px w-7 bg-foreground transition-transform duration-500", open && "translate-y-[3.5px] rotate-45")} />
            <span className={cn("h-px w-7 bg-foreground transition-transform duration-500", open && "-translate-y-[3.5px] -rotate-45")} />
          </button>
        </div>
      </div>

      <div className={cn("fixed inset-x-0 bottom-0 top-20 overflow-y-auto bg-ink transition-all duration-700 xl:hidden", open ? "opacity-100" : "pointer-events-none opacity-0")}>
        <nav aria-label="Mobile" className="flex flex-col px-6 py-8">
          {nav.map((n, i) => (
            <Link key={n.to} to={n.to} className="group flex items-baseline justify-between border-b border-border py-5 font-display text-4xl" style={{ transitionDelay: `${i * 40}ms` }}>
              {n.label}<span className="text-base text-accent"><Arrow /></span>
            </Link>
          ))}
          <div className="mt-10 grid gap-3">
            <CtaLink to="/contact" variant="bronze">Start a Project</CtaLink>
            <a href={business.phoneHref} className="eyebrow flex min-h-12 items-center justify-center border border-border">Call {business.phoneDisplay}</a>
          </div>
        </nav>
      </div>
    </header>
  );
}

export function MobileBar() {
  return (
    <div className="section-dark fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 border-t border-border sm:hidden">
      <a href={business.phoneHref} className="eyebrow flex min-h-14 items-center justify-center">Call</a>
      <Link to="/contact" className="eyebrow flex min-h-14 items-center justify-center bg-accent text-accent-foreground">Start Project →</Link>
    </div>
  );
}
