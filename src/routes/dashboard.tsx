import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { AlertTriangle, ArrowLeft, IndianRupee, Search, TrendingUp, Users } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import {
  attendanceDays,
  attendanceRegister,
  batches,
  enquiries,
  inr,
  institute,
  students,
  type FeeStatus,
} from "@/data/institute";

export const Route = createFileRoute("/dashboard")({
  head: () => ({
    meta: [
      { title: "Owner Dashboard — Aarambh Classes, Prayagraj" },
      {
        name: "description",
        content:
          "Demo owner dashboard for Aarambh Classes: student roll, fee collection status, batch attendance register and live enquiries.",
      },
      { property: "og:title", content: "Owner Dashboard — Aarambh Classes" },
      {
        property: "og:description",
        content: "Students, fees paid and due, attendance register and enquiry follow-ups.",
      },
    ],
  }),
  component: Dashboard,
});

const statusStyles: Record<FeeStatus, string> = {
  paid: "bg-success/15 text-success",
  due: "bg-warning/25 text-warning-foreground",
  overdue: "bg-destructive/15 text-destructive",
};

const statusLabel: Record<FeeStatus, string> = {
  paid: "Paid",
  due: "Due",
  overdue: "Overdue",
};

function Dashboard() {
  const [q, setQ] = useState("");
  const [batchFilter, setBatchFilter] = useState("All");

  const batchNames = useMemo(
    () => ["All", ...Array.from(new Set(students.map((s) => s.batch)))],
    [],
  );

  const filtered = students.filter((s) => {
    const matchQ =
      s.name.toLowerCase().includes(q.toLowerCase()) ||
      s.roll.toLowerCase().includes(q.toLowerCase()) ||
      s.phone.includes(q);
    return matchQ && (batchFilter === "All" || s.batch === batchFilter);
  });

  const totalBilled = students.reduce((a, s) => a + s.totalFee, 0);
  const collected = students.reduce((a, s) => a + s.paid, 0);
  const pending = totalBilled - collected;
  const overdueCount = students.filter((s) => s.status === "overdue").length;
  const avgAttendance = Math.round(
    students.reduce((a, s) => a + s.attendance, 0) / students.length,
  );

  return (
    <div className="min-h-screen bg-secondary/30 font-sans">
      <SiteHeader />

      <div className="mx-auto max-w-6xl px-5 py-10">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="size-4" /> Back to website
        </Link>

        <div className="mt-4 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-accent-foreground">
              Owner dashboard · demo
            </p>
            <h1 className="mt-2 font-display text-3xl font-semibold tracking-tight md:text-4xl">
              Good morning, Mishra ji
            </h1>
            <p className="mt-2 text-sm text-muted-foreground">
              {institute.name}, {institute.city} · Session 2026–27 · Saturday, 15 August
            </p>
          </div>
          <div className="rounded-lg border border-border bg-card px-4 py-3 text-sm">
            <p className="text-muted-foreground">Classes today</p>
            <p className="font-display text-lg font-semibold">6 batches · 264 students expected</p>
          </div>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard
            icon={Users}
            label="Students on roll"
            value={String(students.length * 30)}
            sub={`${students.length} shown in this demo register`}
          />
          <StatCard
            icon={IndianRupee}
            label="Fee collected"
            value={inr(collected)}
            sub={`of ${inr(totalBilled)} billed`}
          />
          <StatCard
            icon={AlertTriangle}
            label="Fee pending"
            value={inr(pending)}
            sub={`${overdueCount} students overdue`}
            danger
          />
          <StatCard
            icon={TrendingUp}
            label="Avg attendance"
            value={`${avgAttendance}%`}
            sub="Last 30 teaching days"
          />
        </div>

        <div className="mt-8 rounded-xl border border-border bg-card p-4">
          <p className="text-sm font-medium">Fee collection against target</p>
          <Progress value={(collected / totalBilled) * 100} className="mt-3 h-2.5" />
          <p className="mt-2 text-xs text-muted-foreground">
            {Math.round((collected / totalBilled) * 100)}% collected · next instalment date 15
            December
          </p>
        </div>

        <Tabs defaultValue="students" className="mt-10">
          <TabsList>
            <TabsTrigger value="students">Students</TabsTrigger>
            <TabsTrigger value="fees">Fee status</TabsTrigger>
            <TabsTrigger value="attendance">Attendance</TabsTrigger>
            <TabsTrigger value="enquiries">Enquiries</TabsTrigger>
          </TabsList>

          <TabsContent value="students" className="mt-5">
            <div className="rounded-xl border border-border bg-card">
              <div className="flex flex-wrap items-center gap-3 border-b border-border p-4">
                <div className="relative flex-1 min-w-56">
                  <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    value={q}
                    onChange={(e) => setQ(e.target.value)}
                    placeholder="Search name, roll no. or mobile"
                    className="pl-9"
                  />
                </div>
                <div className="flex flex-wrap gap-1">
                  {batchNames.map((b) => (
                    <button
                      key={b}
                      onClick={() => setBatchFilter(b)}
                      className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                        batchFilter === b
                          ? "bg-primary text-primary-foreground"
                          : "bg-secondary text-secondary-foreground hover:bg-secondary/70"
                      }`}
                    >
                      {b}
                    </button>
                  ))}
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full min-w-[820px] text-sm">
                  <thead className="bg-secondary/60 text-left text-xs uppercase tracking-wider text-muted-foreground">
                    <tr>
                      <th className="px-4 py-3">Roll</th>
                      <th className="px-4 py-3">Student</th>
                      <th className="px-4 py-3">Batch</th>
                      <th className="px-4 py-3">Guardian</th>
                      <th className="px-4 py-3">Attendance</th>
                      <th className="px-4 py-3">Last test</th>
                      <th className="px-4 py-3">Fee</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filtered.map((s) => (
                      <tr key={s.id} className="border-t border-border">
                        <td className="px-4 py-3 font-mono text-xs text-muted-foreground">
                          {s.roll}
                        </td>
                        <td className="px-4 py-3">
                          <p className="font-medium">{s.name}</p>
                          <p className="text-xs text-muted-foreground">
                            {s.classLabel} · joined {s.joined}
                          </p>
                        </td>
                        <td className="px-4 py-3">{s.batch}</td>
                        <td className="px-4 py-3">
                          <p>{s.guardian}</p>
                          <p className="text-xs text-muted-foreground">{s.phone}</p>
                        </td>
                        <td className="px-4 py-3">
                          <span
                            className={
                              s.attendance < 75 ? "font-semibold text-destructive" : "font-medium"
                            }
                          >
                            {s.attendance}%
                          </span>
                        </td>
                        <td className="px-4 py-3">{s.lastTest}/100</td>
                        <td className="px-4 py-3">
                          <span
                            className={`rounded-full px-2.5 py-1 text-xs font-semibold ${statusStyles[s.status]}`}
                          >
                            {statusLabel[s.status]}
                          </span>
                        </td>
                      </tr>
                    ))}
                    {filtered.length === 0 && (
                      <tr>
                        <td colSpan={7} className="px-4 py-10 text-center text-muted-foreground">
                          No student matches "{q}".
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="fees" className="mt-5">
            <div className="overflow-x-auto rounded-xl border border-border bg-card">
              <table className="w-full min-w-[760px] text-sm">
                <thead className="bg-secondary/60 text-left text-xs uppercase tracking-wider text-muted-foreground">
                  <tr>
                    <th className="px-4 py-3">Student</th>
                    <th className="px-4 py-3">Batch</th>
                    <th className="px-4 py-3">Total fee</th>
                    <th className="px-4 py-3">Paid</th>
                    <th className="px-4 py-3">Balance</th>
                    <th className="px-4 py-3">Next due</th>
                    <th className="px-4 py-3">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {[...students]
                    .sort((a, b) => b.totalFee - b.paid - (a.totalFee - a.paid))
                    .map((s) => (
                      <tr key={s.id} className="border-t border-border">
                        <td className="px-4 py-3">
                          <p className="font-medium">{s.name}</p>
                          <p className="text-xs text-muted-foreground">{s.roll}</p>
                        </td>
                        <td className="px-4 py-3">{s.batch}</td>
                        <td className="px-4 py-3">{inr(s.totalFee)}</td>
                        <td className="px-4 py-3">{inr(s.paid)}</td>
                        <td className="px-4 py-3 font-medium">
                          {s.totalFee - s.paid === 0 ? "—" : inr(s.totalFee - s.paid)}
                        </td>
                        <td className="px-4 py-3 text-muted-foreground">{s.dueDate}</td>
                        <td className="px-4 py-3">
                          <span
                            className={`rounded-full px-2.5 py-1 text-xs font-semibold ${statusStyles[s.status]}`}
                          >
                            {statusLabel[s.status]}
                          </span>
                        </td>
                      </tr>
                    ))}
                </tbody>
                <tfoot>
                  <tr className="border-t border-border bg-secondary/50 font-semibold">
                    <td className="px-4 py-3" colSpan={2}>
                      Total (demo register)
                    </td>
                    <td className="px-4 py-3">{inr(totalBilled)}</td>
                    <td className="px-4 py-3">{inr(collected)}</td>
                    <td className="px-4 py-3">{inr(pending)}</td>
                    <td className="px-4 py-3" colSpan={2} />
                  </tr>
                </tfoot>
              </table>
            </div>
          </TabsContent>

          <TabsContent value="attendance" className="mt-5">
            <div className="rounded-xl border border-border bg-card p-5">
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                  <p className="font-display text-xl font-semibold">Batch register · this week</p>
                  <p className="text-sm text-muted-foreground">
                    Whether the batch ran on time. P = held, L = started late, A = class shifted.
                  </p>
                </div>
                <div className="flex gap-3 text-xs text-muted-foreground">
                  <Legend cls="bg-success/20 text-success" label="Held" />
                  <Legend cls="bg-warning/30 text-warning-foreground" label="Late" />
                  <Legend cls="bg-destructive/15 text-destructive" label="Shifted" />
                </div>
              </div>

              <div className="mt-5 overflow-x-auto">
                <table className="w-full min-w-[640px] text-sm">
                  <thead className="text-left text-xs uppercase tracking-wider text-muted-foreground">
                    <tr>
                      <th className="py-2 pr-4">Batch</th>
                      <th className="py-2 pr-4">Time</th>
                      {attendanceDays.map((d) => (
                        <th key={d} className="px-2 py-2 text-center">
                          {d}
                        </th>
                      ))}
                      <th className="py-2 pl-4">Strength</th>
                    </tr>
                  </thead>
                  <tbody>
                    {attendanceRegister.map((r) => (
                      <tr key={r.batch} className="border-t border-border">
                        <td className="py-3 pr-4 font-medium">{r.batch}</td>
                        <td className="py-3 pr-4 text-muted-foreground">{r.time}</td>
                        {r.marks.map((m, i) => (
                          <td key={i} className="px-2 py-3 text-center">
                            <span
                              className={`inline-grid size-7 place-items-center rounded-md text-xs font-semibold ${
                                m === "P"
                                  ? "bg-success/20 text-success"
                                  : m === "L"
                                    ? "bg-warning/30 text-warning-foreground"
                                    : "bg-destructive/15 text-destructive"
                              }`}
                            >
                              {m}
                            </span>
                          </td>
                        ))}
                        <td className="py-3 pl-4 text-muted-foreground">{r.strength}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="mt-6 grid gap-4 md:grid-cols-2">
              <div className="rounded-xl border border-border bg-card p-5">
                <p className="font-display text-lg font-semibold">Below 75% attendance</p>
                <ul className="mt-3 space-y-2 text-sm">
                  {students
                    .filter((s) => s.attendance < 75)
                    .map((s) => (
                      <li key={s.id} className="flex items-center justify-between">
                        <span>
                          {s.name}{" "}
                          <span className="text-xs text-muted-foreground">({s.batch})</span>
                        </span>
                        <span className="font-semibold text-destructive">{s.attendance}%</span>
                      </li>
                    ))}
                </ul>
                <p className="mt-4 text-xs text-muted-foreground">
                  Office calls the guardian the same evening.
                </p>
              </div>
              <div className="rounded-xl border border-border bg-card p-5">
                <p className="font-display text-lg font-semibold">Seats left per batch</p>
                <ul className="mt-3 space-y-3 text-sm">
                  {batches.map((b) => (
                    <li key={b.id}>
                      <div className="flex justify-between">
                        <span>{b.name.split(" — ")[0]}</span>
                        <span className="text-muted-foreground">
                          {b.filled}/{b.seats}
                        </span>
                      </div>
                      <Progress value={(b.filled / b.seats) * 100} className="mt-1.5 h-1.5" />
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="enquiries" className="mt-5">
            <div className="overflow-x-auto rounded-xl border border-border bg-card">
              <table className="w-full min-w-[640px] text-sm">
                <thead className="bg-secondary/60 text-left text-xs uppercase tracking-wider text-muted-foreground">
                  <tr>
                    <th className="px-4 py-3">Name</th>
                    <th className="px-4 py-3">Mobile</th>
                    <th className="px-4 py-3">Interested in</th>
                    <th className="px-4 py-3">Source</th>
                    <th className="px-4 py-3">When</th>
                    <th className="px-4 py-3">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {enquiries.map((e) => (
                    <tr key={e.phone} className="border-t border-border">
                      <td className="px-4 py-3 font-medium">{e.name}</td>
                      <td className="px-4 py-3">{e.phone}</td>
                      <td className="px-4 py-3">{e.interest}</td>
                      <td className="px-4 py-3 text-muted-foreground">{e.source}</td>
                      <td className="px-4 py-3 text-muted-foreground">{e.when}</td>
                      <td className="px-4 py-3">
                        <span className="rounded-full bg-secondary px-2.5 py-1 text-xs font-semibold text-secondary-foreground">
                          {e.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </TabsContent>
        </Tabs>

        <p className="mt-10 text-xs text-muted-foreground">
          Demo dashboard with fictional records. No login and no live database is connected.
        </p>
      </div>
    </div>
  );
}

function Legend({ cls, label }: { cls: string; label: string }) {
  return (
    <span className="flex items-center gap-1.5">
      <span className={`size-4 rounded ${cls}`} /> {label}
    </span>
  );
}

function StatCard({
  icon: Icon,
  label,
  value,
  sub,
  danger,
}: {
  icon: React.ElementType;
  label: string;
  value: string;
  sub: string;
  danger?: boolean;
}) {
  return (
    <div className="rounded-xl border border-border bg-card p-5">
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">{label}</p>
        <Icon className={`size-4 ${danger ? "text-destructive" : "text-accent"}`} />
      </div>
      <p className="mt-2 font-display text-2xl font-semibold">{value}</p>
      <p className="mt-1 text-xs text-muted-foreground">{sub}</p>
    </div>
  );
}
