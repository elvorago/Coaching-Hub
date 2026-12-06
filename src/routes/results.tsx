import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { PageHero } from "@/components/page-hero";
import { resultSummary, toppers } from "@/data/institute";

export const Route = createFileRoute("/results")({
  head: () => ({
    meta: [
      { title: "Results & Toppers — Vidya Bharti Coaching Classes, Gorakhpur" },
      {
        name: "description",
        content:
          "Three-year result board of Vidya Bharti Coaching Classes, Gorakhpur: JEE/NEET selections, board toppers and school-topper percentages.",
      },
      { property: "og:title", content: "Results & Toppers — Vidya Bharti Coaching Classes" },
      {
        property: "og:description",
        content: "14 JEE/NEET selections and a 94% first-division board result in 2025.",
      },
    ],
  }),
  component: Results,
});

function Results() {
  return (
    <div className="min-h-screen bg-background font-sans">
      <SiteHeader />
      <PageHero
        eyebrow="Results"
        title="We publish the whole board, not just the best rank."
        subtitle="Numbers below count only students who studied with us for the full session. Every name here is a Vidya Bharti student from a Gorakhpur school."
      />

      <section className="mx-auto max-w-6xl px-5 py-16">
        <div className="overflow-hidden rounded-xl border border-border">
          <table className="w-full text-sm">
            <thead className="bg-secondary text-left">
              <tr>
                <th className="px-5 py-3 font-semibold">Session</th>
                <th className="px-5 py-3 font-semibold">JEE / NEET selections</th>
                <th className="px-5 py-3 font-semibold">Board 90%+ scorers</th>
                <th className="px-5 py-3 font-semibold">Board result</th>
              </tr>
            </thead>
            <tbody>
              {resultSummary.map((r) => (
                <tr key={r.year} className="border-t border-border bg-card">
                  <td className="px-5 py-4 font-display text-lg font-semibold">{r.year}</td>
                  <td className="px-5 py-4">{r.jeeNeet}</td>
                  <td className="px-5 py-4">{r.boardTop}</td>
                  <td className="px-5 py-4 text-muted-foreground">{r.boards}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h2 className="mt-14 font-display text-3xl font-semibold tracking-tight">
          Students who made it
        </h2>
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {toppers.map((t) => (
            <article
              key={t.name}
              className="flex flex-col rounded-xl border border-border bg-card p-6 shadow-[var(--shadow-soft)]"
            >
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-accent/15 px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-accent-foreground">
                  {t.exam} {t.year}
                </span>
                <span className="text-xs text-muted-foreground">{t.batch}</span>
              </div>
              <h3 className="mt-4 font-display text-xl font-semibold">{t.name}</h3>
              <p className="mt-1 text-sm font-medium text-foreground">{t.result}</p>
              <p className="mt-4 text-sm text-muted-foreground">"{t.quote}"</p>
            </article>
          ))}
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
