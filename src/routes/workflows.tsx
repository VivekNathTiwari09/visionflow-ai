import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/page-header";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Eye, Brain, CalendarPlus, Users, ShieldCheck, Bell, GitBranch, CheckCircle2, Plus, Play } from "lucide-react";

export const Route = createFileRoute("/workflows")({
  head: () => ({ meta: [{ title: "Workflow Automation — VisionFlow Ops AI" }, { name: "description", content: "Visual workflow builder for orchestrating healthcare automation across vision, intent, and APIs." }] }),
  component: Workflows,
});

const nodes = [
  { id: "vision", label: "Vision Extraction", icon: Eye, x: 60, y: 80, color: "primary" },
  { id: "intent", label: "Intent Detection", icon: Brain, x: 260, y: 80, color: "primary" },
  { id: "decision", label: "Decision Engine", icon: GitBranch, x: 460, y: 80, color: "warning" },
  { id: "appt", label: "Appointment API", icon: CalendarPlus, x: 680, y: 20, color: "teal" },
  { id: "patient", label: "Patient API", icon: Users, x: 680, y: 100, color: "teal" },
  { id: "insurance", label: "Insurance API", icon: ShieldCheck, x: 680, y: 180, color: "teal" },
  { id: "validate", label: "Validation", icon: CheckCircle2, x: 900, y: 80, color: "success" },
  { id: "notify", label: "Notification API", icon: Bell, x: 1100, y: 80, color: "teal" },
];

const edges = [
  ["vision", "intent"], ["intent", "decision"],
  ["decision", "appt"], ["decision", "patient"], ["decision", "insurance"],
  ["appt", "validate"], ["patient", "validate"], ["insurance", "validate"],
  ["validate", "notify"],
];

const colorMap: Record<string, string> = {
  primary: "var(--color-primary)",
  teal: "var(--color-accent-teal)",
  success: "var(--color-success)",
  warning: "var(--color-warning)",
};

function Workflows() {
  return (
    <div className="p-6 lg:p-8 max-w-[1600px] mx-auto">
      <PageHeader
        eyebrow="Automation"
        title="Workflow Automation Center"
        description="Design, visualize, and deploy multi-step agent workflows across your healthcare stack."
        actions={
          <>
            <Button variant="outline" size="sm" className="gap-1.5"><Plus className="size-3.5" /> New Workflow</Button>
            <Button size="sm" className="gap-1.5 bg-primary hover:bg-primary/90"><Play className="size-3.5" /> Deploy</Button>
          </>
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <Card className="lg:col-span-3 p-5 shadow-soft border-border/60">
          <h3 className="text-sm font-semibold mb-3">Node Library</h3>
          <div className="space-y-2">
            {[
              { l: "Vision Extraction", i: Eye, c: "primary" },
              { l: "Intent Detection", i: Brain, c: "primary" },
              { l: "Decision Engine", i: GitBranch, c: "warning" },
              { l: "Validation Engine", i: CheckCircle2, c: "success" },
              { l: "Appointment API", i: CalendarPlus, c: "teal" },
              { l: "Patient API", i: Users, c: "teal" },
              { l: "Insurance API", i: ShieldCheck, c: "teal" },
              { l: "Notification API", i: Bell, c: "teal" },
            ].map((n) => (
              <div key={n.l} className="flex items-center gap-2.5 p-2.5 rounded-lg border border-border hover:border-primary/40 hover:shadow-soft cursor-grab transition-all bg-card">
                <div className={`size-8 rounded-md flex items-center justify-center shrink-0 ${n.c === "primary" ? "bg-primary-soft text-primary" : n.c === "teal" ? "bg-accent-teal-soft text-accent-teal" : n.c === "success" ? "bg-success-soft text-success" : "bg-warning-soft text-warning"}`}>
                  <n.i className="size-4" />
                </div>
                <span className="text-xs font-medium">{n.l}</span>
              </div>
            ))}
          </div>
        </Card>

        <Card className="lg:col-span-9 p-0 shadow-soft border-border/60 overflow-hidden">
          <div className="p-4 border-b border-border flex items-center justify-between">
            <div>
              <h3 className="text-sm font-semibold">Patient Intake → Appointment Workflow</h3>
              <p className="text-xs text-muted-foreground mt-0.5">v2.4 · Active · 1,284 runs today</p>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="gap-1 border-success/30 text-success bg-success-soft text-[10px]">
                <span className="size-1.5 rounded-full bg-success animate-pulse-dot" /> Live
              </Badge>
            </div>
          </div>
          <div className="relative grid-bg h-[480px] overflow-auto">
            <svg width="1280" height="280" className="absolute top-12 left-4">
              {edges.map(([from, to], i) => {
                const f = nodes.find(n => n.id === from)!;
                const t = nodes.find(n => n.id === to)!;
                return (
                  <g key={i}>
                    <path d={`M ${f.x + 130} ${f.y + 28} C ${f.x + 180} ${f.y + 28}, ${t.x - 50} ${t.y + 28}, ${t.x} ${t.y + 28}`}
                          stroke="var(--color-border)" strokeWidth="2" fill="none" />
                    <path d={`M ${f.x + 130} ${f.y + 28} C ${f.x + 180} ${f.y + 28}, ${t.x - 50} ${t.y + 28}, ${t.x} ${t.y + 28}`}
                          stroke="var(--color-primary)" strokeWidth="2" fill="none" strokeDasharray="6 6" opacity="0.6" className="animate-flow" />
                  </g>
                );
              })}
              {nodes.map((n) => (
                <g key={n.id} transform={`translate(${n.x}, ${n.y})`}>
                  <rect width="130" height="56" rx="12" fill="var(--color-card)" stroke={colorMap[n.color]} strokeWidth="1.5" />
                  <rect width="4" height="56" rx="2" fill={colorMap[n.color]} />
                  <foreignObject x="14" y="14" width="116" height="28">
                    <div className="flex items-center gap-2">
                      <div className="shrink-0" style={{ color: colorMap[n.color] }}>
                        <n.icon size={14} />
                      </div>
                      <span className="text-[11px] font-medium truncate">{n.label}</span>
                    </div>
                  </foreignObject>
                </g>
              ))}
            </svg>
          </div>
        </Card>
      </div>
    </div>
  );
}
