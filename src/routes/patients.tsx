import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/page-header";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Search, Plus, ShieldCheck, Calendar, Activity, Phone, Mail } from "lucide-react";

export const Route = createFileRoute("/patients")({
  head: () => ({ meta: [{ title: "Patient Operations — VisionFlow Ops AI" }, { name: "description", content: "Search patients, view profiles, history, and verification status across the network." }] }),
  component: Patients,
});

const patients = [
  { name: "Sarah J. Chen", mrn: "MRN-884219", age: 38, last: "2d ago", status: "active", insurance: "Aetna PPO" },
  { name: "James O'Connor", mrn: "MRN-884218", age: 52, last: "5d ago", status: "active", insurance: "BlueCross" },
  { name: "Priya Raman", mrn: "MRN-884217", age: 41, last: "1w ago", status: "active", insurance: "United" },
  { name: "Liam Walker", mrn: "MRN-884216", age: 29, last: "3w ago", status: "pending", insurance: "Cigna" },
  { name: "Ava Thompson", mrn: "MRN-884215", age: 65, last: "1m ago", status: "active", insurance: "Medicare" },
];

function Patients() {
  return (
    <div className="p-6 lg:p-8 max-w-[1600px] mx-auto">
      <PageHeader
        eyebrow="Patient 360"
        title="Patient Operations"
        description="Unified patient view with appointment history, insurance, and AI-powered activity timeline."
        actions={<Button size="sm" className="gap-1.5 bg-primary hover:bg-primary/90"><Plus className="size-3.5" /> Add Patient</Button>}
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <Card className="lg:col-span-4 p-0 shadow-soft border-border/60 overflow-hidden">
          <div className="p-4 border-b border-border">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-3.5 text-muted-foreground" />
              <Input placeholder="Search by name, MRN…" className="pl-8 h-9 text-sm" />
            </div>
          </div>
          <div className="divide-y divide-border max-h-[600px] overflow-y-auto">
            {patients.map((p, i) => (
              <div key={p.mrn} className={`p-4 flex items-center gap-3 cursor-pointer hover:bg-muted/40 transition-colors ${i === 0 ? "bg-primary-soft/40 border-l-2 border-primary" : ""}`}>
                <Avatar className="size-10 border border-border">
                  <AvatarFallback className="bg-gradient-to-br from-primary-soft to-accent-teal-soft text-primary text-xs font-semibold">
                    {p.name.split(" ").map(n => n[0]).join("")}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">{p.name}</p>
                  <p className="text-[11px] text-muted-foreground font-mono">{p.mrn} · {p.age}y</p>
                </div>
                <div className="text-right">
                  <Badge variant="outline" className={`text-[10px] capitalize ${p.status === "active" ? "border-success/30 text-success bg-success-soft" : "border-warning/30 text-warning bg-warning-soft"}`}>{p.status}</Badge>
                  <p className="text-[10px] text-muted-foreground mt-1">{p.last}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <div className="lg:col-span-8 space-y-4">
          <Card className="p-6 shadow-soft border-border/60">
            <div className="flex items-start gap-4">
              <Avatar className="size-16 border border-border">
                <AvatarFallback className="bg-gradient-to-br from-primary to-accent-teal text-white text-lg font-semibold">SC</AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <h2 className="text-xl font-semibold">Sarah J. Chen</h2>
                <p className="text-sm text-muted-foreground font-mono">MRN-884219 · DOB Apr 12, 1987 · F · 38y</p>
                <div className="flex flex-wrap gap-2 mt-3">
                  <Badge variant="outline" className="gap-1 border-success/30 text-success bg-success-soft"><ShieldCheck className="size-3" /> Insurance verified</Badge>
                  <Badge variant="outline" className="gap-1"><Phone className="size-3" /> +1 (415) 555-0142</Badge>
                  <Badge variant="outline" className="gap-1"><Mail className="size-3" /> s.chen@email.com</Badge>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-4 gap-3 mt-6">
              {[
                { l: "Visits", v: "24" },
                { l: "Upcoming", v: "2" },
                { l: "Open Claims", v: "1" },
                { l: "Risk Score", v: "Low" },
              ].map((k) => (
                <div key={k.l} className="p-3 rounded-lg bg-muted/50 border border-border">
                  <p className="text-[10px] uppercase tracking-wider text-muted-foreground">{k.l}</p>
                  <p className="text-lg font-semibold mt-0.5">{k.v}</p>
                </div>
              ))}
            </div>
          </Card>

          <Card className="p-5 shadow-soft border-border/60">
            <h3 className="text-sm font-semibold mb-4 flex items-center gap-2"><Activity className="size-4 text-primary" /> Activity Timeline</h3>
            <div className="space-y-3">
              {[
                { t: "Today, 09:30", e: "Appointment scheduled by Vision Agent", d: "Dr. M. Patel · Cardiology · Jun 14", c: "primary" },
                { t: "Today, 09:32", e: "Insurance eligibility verified", d: "Aetna PPO · Coverage active · Copay $30", c: "success" },
                { t: "Today, 09:33", e: "Confirmation sent", d: "SMS + Email delivered", c: "teal" },
                { t: "Jun 8", e: "Lab results received", d: "Lipid panel · Normal range", c: "success" },
                { t: "May 22", e: "Previous visit", d: "Dr. M. Patel · Follow-up · 30min", c: "muted" },
              ].map((a, i) => (
                <div key={i} className="flex gap-4">
                  <div className="text-[11px] text-muted-foreground w-20 pt-0.5 tabular-nums">{a.t}</div>
                  <div className="relative">
                    <div className={`size-2.5 rounded-full mt-1.5 ${a.c === "primary" ? "bg-primary" : a.c === "success" ? "bg-success" : a.c === "teal" ? "bg-accent-teal" : "bg-muted-foreground/40"}`} />
                    {i < 4 && <div className="absolute top-4 left-1/2 -translate-x-1/2 w-px h-8 bg-border" />}
                  </div>
                  <div className="flex-1 pb-4">
                    <p className="text-sm font-medium">{a.e}</p>
                    <p className="text-xs text-muted-foreground">{a.d}</p>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
