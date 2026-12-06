import { createFileRoute, Link } from "@tanstack/react-router";
import { Clock, Users } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { PageHero } from "@/components/page-hero";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { batches, inr } from "@/data/institute";

export const Route = createFileRoute("/batches")({
  head: () => ({
    meta: [
      { title: "Batches & Fees 2026–27 — Vidya Bharti Coaching Classes, Gorakhpur" },
      {
        name: "description",
        content:
          "Class 9–10 foundation, Class 11–12 Science, JEE/NEET foundation and Commerce batches at Vidya Bharti, Gorakhpur — timings, seats and fee ranges.",
      },
      { property: "og:title", content: "Batches & Fees 2026–27 — Vidya Bharti Coaching Classes" },
      {
        property: "og:description",
        content: "Four batches, timings, seats left and fee ranges for session 2026–27.",
      },
    ],
  }),
  component: Batches,
});

function Batches() {
  return (
    <div className="min-h-screen bg-background font-sans">
      <SiteHeader />
      <PageHero
        eyebrow="Session 2026–27"
        title="Four batches. Fixed timings. No hidden charges."
        subtitle="Fee below is for the full session and includes printed study material and all tests. Registration is ₹500, adjusted into the first instalment."
      />

      <section className="mx-auto max-w-6xl px-5 py-16">
        <div className="grid gap-6 lg:grid-cols-2">
          {batches.map((b) => {
            const left = b.seats - b.filled;
            return (
              <article
                key={b.id}
                className="flex flex-col rounded-xl border border-border bg-card p-6 shadow-[var(--shadow-soft)]"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent-foreground">
                      {b.target}
                    </p>
                    <h2 className="mt-2 font-display text-2xl font-semibold">{b.name}</h2>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {b.classes} · {b.duration}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-display text-2xl font-semibold">{inr(b.fee)}</p>
                    <p className="text-xs text-muted-foreground">{b.feeRange}</p>
                    <p className="text-xs text-muted-foreground">{b.installments}</p>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap gap-4 text-sm text-muted-foreground">
                  <span className="flex items-center gap-2">
                    <Clock className="size-4 text-accent" /> {b.timing}
                  </span>
                  <span className="flex items-center gap-2">
                    <Users className="size-4 text-accent" /> {b.filled}/{b.seats} enrolled
                  </span>
                </div>

                <div className="mt-4">
                  <Progress value={(b.filled / b.seats) * 100} className="h-2" />
                  <p className="mt-2 text-xs font-medium text-muted-foreground">
                    {left === 0 ? "Batch full — waiting list open" : `${left} seats left`}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  {b.subjects.map((s) => (
                    <span
                      key={s}
                      className="rounded-full bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground"
                    >
                      {s}
                    </span>
                  ))}
                </div>

                <Button asChild variant={b.highlight ? "hero" : "outline"} className="mt-6 w-fit">
                  <Link to="/enquiry">{left === 0 ? "Join waiting list" : "Enquire about this batch"}</Link>
                </Button>
              </article>
            );
          })}
        </div>

        <div className="mt-12 rounded-xl border border-border bg-secondary/50 p-6 text-sm text-muted-foreground">
          <p className="font-display text-lg font-semibold text-foreground">Fee rules</p>
          <ul className="mt-3 space-y-1">
            <li>Instalment dates: 15 April, 15 August and 15 December.</li>
            <li>Fee range depends on the subject combination chosen (e.g. PCM only vs PCM + Biology).</li>
            <li>10% sibling concession; 25% concession for 3 merit scholarship seats per batch.</li>
            <li>Fee once paid is adjustable against another batch, but not refundable.</li>
            <li>Cash, UPI and cheque accepted at the office. Receipt is given immediately.</li>
          </ul>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
