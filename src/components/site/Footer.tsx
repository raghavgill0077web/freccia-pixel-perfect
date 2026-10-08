import { Link } from "@tanstack/react-router";
import { areas, business, nav, services } from "@/lib/site";
import { Container, Edit } from "./kit";
import { Logo } from "./Header";

export function Footer() {
  return (
    <footer className="section-dark grain border-t border-border pb-24 pt-20 sm:pb-10">
      <Container>
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo />
            <p className="mt-6 max-w-sm text-muted-foreground">Family-owned residential builder serving the Austin metro — custom homes, renovations and additions.</p>
            <a href={business.phoneHref} className="mt-8 block font-display text-4xl transition-colors hover:text-accent">{business.phoneDisplay}</a>
            <p className="mt-3 text-sm text-muted-foreground"><Edit>{business.email}</Edit></p>
          </div>
          <FooterCol title="Studio">
            {nav.map((n) => <li key={n.to}><Link to={n.to} className="hover:text-accent">{n.label}</Link></li>)}
            <li><Link to="/faq" className="hover:text-accent">FAQ</Link></li>
            <li><Link to="/insights" className="hover:text-accent">Insights</Link></li>
          </FooterCol>
          <FooterCol title="Services">
            {services.map((s) => <li key={s.slug}><Link to="/services/$slug" params={{ slug: s.slug }} className="hover:text-accent">{s.name}</Link></li>)}
          </FooterCol>
          <FooterCol title="Service Areas">
            {areas.map((a) => <li key={a}><Link to="/service-areas" className="hover:text-accent">{a}, TX</Link></li>)}
          </FooterCol>
        </div>
        <div className="mt-20 flex flex-col gap-4 border-t border-border pt-8 text-xs text-muted-foreground md:flex-row md:justify-between">
          <p>© {new Date().getFullYear()} Freccia Construction · {business.region} · <Edit>{business.license}</Edit></p>
          <p className="flex gap-6"><span>Privacy <Edit>EDIT</Edit></span><span>Terms <Edit>EDIT</Edit></span><span>Social <Edit>EDIT</Edit></span></p>
        </div>
      </Container>
    </footer>
  );
}

function FooterCol({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="lg:col-span-2 [&:last-child]:lg:col-span-4">
      <p className="eyebrow text-accent">{title}</p>
      <ul className="mt-6 space-y-3 text-sm text-foreground/80">{children}</ul>
    </div>
  );
}
