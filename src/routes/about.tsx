import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { PageHero } from "@/components/page-hero";
import { institute } from "@/data/institute";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Vidya Bharti Coaching Classes — Since 2015, Gorakhpur" },
      {
        name: "description",
        content:
          "How Vidya Bharti Coaching Classes started in one rented room in Betiahata in 2015, our mission, and the facilities students get today.",
      },
      { property: "og:title", content: "About Vidya Bharti Coaching Classes, Gorakhpur" },
      {
        property: "og:description",
        content: "Our story, mission, facilities and weekly routine — Vidya Bharti, Gorakhpur.",
      },
    ],
  }),
  component: About,
});

const timeline = [
  {
    year: "2009",
    text: "R. K. Mishra starts evening physics tuitions for 14 students in two rooms above a stationery shop in Shivkuti.",
  },
  {
    year: "2013",
    text: "Chemistry and Maths faculty join. First full JEE batch of 32 students; 4 qualify JEE Advanced.",
  },
  {
    year: "2017",
    text: "Shifts to the current 6-classroom floor in Shivkuti Complex. NEET batch (Arogya) starts.",
  },
  {
    year: "2020",
    text: "Lockdown classes run on cheap Android phones; recorded lectures kept free for old students.",
  },
  {
    year: "2023",
    text: "Neev foundation programme for Class 9–10 added, with a separate Sunday mental-ability sheet.",
  },
  {
    year: "2026",
    text: "480 students on roll across six batches, with a fee and attendance register the office runs daily.",
  },
];

function About() {
  return (
    <div className="min-h-screen bg-background font-sans">
      <SiteHeader />
      <PageHero
        eyebrow="About us"
        title="A neighbourhood institute that never became a factory."
        subtitle="We have refused to open a second branch three times. One floor, six classrooms, the same teachers — that is the whole business plan."
      />

      <section className="mx-auto grid max-w-6xl gap-12 px-5 py-16 md:grid-cols-[1.4fr_1fr]">
        <div className="space-y-5 text-base leading-relaxed text-muted-foreground">
          <p>
            {institute.name} began in {institute.founded} because a physics teacher at a Prayagraj
            intermediate college was tired of finishing the syllabus and not the doubts. The first
            batch had fourteen students and one blackboard. Sixteen years later the address has
            changed once, the fee has changed slowly, and the promise has not changed at all: a
            teacher who knows your child's name and last three test scores.
          </p>
          <p>
            Most of our students come from Shivkuti, Teliyarganj, Rajapur and Naini. Many are the
            first in their family to attempt a competitive exam. So we teach the exam, but we also
            teach how to sit for three hours, how to read a question twice, and how to lose a test
            without losing the year.
          </p>
          <p>
            We keep the office boring and honest — printed fee receipts, a daily attendance
            register, and a parent-teacher meeting on the first Sunday of every month at 11 AM. If a
            student's marks drop for two tests in a row, someone from the office calls home. Not a
            marketing call. A real one.
          </p>
          <div className="rounded-xl border border-border bg-secondary/50 p-6">
            <h2 className="font-display text-xl font-semibold text-foreground">
              How a normal week runs
            </h2>
            <ul className="mt-3 space-y-2 text-sm">
              <li>Mon–Sat: regular classes as per batch timing, plus a 30-minute doubt hour.</li>
              <li>Wednesday: subject-wise 40-mark class test, checked and returned Thursday.</li>
              <li>Sunday: full-length test for JEE/NEET batches; foundation batch gets a sheet.</li>
              <li>First Sunday of the month: parent meeting, 11 AM to 1 PM, no appointment needed.</li>
            </ul>
          </div>
        </div>

        <div>
          <h2 className="font-display text-2xl font-semibold">Our years</h2>
          <ol className="mt-6 space-y-6 border-l border-border pl-6">
            {timeline.map((t) => (
              <li key={t.year} className="relative">
                <span className="absolute -left-[31px] top-1.5 size-2.5 rounded-full bg-accent" />
                <p className="font-display text-lg font-semibold">{t.year}</p>
                <p className="mt-1 text-sm text-muted-foreground">{t.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
