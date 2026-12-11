import { createFileRoute } from "@tanstack/react-router";
import {
  Upload,
  Camera,
  Image as ImageIcon,
  Play,
  Eye,
  Brain,
  Cpu,
  GitBranch,
  Zap,
  ShieldCheck,
  CheckCircle2,
  Sparkles,
  Copy,
  RefreshCw,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { PageHeader } from "@/components/page-header";
import { Progress } from "@/components/ui/progress";

export const Route = createFileRoute("/vision-agent")({
  head: () => ({
    meta: [
      { title: "Vision Agent Workspace — VisionFlow Ops AI" },
      { name: "description", content: "Capture screens, extract structured healthcare data, detect intent, and orchestrate API actions with the Vision Agent." },
    ],
  }),
  component: VisionAgent,
});

const pipeline = [
  { name: "Vision Analysis", icon: Eye, status: "done", ms: 142 },
  { name: "Data Extraction", icon: Cpu, status: "done", ms: 318 },
  { name: "Intent Detection", icon: Brain, status: "done", ms: 96 },
  { name: "Workflow Routing", icon: GitBranch, status: "active", ms: 0 },
  { name: "API Execution", icon: Zap, status: "pending", ms: 0 },
  { name: "Response Validation", icon: ShieldCheck, status: "pending", ms: 0 },
];

const fields = [
  { k: "patient_name", v: "Sarah J. Chen", c: 0.99 },
  { k: "dob", v: "1987-04-12", c: 0.98 },
  { k: "mrn", v: "MRN-884219", c: 0.97 },
  { k: "provider", v: "Dr. Michael Patel, MD", c: 0.96 },
  { k: "specialty", v: "Cardiology", c: 0.99 },
  { k: "appointment_date", v: "2026-06-14T09:30:00Z", c: 0.94 },
  { k: "insurance_payer", v: "Aetna PPO", c: 0.95 },
  { k: "policy_id", v: "AET-•••4421", c: 0.93 },
];

const json = `{
  "intent": "schedule_appointment",
  "confidence": 0.974,
  "patient": {
    "name": "Sarah J. Chen",
    "dob": "1987-04-12",
    "mrn": "MRN-884219"
  },
  "appointment": {
    "provider": "Dr. Michael Patel",
    "specialty": "Cardiology",
    "datetime": "2026-06-14T09:30:00Z",
    "duration_min": 30
  },
  "insurance": {
    "payer": "Aetna PPO",
    "policy_id": "AET-••••4421"
  },
  "routing": {
    "primary": "appointment_api.create",
    "followup": ["insurance_api.verify", "notification_api.send"]
  }
}`;

function StageNode({ name, icon: Icon, status, ms, isLast }: any) {
  const styles = {
    done: "bg-success-soft border-success/30 text-success",
    active: "bg-primary-soft border-primary/40 text-primary shadow-glow",
    pending: "bg-muted border-border text-muted-foreground",
  }[status as "done" | "active" | "pending"];

  return (
    <div className="flex items-center gap-3">
      <div className="flex flex-col items-center gap-2 min-w-[120px]">
        <div className={`relative size-14 rounded-2xl border-2 flex items-center justify-center ${styles}`}>
          <Icon className={`size-5 ${status === "active" ? "animate-pulse-dot" : ""}`} strokeWidth={2} />
          {status === "active" && (
            <span className="absolute -top-1 -right-1 size-3 rounded-full bg-primary border-2 border-card animate-pulse-dot" />
          )}
        </div>
        <div className="text-center">
          <p className="text-xs font-medium leading-tight">{name}</p>
          <p className="text-[10px] text-muted-foreground tabular-nums mt-0.5">
            {status === "done" ? `${ms}ms` : status === "active" ? "running…" : "queued"}
          </p>
        </div>
      </div>
      {!isLast && (
        <svg width="36" height="2" className="shrink-0 -mt-6">
          <line
            x1="0" y1="1" x2="36" y2="1"
            stroke={status === "done" ? "var(--color-success)" : "var(--color-border)"}
            strokeWidth="2"
            strokeDasharray={status === "active" ? "4 4" : undefined}
            className={status === "active" ? "animate-flow" : ""}
          />
        </svg>
      )}
    </div>
  );
}

function VisionAgent() {
  return (
    <div className="p-6 lg:p-8 max-w-[1600px] mx-auto">
      <PageHeader
        eyebrow="Flagship Workspace"
        title="Vision Agent Workspace"
        description="Capture any healthcare screen — intake forms, EHR records, scheduling UIs — and let the agent extract, understand, and orchestrate."
        actions={
          <>
            <Button variant="outline" size="sm" className="gap-1.5">
              <RefreshCw className="size-3.5" /> Reset
            </Button>
            <Button size="sm" className="gap-1.5 bg-primary hover:bg-primary/90">
              <Play className="size-3.5" /> Run Pipeline
            </Button>
          </>
        }
      />

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
        {/* LEFT: Capture */}
        <div className="xl:col-span-3 space-y-4">
          <Card className="p-5 shadow-soft border-border/60">
            <h3 className="text-sm font-semibold mb-3">Screen Capture</h3>
            <div className="relative rounded-xl border-2 border-dashed border-border hover:border-primary/50 hover:bg-primary-soft/30 transition-colors p-6 text-center cursor-pointer group">
              <div className="size-12 mx-auto rounded-xl bg-primary-soft text-primary flex items-center justify-center mb-3 group-hover:scale-105 transition-transform">
                <Upload className="size-5" />
              </div>
              <p className="text-sm font-medium">Drop screenshot</p>
              <p className="text-xs text-muted-foreground mt-1">PNG, JPG up to 20MB</p>
            </div>
            <div className="grid grid-cols-2 gap-2 mt-3">
              <Button variant="outline" size="sm" className="gap-1.5 text-xs">
                <Camera className="size-3.5" /> Capture
              </Button>
              <Button variant="outline" size="sm" className="gap-1.5 text-xs">
                <ImageIcon className="size-3.5" /> Region
              </Button>
            </div>
          </Card>

          <Card className="p-5 shadow-soft border-border/60">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-semibold">Recent Captures</h3>
              <Badge variant="outline" className="text-[10px]">12</Badge>
            </div>
            <div className="space-y-2">
              {[
                { label: "Intake Form #884219", time: "2m ago", ok: true },
                { label: "EHR Patient Record", time: "14m ago", ok: true },
                { label: "Scheduling Grid", time: "32m ago", ok: true },
                { label: "Insurance Card Scan", time: "1h ago", ok: false },
              ].map((c, i) => (
                <div key={i} className="flex items-center gap-2 p-2 rounded-lg hover:bg-muted/60 cursor-pointer transition-colors">
                  <div className="size-9 rounded-md bg-gradient-to-br from-primary-soft to-accent-teal-soft border border-border flex items-center justify-center shrink-0">
                    <ImageIcon className="size-3.5 text-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-medium truncate">{c.label}</p>
                    <p className="text-[10px] text-muted-foreground">{c.time}</p>
                  </div>
                  <span className={`size-1.5 rounded-full ${c.ok ? "bg-success" : "bg-warning"}`} />
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* CENTER: Pipeline */}
        <div className="xl:col-span-6 space-y-4">
          <Card className="p-5 shadow-soft border-border/60">
            <div className="flex items-center justify-between mb-3">
              <div>
                <h3 className="text-sm font-semibold">Image Preview</h3>
                <p className="text-xs text-muted-foreground mt-0.5">Intake form • 1,284 × 1,612</p>
              </div>
              <Badge className="bg-success-soft text-success border-0 gap-1">
                <CheckCircle2 className="size-3" /> Loaded
              </Badge>
            </div>
            <div className="relative rounded-xl bg-gradient-to-br from-primary-soft via-card to-accent-teal-soft border border-border overflow-hidden h-56 grid-bg">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div className="size-14 mx-auto rounded-2xl gradient-primary flex items-center justify-center shadow-glow mb-2">
                    <Eye className="size-6 text-white" />
                  </div>
                  <p className="text-sm font-medium">Vision analysis in progress</p>
                  <p className="text-xs text-muted-foreground mt-0.5">Detected 14 fields · 3 regions</p>
                </div>
              </div>
              {/* Detection overlays */}
              <div className="absolute top-8 left-12 w-32 h-6 border-2 border-primary rounded bg-primary/10" />
              <div className="absolute top-20 left-24 w-40 h-6 border-2 border-accent-teal rounded bg-accent-teal/10" />
              <div className="absolute bottom-10 right-16 w-36 h-12 border-2 border-success rounded bg-success/10" />
            </div>
          </Card>

          <Card className="p-5 shadow-soft border-border/60">
            <div className="flex items-center justify-between mb-5">
              <div>
                <h3 className="text-sm font-semibold">AI Processing Pipeline</h3>
                <p className="text-xs text-muted-foreground mt-0.5">6-stage agent execution</p>
              </div>
              <Badge variant="outline" className="text-[10px] gap-1 border-primary/30 text-primary">
                <span className="size-1.5 rounded-full bg-primary animate-pulse-dot" /> Running
              </Badge>
            </div>
            <div className="flex items-start overflow-x-auto pb-2">
              {pipeline.map((s, i) => (
                <StageNode key={s.name} {...s} isLast={i === pipeline.length - 1} />
              ))}
            </div>
            <div className="mt-5 pt-4 border-t border-border">
              <div className="flex items-center justify-between text-xs mb-2">
                <span className="text-muted-foreground">Overall progress</span>
                <span className="font-medium tabular-nums">3 / 6 stages • 556ms</span>
              </div>
              <Progress value={50} className="h-1.5" />
            </div>
          </Card>
        </div>

        {/* RIGHT: Results */}
        <div className="xl:col-span-3 space-y-4">
          <Card className="p-5 shadow-soft border-border/60">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-semibold">Detected Intent</h3>
              <Badge className="bg-primary-soft text-primary border-0 text-[10px]">0.97</Badge>
            </div>
            <div className="rounded-lg bg-gradient-to-br from-primary-soft to-accent-teal-soft p-3 border border-primary/10">
              <div className="flex items-center gap-2 mb-1">
                <Sparkles className="size-3.5 text-primary" />
                <span className="text-xs font-semibold">Schedule Appointment</span>
              </div>
              <p className="text-[11px] text-muted-foreground leading-relaxed">
                Patient intake → cardiology scheduling → insurance verification
              </p>
            </div>
          </Card>

          <Card className="p-5 shadow-soft border-border/60">
            <h3 className="text-sm font-semibold mb-3">Extracted Fields</h3>
            <div className="space-y-2 max-h-64 overflow-y-auto pr-1">
              {fields.map((f) => (
                <div key={f.k} className="text-xs">
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground font-mono text-[10px]">{f.k}</span>
                    <span className={`tabular-nums text-[10px] font-medium ${f.c >= 0.95 ? "text-success" : "text-warning"}`}>
                      {(f.c * 100).toFixed(0)}%
                    </span>
                  </div>
                  <p className="font-medium truncate mt-0.5">{f.v}</p>
                </div>
              ))}
            </div>
          </Card>

          <Card className="p-5 shadow-soft border-border/60">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-semibold">Generated JSON</h3>
              <Button variant="ghost" size="icon" className="size-6">
                <Copy className="size-3" />
              </Button>
            </div>
            <pre className="text-[10px] font-mono leading-relaxed bg-muted/60 rounded-lg p-3 overflow-x-auto max-h-64 overflow-y-auto text-foreground/80">
{json}
            </pre>
          </Card>

          <Card className="p-5 shadow-soft border-border/60">
            <h3 className="text-sm font-semibold mb-3">Confidence Score</h3>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-semibold tabular-nums text-gradient-primary">97.4</span>
              <span className="text-sm text-muted-foreground">/ 100</span>
            </div>
            <div className="mt-3 space-y-2">
              {[
                { l: "Vision quality", v: 99 },
                { l: "Field accuracy", v: 96 },
                { l: "Intent match", v: 97 },
              ].map((m) => (
                <div key={m.l}>
                  <div className="flex justify-between text-[10px] mb-1">
                    <span className="text-muted-foreground">{m.l}</span>
                    <span className="font-medium tabular-nums">{m.v}%</span>
                  </div>
                  <div className="h-1 bg-muted rounded-full overflow-hidden">
                    <div className="h-full gradient-primary rounded-full" style={{ width: `${m.v}%` }} />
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
