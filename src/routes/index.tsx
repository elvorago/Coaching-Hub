import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, CalendarCheck, CheckCircle2, GraduationCap, Users } from "lucide-react";
import heroImg from "@/assets/hero-classroom.jpg";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { Button } from "@/components/ui/button";
import { batches, institute, testimonials, toppers, inr } from "@/data/institute";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Aarambh Classes, Prayagraj — JEE, NEET & Board Coaching" },
      {
        name: "description",
        content:
          "Aarambh Classes, Prayagraj: small-batch JEE, NEET, board and foundation coaching since 2009. Batch timings, fees and admission enquiry.",
      },
      { property: "og:title", content: "Aarambh Classes, Prayagraj — JEE, NEET & Board Coaching" },
      {
        property: "og:description",
        content: "Small batches, 16 years in Shivkuti, Prayagraj. See batches, faculty and results.",
      },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <div className="min-h-screen bg-background font-sans">
      <SiteHeader />

      <section className="border-b border-border bg-secondary/40">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-14 md:grid-cols-2 md:py-20">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-accent-foreground">
              Admissions open · Session 2026–27
            </p>
            <h1 className="mt-5 font-display text-4xl font-semibold leading-[1.08] tracking-tight md:text-6xl">
              Prayagraj ke bachchon ke liye, ek serious classroom.
            </h1>
            <p className="mt-5 max-w-xl text-base text-muted-foreground md:text-lg">
              {institute.name} runs small batches for JEE, NEET, boards and Class 9–10 foundation
              from Shivkuti. Same teachers every year, daily doubt hour, and a fee receipt in your
              hand before you leave.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg" variant="hero">
                <Link to="/enquiry">
                  Book a free demo class <ArrowRight />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link to="/batches">See batches & fees</Link>
              </Button>
            </div>
            <dl className="mt-10 grid grid-cols-2 gap-6 sm:grid-cols-4">
              {institute.stats.map((s) => (
                <div key={s.label}>
                  <dt className="font-display text-2xl font-semibold">{s.value}</dt>
                  <dd className="mt-1 text-xs leading-snug text-muted-foreground">{s.label}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="relative">
            <img
              src={heroImg}
              alt="Students in a morning physics class at Aarambh Classes, Prayagraj"
              width={1600}
              height={1104}
              className="w-full rounded-xl border border-border object-cover shadow-[var(--shadow-soft)]"
            />
            <div className="absolute -bottom-6 left-6 hidden rounded-lg border border-border bg-card px-5 py-4 shadow-[var(--shadow-soft)] sm:block">
              <p className="text-xs uppercase tracking-widest text-muted-foreground">
                Today's 6:30 AM batch
              </p>
              <p className="mt-1 font-display text-lg font-semibold">Sankalp · Rotational Motion</p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16">
        <div className="grid gap-6 md:grid-cols-3">
          {[
            {
              icon: Users,
              title: "Batches capped at 60",
              text: "Every student is asked at least one question a week. Weak topics get a Sunday repeat class instead of a lecture.",
            },
            {
              icon: CalendarCheck,
              title: "Attendance SMS the same day",
              text: "If your child skips the 6:30 AM class, you know by 8 AM. No monthly surprises.",
            },
            {
              icon: GraduationCap,
              title: "Teachers who stay",
              text: "Five of our six faculty members have been with Aarambh for over seven years.",
            },
          ].map((f) => (
            <div key={f.title} className="rounded-xl border border-border bg-card p-6">
              <f.icon className="size-6 text-accent" />
              <h3 className="mt-4 font-display text-xl font-semibold">{f.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{f.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-16">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-3xl font-semibold tracking-tight">Running batches</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Fees are annual and payable in instalments. Sibling discount of 10% applies.
            </p>
          </div>
          <Link
            to="/batches"
            className="text-sm font-semibold text-accent-foreground underline decoration-accent decoration-2 underline-offset-4"
          >
            All batches
          </Link>
        </div>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {batches.slice(0, 3).map((b) => (
            <div
              key={b.id}
              className="flex flex-col rounded-xl border border-border bg-card p-6 shadow-[var(--shadow-soft)]"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent-foreground">
                {b.target}
              </p>
              <h3 className="mt-2 font-display text-xl font-semibold">{b.name}</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                {b.classes} · {b.timing}
              </p>
              <p className="mt-4 font-display text-2xl font-semibold">{inr(b.fee)}</p>
              <p className="text-xs text-muted-foreground">per year · {b.installments}</p>
              <p className="mt-4 text-sm text-muted-foreground">
                {b.seats - b.filled === 0
                  ? "Batch full — waiting list open"
                  : `${b.seats - b.filled} of ${b.seats} seats left`}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-y border-border bg-[image:var(--gradient-ink)] py-16 text-primary-foreground">
        <div className="mx-auto max-w-6xl px-5">
          <h2 className="font-display text-3xl font-semibold tracking-tight">
            2025 board: 38 JEE Advanced qualifiers, 21 NEET selections
          </h2>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {toppers.slice(0, 3).map((t) => (
              <div key={t.name} className="rounded-xl border border-primary-foreground/15 p-6">
                <p className="font-display text-lg font-semibold">{t.name}</p>
                <p className="mt-1 text-sm opacity-80">{t.result}</p>
                <p className="mt-4 text-sm opacity-90">"{t.quote}"</p>
              </div>
            ))}
          </div>
          <Button asChild variant="accent" className="mt-8">
            <Link to="/results">See full result board</Link>
          </Button>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16">
        <div className="grid gap-6 md:grid-cols-2">
          {testimonials.map((t) => (
            <figure key={t.name} className="rounded-xl border border-border bg-secondary/50 p-6">
              <blockquote className="font-display text-lg leading-relaxed">"{t.text}"</blockquote>
              <figcaption className="mt-4 text-sm text-muted-foreground">
                — {t.name}, {t.role}
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="mt-14 rounded-xl border border-border bg-card p-8 md:flex md:items-center md:justify-between">
          <div>
            <h2 className="font-display text-2xl font-semibold">
              Visit us before you decide anything
            </h2>
            <ul className="mt-3 space-y-1 text-sm text-muted-foreground">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="size-4 text-accent" /> Two free demo classes, no fee taken
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="size-4 text-accent" /> Meet the subject teacher, not a
                counsellor
              </li>
            </ul>
          </div>
          <Button asChild size="lg" variant="hero" className="mt-6 md:mt-0">
            <Link to="/enquiry">Fill the enquiry form</Link>
          </Button>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
