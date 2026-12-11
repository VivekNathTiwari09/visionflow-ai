import { createFileRoute } from "@tanstack/react-router";
import { CalendarPlus, Filter, Download, MoreHorizontal, Search, CalendarDays, List, Clock } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";

export const Route = createFileRoute("/appointments")({
  head: () => ({ meta: [{ title: "Appointment Center — VisionFlow Ops AI" }, { name: "description", content: "Enterprise scheduling: create, update, cancel, and reschedule appointments with AI assistance." }] }),
  component: Appointments,
});

const rows = [
  { id: "APT-8842", patient: "Sarah J. Chen", provider: "Dr. M. Patel", specialty: "Cardiology", date: "Jun 14, 09:30", status: "confirmed", source: "Agent" },
  { id: "APT-8841", patient: "James O'Connor", provider: "Dr. L. Yamamoto", specialty: "Neurology", date: "Jun 14, 10:15", status: "pending", source: "Agent" },
  { id: "APT-8840", patient: "Priya Raman", provider: "Dr. A. Mensah", specialty: "Oncology", date: "Jun 14, 11:00", status: "confirmed", source: "Manual" },
  { id: "APT-8839", patient: "Liam Walker", provider: "Dr. M. Patel", specialty: "Cardiology", date: "Jun 14, 13:30", status: "rescheduled", source: "Agent" },
  { id: "APT-8838", patient: "Ava Thompson", provider: "Dr. R. Singh", specialty: "Dermatology", date: "Jun 14, 14:00", status: "confirmed", source: "Agent" },
  { id: "APT-8837", patient: "Noah Kim", provider: "Dr. L. Yamamoto", specialty: "Neurology", date: "Jun 14, 15:45", status: "cancelled", source: "Manual" },
  { id: "APT-8836", patient: "Olivia Brown", provider: "Dr. R. Singh", specialty: "Dermatology", date: "Jun 15, 09:00", status: "confirmed", source: "Agent" },
  { id: "APT-8835", patient: "Ethan Garcia", provider: "Dr. A. Mensah", specialty: "Oncology", date: "Jun 15, 10:30", status: "pending", source: "Agent" },
];

const statusBadge: Record<string, string> = {
  confirmed: "bg-success-soft text-success border-success/20",
  pending: "bg-warning-soft text-warning border-warning/20",
  rescheduled: "bg-primary-soft text-primary border-primary/20",
  cancelled: "bg-destructive-soft text-destructive border-destructive/20",
};

