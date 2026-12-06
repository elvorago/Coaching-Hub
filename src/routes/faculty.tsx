import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { PageHero } from "@/components/page-hero";
import { faculty } from "@/data/institute";

export const Route = createFileRoute("/faculty")({
  head: () => ({
    meta: [
      { title: "Faculty — Vidya Bharti Coaching Classes, Gorakhpur" },
      {
        name: "description",
        content:
          "Meet the three teachers at Vidya Bharti Coaching Classes, Gorakhpur: physics and maths, chemistry and biology, and commerce.",
      },
      { property: "og:title", content: "Faculty — Vidya Bharti Coaching Classes, Gorakhpur" },
      {
        property: "og:description",
        content: "The same teachers, year after year — qualifications and subjects they handle.",
      },
    ],
  }),
  component: Faculty,
});

function initials(name: string) {
  return name
    .replace(/^(Dr\.|Md\.|Km\.)\s*/, "")
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("");
}

function Faculty() {
  return (
    <div className="min-h-screen bg-background font-sans">
      <SiteHeader />
      <PageHero
        eyebrow="Faculty"
        title="Three teachers. No guest lecturers, no rotating staff."
        subtitle="Every one of our four batches is taught by the people named here. If a teacher is on leave, the class is rescheduled rather than handed to a substitute."
      />

      <section className="mx-auto max-w-6xl px-5 py-16">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {faculty.map((f) => (
            <article key={f.name} className="rounded-xl border border-border bg-card p-6">
              <div className="flex items-center gap-4">
                <span className="grid size-14 place-items-center rounded-full bg-[image:var(--gradient-ink)] font-display text-lg font-semibold text-primary-foreground">
                  {initials(f.name)}
                </span>
                <div>
                  <h2 className="font-display text-xl font-semibold">{f.name}</h2>
                  <p className="text-sm text-accent-foreground">{f.exp} teaching</p>
                </div>
              </div>
              <p className="mt-4 text-sm font-medium">{f.role}</p>
              <p className="mt-1 text-sm text-muted-foreground">{f.qual}</p>
              <p className="mt-4 text-sm text-muted-foreground">{f.note}</p>
            </article>
          ))}
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
