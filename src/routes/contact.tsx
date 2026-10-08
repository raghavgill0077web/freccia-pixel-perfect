import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { z } from "zod";
import { toast } from "sonner";
import { areas, business, pageMeta, services } from "@/lib/site";
import { cn } from "@/lib/utils";
import { Arrow, Container, Edit, Label, cta } from "@/components/site/kit";

export const Route = createFileRoute("/contact")({
  head: () => pageMeta("Start a Project — Contact Freccia Construction, Austin", "Tell us about your custom home, renovation or addition in the Austin metro. Call 512-551-8660 or send a project inquiry."),
  component: ContactPage,
});

const budgets = ["Under $100k", "$100k – $250k", "$250k – $500k", "$500k – $1M", "$1M+", "Not sure yet"];
const timelines = ["As soon as possible", "Within 3 months", "3–6 months", "6–12 months", "Just exploring"];

const contactSchema = z.object({
  firstName: z.string().trim().min(1, "Required").max(60),
  lastName: z.string().trim().min(1, "Required").max(60),
  email: z.string().trim().email("Enter a valid email").max(255),
  phone: z.string().trim().min(7, "Enter a valid phone").max(30),
});

type Data = { type: string; address: string; city: string; timeline: string; budget: string; details: string; firstName: string; lastName: string; email: string; phone: string };
const empty: Data = { type: "", address: "", city: "", timeline: "", budget: "", details: "", firstName: "", lastName: "", email: "", phone: "" };
const steps = ["Project Type", "Location", "Timeline & Budget", "Details", "Contact"];