function Appointments() {
  return (
    <div className="p-6 lg:p-8 max-w-[1600px] mx-auto">
      <PageHeader
        eyebrow="Scheduling"
        title="Appointment Center"
        description="Centralized scheduling across providers, specialties, and locations — automated by the agent."
        actions={
          <>
            <Button variant="outline" size="sm" className="gap-1.5"><Download className="size-3.5" /> Export</Button>
            <Button size="sm" className="gap-1.5 bg-primary hover:bg-primary/90"><CalendarPlus className="size-3.5" /> New Appointment</Button>
          </>
        }
      />

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-5">
        {[
          { l: "Today", v: "284", s: "appointments" },
          { l: "Confirmed", v: "218", s: "76.8%" },
          { l: "Pending", v: "42", s: "14.8%" },
          { l: "Cancelled", v: "24", s: "8.4%" },
        ].map((k) => (
          <Card key={k.l} className="p-4 shadow-soft border-border/60">
            <p className="text-xs text-muted-foreground">{k.l}</p>
            <p className="text-xl font-semibold tabular-nums mt-1">{k.v}</p>
            <p className="text-[11px] text-muted-foreground mt-0.5">{k.s}</p>
          </Card>
        ))}
      </div>

      <Card className="shadow-soft border-border/60">
        <Tabs defaultValue="table">
          <div className="p-4 border-b border-border flex flex-wrap items-center gap-3">
            <TabsList className="bg-muted">
              <TabsTrigger value="table" className="gap-1.5 text-xs"><List className="size-3.5" /> Table</TabsTrigger>
              <TabsTrigger value="calendar" className="gap-1.5 text-xs"><CalendarDays className="size-3.5" /> Calendar</TabsTrigger>
              <TabsTrigger value="timeline" className="gap-1.5 text-xs"><Clock className="size-3.5" /> Timeline</TabsTrigger>
            </TabsList>
            <div className="relative ml-auto w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-3.5 text-muted-foreground" />
              <Input placeholder="Search appointments…" className="pl-8 h-8 text-xs" />
            </div>
            <Button variant="outline" size="sm" className="gap-1.5 h-8"><Filter className="size-3.5" /> Filters</Button>
          </div>

          <TabsContent value="table" className="m-0">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="text-xs text-muted-foreground border-b border-border">
                  <tr>
                    <th className="text-left font-medium px-5 py-3">ID</th>
                    <th className="text-left font-medium px-5 py-3">Patient</th>
                    <th className="text-left font-medium px-5 py-3">Provider</th>
                    <th className="text-left font-medium px-5 py-3">Specialty</th>
                    <th className="text-left font-medium px-5 py-3">Date · Time</th>
                    <th className="text-left font-medium px-5 py-3">Status</th>
                    <th className="text-left font-medium px-5 py-3">Source</th>
                    <th className="px-5 py-3" />
                  </tr>
                </thead>
                <tbody>
                  {rows.map((r) => (
                    <tr key={r.id} className="border-b border-border last:border-0 hover:bg-muted/40 transition-colors">
                      <td className="px-5 py-3 font-mono text-xs text-muted-foreground">{r.id}</td>
                      <td className="px-5 py-3 font-medium">{r.patient}</td>
                      <td className="px-5 py-3">{r.provider}</td>
                      <td className="px-5 py-3 text-muted-foreground">{r.specialty}</td>
                      <td className="px-5 py-3 tabular-nums">{r.date}</td>
                      <td className="px-5 py-3"><Badge variant="outline" className={`capitalize text-[10px] ${statusBadge[r.status]}`}>{r.status}</Badge></td>
                      <td className="px-5 py-3">
                        <Badge variant="outline" className={`text-[10px] ${r.source === "Agent" ? "border-primary/30 text-primary bg-primary-soft" : "text-muted-foreground"}`}>
                          {r.source}
                        </Badge>
                      </td>
                      <td className="px-5 py-3"><Button variant="ghost" size="icon" className="size-7"><MoreHorizontal className="size-3.5" /></Button></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </TabsContent>

          <TabsContent value="calendar" className="m-0 p-5">
            <div className="grid grid-cols-7 gap-2">
              {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((d) => (
                <div key={d} className="text-center text-[10px] font-semibold uppercase tracking-wider text-muted-foreground py-2">{d}</div>
              ))}
              {Array.from({ length: 35 }).map((_, i) => {
                const count = Math.floor(Math.random() * 12);
                const intensity = count / 12;
                return (
                  <div key={i} className="aspect-square rounded-lg border border-border p-2 hover:border-primary/40 transition-all cursor-pointer relative group" style={{ background: `color-mix(in oklab, var(--color-primary) ${intensity * 30}%, var(--color-card))` }}>
                    <span className="text-xs font-medium">{(i % 31) + 1}</span>
                    {count > 0 && <span className="absolute bottom-1.5 right-1.5 text-[10px] font-semibold text-primary tabular-nums">{count}</span>}
                  </div>
                );
              })}
            </div>
          </TabsContent>

          <TabsContent value="timeline" className="m-0 p-5">
            <div className="space-y-3">
              {rows.slice(0, 6).map((r) => (
                <div key={r.id} className="flex items-center gap-4 p-3 rounded-lg border border-border hover:shadow-soft transition-shadow">
                  <div className="text-xs font-mono text-muted-foreground w-20 tabular-nums">{r.date}</div>
                  <div className="size-2 rounded-full bg-primary" />
                  <div className="flex-1">
                    <p className="text-sm font-medium">{r.patient} → {r.provider}</p>
                    <p className="text-xs text-muted-foreground">{r.specialty} · {r.id}</p>
                  </div>
                  <Badge variant="outline" className={`text-[10px] capitalize ${statusBadge[r.status]}`}>{r.status}</Badge>
                </div>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </Card>
    </div>
  );
}
