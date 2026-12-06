import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { CheckCircle2, Clock, Mail, MapPin, Phone } from "lucide-react";
import { toast } from "sonner";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { PageHero } from "@/components/page-hero";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { batches, institute } from "@/data/institute";

export const Route = createFileRoute("/enquiry")({
  head: () => ({
    meta: [
      { title: "Admission Enquiry — Vidya Bharti Coaching Classes, Gorakhpur" },
      {
        name: "description",
        content:
          "Send an admission enquiry to Vidya Bharti Coaching Classes, Betiahata, Gorakhpur. Two free demo classes, office open Mon–Sat 7 AM to 8 PM.",
      },
      { property: "og:title", content: "Admission Enquiry — Vidya Bharti Coaching Classes, Gorakhpur" },
      {
        property: "og:description",
        content: "Book a free demo class or ask about batches, timings and fees.",
      },
    ],
  }),
  component: Enquiry,
});

function Enquiry() {
  const [sent, setSent] = useState(false);
  const [batch, setBatch] = useState("");

  return (
    <div className="min-h-screen bg-background font-sans">
      <SiteHeader />
      <PageHero
        eyebrow="Enquiry"
        title="Tell us about the student, and we will call back today."
        subtitle="The office calls between 10 AM and 7 PM. If you prefer, walk in without an appointment — someone from the teaching staff is always available."
      />

      <section className="mx-auto grid max-w-6xl gap-12 px-5 py-16 lg:grid-cols-[1.3fr_1fr]">
        <div className="rounded-xl border border-border bg-card p-7 shadow-[var(--shadow-soft)]">
          {sent ? (
            <div className="py-10 text-center">
              <CheckCircle2 className="mx-auto size-10 text-accent" />
              <h2 className="mt-4 font-display text-2xl font-semibold">Enquiry noted</h2>
              <p className="mt-2 text-sm text-muted-foreground">
                This is a demo site, so nothing was actually sent. In the real setup this lands
                straight in the owner dashboard's enquiry list.
              </p>
              <Button variant="outline" className="mt-6" onClick={() => setSent(false)}>
                Send another
              </Button>
            </div>
          ) : (
            <form
              className="grid gap-5 sm:grid-cols-2"
              onSubmit={(e) => {
                e.preventDefault();
                setSent(true);
                toast.success("Enquiry received — the office will call back today.");
              }}
            >
              <div className="grid gap-2">
                <Label htmlFor="student">Student's name</Label>
                <Input id="student" required placeholder="e.g. Prakhar Dubey" />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="guardian">Parent / guardian name</Label>
                <Input id="guardian" required placeholder="e.g. Manoj Dubey" />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="phone">Mobile number</Label>
                <Input id="phone" required inputMode="tel" placeholder="94152 00000" />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="school">Present school & class</Label>
                <Input id="school" placeholder="e.g. St. Andrews Inter College, Class 11" />
              </div>
              <div className="grid gap-2 sm:col-span-2">
                <Label>Class / batch interested in</Label>
                <Select value={batch} onValueChange={setBatch}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select a batch" />
                  </SelectTrigger>
                  <SelectContent>
                    {batches.map((b) => (
                      <SelectItem key={b.id} value={b.id}>
                        {b.name} — {b.timing}
                      </SelectItem>
                    ))}
                    <SelectItem value="unsure">Not sure yet — please advise</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="grid gap-2 sm:col-span-2">
                <Label htmlFor="msg">Anything we should know?</Label>
                <Textarea
                  id="msg"
                  rows={4}
                  placeholder="Maths is weak, wants the evening batch, travels from Mohaddipur…"
                />
              </div>
              <Button type="submit" variant="hero" size="lg" className="sm:col-span-2">
                Send enquiry
              </Button>
            </form>
          )}
        </div>

        <aside className="space-y-6">
          <div className="rounded-xl border border-border bg-secondary/50 p-6 text-sm">
            <p className="font-display text-lg font-semibold">Office</p>
            <p className="mt-3 flex gap-2 text-muted-foreground">
              <MapPin className="mt-0.5 size-4 shrink-0 text-accent" /> {institute.address}
            </p>
            <p className="mt-2 flex gap-2 text-muted-foreground">
              <Phone className="size-4 shrink-0 text-accent" /> {institute.phone}
            </p>
            <p className="mt-2 flex gap-2 text-muted-foreground">
              <Mail className="size-4 shrink-0 text-accent" /> {institute.email}
            </p>
            <p className="mt-2 flex gap-2 text-muted-foreground">
              <Clock className="size-4 shrink-0 text-accent" /> {institute.hours}
            </p>
          </div>
          <div className="rounded-xl border border-border bg-card p-6 text-sm text-muted-foreground">
            <p className="font-display text-lg font-semibold text-foreground">What happens next</p>
            <ol className="mt-3 space-y-2">
              <li>1. Office calls to fix a demo class slot (usually next morning).</li>
              <li>2. Student attends two classes free, with the actual batch.</li>
              <li>3. If it fits, admission form and first instalment at the office.</li>
            </ol>
          </div>
        </aside>
      </section>

      <SiteFooter />
    </div>
  );
}
