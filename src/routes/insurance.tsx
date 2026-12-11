import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/page-header";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ShieldCheck, CheckCircle2, XCircle, Clock, FileText, Plus } from "lucide-react";

export const Route = createFileRoute("/insurance")({
  head: () => ({ meta: [{ title: "Insurance Verification — VisionFlow Ops AI" }, { name: "description", content: "Real-time eligibility verification, coverage details, and claims status." }] }),
  component: Insurance,
});

const requests = [
  { id: "VER-44219", patient: "Sarah J. Chen", payer: "Aetna PPO", policy: "•••4421", status: "verified", copay: "$30", deductible: "Met" },
  { id: "VER-44218", patient: "James O'Connor", payer: "BlueCross BlueShield", policy: "•••8842", status: "verified", copay: "$45", deductible: "$1,200" },
  { id: "VER-44217", patient: "Priya Raman", payer: "United Healthcare", policy: "•••2109", status: "pending", copay: "—", deductible: "—" },
  { id: "VER-44216", patient: "Liam Walker", payer: "Cigna", policy: "•••5532", status: "failed", copay: "—", deductible: "—" },
  { id: "VER-44215", patient: "Ava Thompson", payer: "Medicare Part B", policy: "•••0098", status: "verified", copay: "$0", deductible: "Met" },
];

const statusBadge: Record<string, string> = {
  verified: "bg-success-soft text-success border-success/20",
  pending: "bg-warning-soft text-warning border-warning/20",
  failed: "bg-destructive-soft text-destructive border-destructive/20",
};

const statusIcon: Record<string, any> = { verified: CheckCircle2, pending: Clock, failed: XCircle };

function Insurance() {
  return (
    <div className="p-6 lg:p-8 max-w-[1600px] mx-auto">
      <PageHeader
        eyebrow="Eligibility"
        title="Insurance Verification"
        description="Real-time eligibility checks across payers, with automated coverage parsing and claim status."
        actions={<Button size="sm" className="gap-1.5 bg-primary hover:bg-primary/90"><Plus className="size-3.5" /> New Verification</Button>}
      />

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-5">
        {[
          { l: "Verified Today", v: "1,492", c: "success", i: CheckCircle2 },
          { l: "Pending", v: "84", c: "warning", i: Clock },
          { l: "Failed", v: "27", c: "destructive", i: XCircle },
          { l: "Avg Response", v: "1.4s", c: "primary", i: ShieldCheck },
        ].map((k) => (
          <Card key={k.l} className="p-4 shadow-soft border-border/60 flex items-center gap-3">
            <div className={`size-10 rounded-lg flex items-center justify-center ${k.c === "success" ? "bg-success-soft text-success" : k.c === "warning" ? "bg-warning-soft text-warning" : k.c === "destructive" ? "bg-destructive-soft text-destructive" : "bg-primary-soft text-primary"}`}>
              <k.i className="size-4" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">{k.l}</p>
              <p className="text-lg font-semibold tabular-nums">{k.v}</p>
            </div>
          </Card>
        ))}
      </div>

      <Card className="shadow-soft border-border/60">
        <div className="p-4 border-b border-border flex items-center justify-between">
          <h3 className="text-sm font-semibold">Verification Requests</h3>
          <Badge variant="outline" className="text-[10px]">Last 24h · 1,603 total</Badge>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="text-xs text-muted-foreground border-b border-border">
              <tr>
                <th className="text-left font-medium px-5 py-3">Request ID</th>
                <th className="text-left font-medium px-5 py-3">Patient</th>
                <th className="text-left font-medium px-5 py-3">Payer</th>
                <th className="text-left font-medium px-5 py-3">Policy</th>
                <th className="text-left font-medium px-5 py-3">Copay</th>
                <th className="text-left font-medium px-5 py-3">Deductible</th>
                <th className="text-left font-medium px-5 py-3">Status</th>
                <th className="px-5 py-3" />
              </tr>
            </thead>
            <tbody>
              {requests.map((r) => {
                const Icon = statusIcon[r.status];
                return (
                  <tr key={r.id} className="border-b border-border last:border-0 hover:bg-muted/40 transition-colors">
                    <td className="px-5 py-3 font-mono text-xs text-muted-foreground">{r.id}</td>
                    <td className="px-5 py-3 font-medium">{r.patient}</td>
                    <td className="px-5 py-3">{r.payer}</td>
                    <td className="px-5 py-3 font-mono text-xs">{r.policy}</td>
                    <td className="px-5 py-3 tabular-nums">{r.copay}</td>
                    <td className="px-5 py-3 tabular-nums">{r.deductible}</td>
                    <td className="px-5 py-3">
                      <Badge variant="outline" className={`gap-1 capitalize text-[10px] ${statusBadge[r.status]}`}>
                        <Icon className="size-3" /> {r.status}
                      </Badge>
                    </td>
                    <td className="px-5 py-3"><Button variant="ghost" size="icon" className="size-7"><FileText className="size-3.5" /></Button></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
