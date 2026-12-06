import { Link } from "@tanstack/react-router";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { institute } from "@/data/institute";

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-border bg-secondary/50">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-3">
        <div>
          <p className="font-display text-xl font-semibold">{institute.name}</p>
          <p className="mt-2 text-sm text-muted-foreground">{institute.tagline}</p>
          <p className="mt-4 max-w-xs text-sm text-muted-foreground">
            A fictional coaching institute built as a portfolio demo. Names, results and student
            records shown here are made up.
          </p>
        </div>

        <div className="space-y-3 text-sm text-muted-foreground">
          <p className="font-medium text-foreground">Reach us</p>
          <p className="flex gap-2">
            <MapPin className="mt-0.5 size-4 shrink-0 text-accent" /> {institute.address}
          </p>
          <p className="flex gap-2">
            <Phone className="size-4 shrink-0 text-accent" /> {institute.phone} ·{" "}
            {institute.altPhone}
          </p>
          <p className="flex gap-2">
            <Mail className="size-4 shrink-0 text-accent" /> {institute.email}
          </p>
          <p className="flex gap-2">
            <Clock className="size-4 shrink-0 text-accent" /> {institute.hours}
          </p>
        </div>

        <div className="space-y-2 text-sm">
          <p className="font-medium">Pages</p>
          {[
            { to: "/about", label: "About the institute" },
            { to: "/batches", label: "Batches & fees" },
            { to: "/faculty", label: "Faculty" },
            { to: "/results", label: "Results & toppers" },
            { to: "/enquiry", label: "Admission enquiry" },
            { to: "/dashboard", label: "Owner dashboard" },
          ].map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="block text-muted-foreground transition-colors hover:text-foreground"
            >
              {l.label}
            </Link>
          ))}
        </div>
      </div>
      <div className="border-t border-border/70 px-5 py-5 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} {institute.name}, {institute.city}. Fictional demo project.
      </div>
    </footer>
  );
}