function ContactPage() {
  const [step, setStep] = useState(0);
  const [d, setD] = useState<Data>(empty);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [done, setDone] = useState(false);
  const set = (k: keyof Data, v: string) => setD((x) => ({ ...x, [k]: v }));

  const canNext = [d.type, d.address && d.city, d.timeline && d.budget, d.details.trim().length >= 10, true][step];

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (step < 4) { if (canNext) setStep(step + 1); return; }
    const r = contactSchema.safeParse(d);
    if (!r.success) { setErrors(Object.fromEntries(r.error.issues.map((i) => [i.path[0], i.message]))); return; }
    setErrors({});
    setDone(true);
    toast.success("Project inquiry received");
  };

  return (
    <section className="section-dark grain min-h-screen pb-28 pt-36 lg:pt-48">
      <Container className="grid gap-16 lg:grid-cols-12">
        <aside className="lg:col-span-4">
          <Label>Start a Project</Label>
          <h1 className="display-lg mt-6">Tell us what you're planning.</h1>
          <p className="mt-6 text-muted-foreground">A few questions so we can come to the first conversation prepared.</p>
          <dl className="mt-12 space-y-6 border-t border-border pt-8">
            <div><dt className="eyebrow text-muted-foreground">Call / Text</dt><dd className="mt-2 font-display text-3xl"><a href={business.phoneHref} className="hover:text-accent">{business.phoneDisplay}</a></dd></div>
            <div><dt className="eyebrow text-muted-foreground">Email</dt><dd className="mt-2"><Edit>{business.email}</Edit></dd></div>
            <div><dt className="eyebrow text-muted-foreground">Office</dt><dd className="mt-2"><Edit>{business.address}</Edit></dd></div>
            <div><dt className="eyebrow text-muted-foreground">Hours</dt><dd className="mt-2"><Edit>{business.hours}</Edit></dd></div>
          </dl>
        </aside>

        <div className="lg:col-span-7 lg:col-start-6">
          {done ? (
            <div className="border border-border p-10 lg:p-16" role="status">
              <Label>Received</Label>
              <h2 className="display-md mt-6">Thank you, {d.firstName}.</h2>
              <p className="mt-6 text-lg text-muted-foreground">We'll review your {d.type.toLowerCase()} project in {d.city} and reach out to schedule a first conversation. <Edit>[EDIT: response time]</Edit></p>
              <p className="mt-6 text-sm text-muted-foreground">Note: inquiries aren't delivered anywhere yet — connect email or a database to receive them.</p>
            </div>
          ) : (
            <form onSubmit={submit} noValidate>
              <ol className="mb-12 grid grid-cols-5 gap-2" aria-label="Progress">
                {steps.map((s, i) => (
                  <li key={s}>
                    <div className={cn("h-px transition-colors duration-700", i <= step ? "bg-accent" : "bg-border")} />
                    <p className={cn("eyebrow mt-3 hidden text-[10px] md:block", i === step ? "text-foreground" : "text-muted-foreground")}>{`0${i + 1} ${s}`}</p>
                  </li>
                ))}
              </ol>
              <p className="eyebrow text-accent md:hidden">Step {step + 1} of 5 · {steps[step]}</p>

              <div key={step} className="anim-fade mt-4 min-h-[360px]">
                {step === 0 && (
                  <fieldset><legend className="display-md">What are you planning?</legend>
                    <div className="mt-10 grid gap-3 sm:grid-cols-2">
                      {services.map((s) => <Choice key={s.slug} label={s.name} active={d.type === s.name} onClick={() => set("type", s.name)} />)}
                    </div>
                  </fieldset>
                )}
                {step === 1 && (
                  <fieldset><legend className="display-md">Where is the project?</legend>
                    <div className="mt-10 space-y-8">
                      <Field label="Project Address" value={d.address} onChange={(v) => set("address", v)} autoComplete="street-address" />
                      <div><p className="eyebrow mb-4 text-muted-foreground">City</p>
                        <div className="flex flex-wrap gap-2">{[...areas, "Other"].map((a) => <Choice key={a} small label={a} active={d.city === a} onClick={() => set("city", a)} />)}</div>
                      </div>
                    </div>
                  </fieldset>
                )}
                {step === 2 && (
                  <fieldset><legend className="display-md">Timing and budget.</legend>
                    <p className="eyebrow mb-4 mt-10 text-muted-foreground">Desired Timeline</p>
                    <div className="flex flex-wrap gap-2">{timelines.map((t) => <Choice key={t} small label={t} active={d.timeline === t} onClick={() => set("timeline", t)} />)}</div>
                    <p className="eyebrow mb-4 mt-10 text-muted-foreground">Estimated Budget</p>
                    <div className="flex flex-wrap gap-2">{budgets.map((t) => <Choice key={t} small label={t} active={d.budget === t} onClick={() => set("budget", t)} />)}</div>
                  </fieldset>
                )}
                {step === 3 && (
                  <fieldset><legend className="display-md">Tell us about it.</legend>
                    <label className="mt-10 block"><span className="eyebrow text-muted-foreground">Project Details</span>
                      <textarea value={d.details} maxLength={2000} onChange={(e) => set("details", e.target.value)} rows={7} placeholder="Goals, rooms involved, style, anything we should know…" className="mt-3 w-full resize-none border-b border-input bg-transparent py-3 text-lg outline-none placeholder:text-muted-foreground/60 focus:border-accent" />
                    </label>
                    <p className="mt-2 text-xs text-muted-foreground">At least 10 characters.</p>
                  </fieldset>
                )}
                {step === 4 && (
                  <fieldset><legend className="display-md">How can we reach you?</legend>
                    <div className="mt-10 grid gap-8 sm:grid-cols-2">
                      <Field label="First Name" value={d.firstName} onChange={(v) => set("firstName", v)} error={errors["firstName"]} autoComplete="given-name" />
                      <Field label="Last Name" value={d.lastName} onChange={(v) => set("lastName", v)} error={errors["lastName"]} autoComplete="family-name" />
                      <Field label="Email" type="email" value={d.email} onChange={(v) => set("email", v)} error={errors["email"]} autoComplete="email" />
                      <Field label="Phone" type="tel" value={d.phone} onChange={(v) => set("phone", v)} error={errors["phone"]} autoComplete="tel" />
                    </div>
                  </fieldset>
                )}
              </div>

              <div className="mt-12 flex items-center justify-between gap-4 border-t border-border pt-8">
                <button type="button" onClick={() => setStep(Math.max(0, step - 1))} className={cn("eyebrow text-muted-foreground hover:text-foreground", step === 0 && "invisible")}>← Back</button>
                <button type="submit" disabled={!canNext} className={cn(cta({ variant: "bronze" }), "disabled:pointer-events-none disabled:opacity-40")}>
                  {step < 4 ? "Continue" : "Submit Project"} <Arrow />
                </button>
              </div>
            </form>
          )}
        </div>
      </Container>
    </section>
  );
}

function Choice({ label, active, onClick, small }: { label: string; active: boolean; onClick: () => void; small?: boolean }) {
  return (
    <button type="button" aria-pressed={active} onClick={onClick}
      className={cn("border text-left transition-all duration-500", small ? "eyebrow px-4 py-3" : "px-5 py-5 font-display text-2xl", active ? "border-accent bg-accent text-accent-foreground" : "border-border hover:border-foreground/60")}>
      {label}
    </button>
  );
}

function Field({ label, value, onChange, type = "text", error, autoComplete }: { label: string; value: string; onChange: (v: string) => void; type?: string; error?: string | undefined; autoComplete?: string }) {
  return (
    <label className="block">
      <span className="eyebrow text-muted-foreground">{label}</span>
      <input type={type} value={value} autoComplete={autoComplete} maxLength={255} onChange={(e) => onChange(e.target.value)} aria-invalid={!!error}
        className="mt-3 w-full border-b border-input bg-transparent py-3 text-lg outline-none focus:border-accent" />
      {error && <span className="mt-2 block text-sm text-destructive">{error}</span>}
    </label>
  );
}
