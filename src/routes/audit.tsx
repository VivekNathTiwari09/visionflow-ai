import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/page-header";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Search, Filter, Download } from "lucide-react";

export const Route = createFileRoute("/audit")({
  head: () => ({ meta: [{ title: "Audit Logs — VisionFlow Ops AI" }, { name: "description", content: "Enterprise audit trail of every user action, agent execution, and API call." }] }),
  component: Audit,
});

const logs = [
  { ts: "2026-06-02 09:24:12", user: "Vision Agent", action: "workflow.execute", wf: "patient_intake_v2.4", api: "appointment_api.create", status: "success", ms: 1284 },
  { ts: "2026-06-02 09:24:08", user: "dr.reeves@mercy.org", action: "appointment.update", wf: "manual", api: "appointment_api.update", status: "success", ms: 412 },
  { ts: "2026-06-02 09:23:55", user: "Vision Agent", action: "insurance.verify", wf: "eligibility_check_v1.8", api: "insurance_api.verify", status: "success", ms: 1842 },
  { ts: "2026-06-02 09:23:41", user: "Vision Agent", action: "notification.send", wf: "patient_intake_v2.4", api: "notification_api.send", status: "success", ms: 218 },
  { ts: "2026-06-02 09:23:22", user: "ops.lead@mercy.org", action: "workflow.deploy", wf: "patient_intake_v2.4", api: "—", status: "success", ms: 84 },
  { ts: "2026-06-02 09:22:58", user: "Vision Agent", action: "workflow.execute", wf: "patient_intake_v2.4", api: "appointment_api.create", status: "failed", ms: 4012 },
  { ts: "2026-06-02 09:22:41", user: "Vision Agent", action: "patient.lookup", wf: "patient_sync_v1.2", api: "patient_api.search", status: "success", ms: 76 },
  { ts: "2026-06-02 09:22:18", user: "admin@mercy.org", action: "integration.connect", wf: "—", api: "billing_api", status: "success", ms: 142 },
];

const statusBadge: Record<string, string> = {
  success: "bg-success-soft text-success border-success/20",
  failed: "bg-destructive-soft text-destructive border-destructive/20",
  pending: "bg-warning-soft text-warning border-warning/20",
};

function Audit() {
  return (
    <div className="p-6 lg:p-8 max-w-[1600px] mx-auto">
      <PageHeader
        eyebrow="Compliance"
        title="Audit Logs"
        description="Immutable, timestamped record of every action across the platform. HIPAA · SOC 2 compliant."
        actions={<Button variant="outline" size="sm" className="gap-1.5"><Download className="size-3.5" /> Export</Button>}
      />

      <Card className="shadow-soft border-border/60">
        <div className="p-4 border-b border-border flex flex-wrap items-center gap-3">
          <div className="relative flex-1 min-w-[240px] max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-3.5 text-muted-foreground" />
            <Input placeholder="Search by user, action, workflow…" className="pl-8 h-9 text-sm" />
          </div>
          <Button variant="outline" size="sm" className="gap-1.5"><Filter className="size-3.5" /> Filters</Button>
          <Badge variant="outline" className="ml-auto text-[10px]">28,419 events · last 7d</Badge>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="text-xs text-muted-foreground border-b border-border">
              <tr>
                <th className="text-left font-medium px-5 py-3">Timestamp</th>
                <th className="text-left font-medium px-5 py-3">User</th>
                <th className="text-left font-medium px-5 py-3">Action</th>
                <th className="text-left font-medium px-5 py-3">Workflow</th>
                <th className="text-left font-medium px-5 py-3">API</th>
                <th className="text-left font-medium px-5 py-3">Status</th>
                <th className="text-left font-medium px-5 py-3">Duration</th>
              </tr>
            </thead>
            <tbody>
              {logs.map((l, i) => (
                <tr key={i} className="border-b border-border last:border-0 hover:bg-muted/40 transition-colors">
                  <td className="px-5 py-3 font-mono text-[11px] text-muted-foreground tabular-nums">{l.ts}</td>
                  <td className="px-5 py-3">
                    <span className={`text-xs font-medium ${l.user.includes("Agent") ? "text-primary" : ""}`}>{l.user}</span>
                  </td>
                  <td className="px-5 py-3 font-mono text-xs">{l.action}</td>
                  <td className="px-5 py-3 text-xs text-muted-foreground">{l.wf}</td>
                  <td className="px-5 py-3 font-mono text-xs text-muted-foreground">{l.api}</td>
                  <td className="px-5 py-3">
                    <Badge variant="outline" className={`capitalize text-[10px] ${statusBadge[l.status]}`}>{l.status}</Badge>
                  </td>
                  <td className="px-5 py-3 text-xs tabular-nums text-muted-foreground">{l.ms}ms</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
