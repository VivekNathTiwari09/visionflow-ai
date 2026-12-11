import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/page-header";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Activity, CheckCircle2, AlertTriangle, Clock, Zap } from "lucide-react";
import { Area, AreaChart, CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

export const Route = createFileRoute("/monitoring")({
  head: () => ({ meta: [{ title: "Agent Monitoring — VisionFlow Ops AI" }, { name: "description", content: "Enterprise observability: agent health, throughput, errors, and live workflow telemetry." }] }),
  component: Monitoring,
});

const throughput = Array.from({ length: 30 }).map((_, i) => ({
  t: i,
  rps: 40 + Math.round(Math.sin(i / 3) * 14 + Math.random() * 8),
  errors: Math.max(0, Math.round(Math.sin(i / 4) * 2 + Math.random() * 1.5)),
}));

const latency = Array.from({ length: 30 }).map((_, i) => ({
  t: i,
  p50: 80 + Math.round(Math.sin(i / 3) * 12),
  p95: 220 + Math.round(Math.cos(i / 2) * 60),
  p99: 380 + Math.round(Math.sin(i / 2) * 90),
}));

const tooltipStyle = {
  backgroundColor: "var(--color-card)",
  border: "1px solid var(--color-border)",
  borderRadius: "8px",
  fontSize: "12px",
  boxShadow: "var(--shadow-elevated)",
};

function Monitoring() {
  return (
    <div className="p-6 lg:p-8 max-w-[1600px] mx-auto">
      <PageHeader
        eyebrow="Observability"
        title="Agent Monitoring Center"
        description="Real-time telemetry across every agent execution, API call, and workflow run."
      />

      <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mb-5">
        {[
          { l: "Agent Health", v: "99.9%", i: Activity, c: "success" },
          { l: "Success Rate", v: "98.6%", i: CheckCircle2, c: "success" },
          { l: "Avg Time", v: "1.4s", i: Clock, c: "primary" },
          { l: "Failures (24h)", v: "27", i: AlertTriangle, c: "warning" },
          { l: "API Errors", v: "0.3%", i: Zap, c: "destructive" },
        ].map((k) => (
          <Card key={k.l} className="p-4 shadow-soft border-border/60 flex items-center gap-3">
            <div className={`size-10 rounded-lg flex items-center justify-center ${k.c === "success" ? "bg-success-soft text-success" : k.c === "warning" ? "bg-warning-soft text-warning" : k.c === "destructive" ? "bg-destructive-soft text-destructive" : "bg-primary-soft text-primary"}`}>
              <k.i className="size-4" />
            </div>
            <div>
              <p className="text-[11px] text-muted-foreground">{k.l}</p>
              <p className="text-lg font-semibold tabular-nums">{k.v}</p>
            </div>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <Card className="p-5 shadow-soft border-border/60">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-semibold">Throughput</h3>
              <p className="text-xs text-muted-foreground mt-0.5">Requests / second · last 30 min</p>
            </div>
            <Badge variant="outline" className="gap-1 border-success/30 text-success bg-success-soft text-[10px]">
              <span className="size-1.5 rounded-full bg-success animate-pulse-dot" /> Live
            </Badge>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={throughput} margin={{ left: -10 }}>
                <defs>
                  <linearGradient id="th" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="var(--color-primary)" stopOpacity={0.4} />
                    <stop offset="100%" stopColor="var(--color-primary)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="var(--color-border)" strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="t" stroke="var(--color-muted-foreground)" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="var(--color-muted-foreground)" fontSize={11} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={tooltipStyle} />
                <Area type="monotone" dataKey="rps" stroke="var(--color-primary)" fill="url(#th)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="p-5 shadow-soft border-border/60">
          <div className="mb-4">
            <h3 className="text-sm font-semibold">Latency Distribution</h3>
            <p className="text-xs text-muted-foreground mt-0.5">p50 · p95 · p99 (ms)</p>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={latency} margin={{ left: -10 }}>
                <CartesianGrid stroke="var(--color-border)" strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="t" stroke="var(--color-muted-foreground)" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="var(--color-muted-foreground)" fontSize={11} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={tooltipStyle} />
                <Line type="monotone" dataKey="p50" stroke="var(--color-success)" strokeWidth={2} dot={false} />
                <Line type="monotone" dataKey="p95" stroke="var(--color-warning)" strokeWidth={2} dot={false} />
                <Line type="monotone" dataKey="p99" stroke="var(--color-destructive)" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="lg:col-span-2 p-5 shadow-soft border-border/60">
          <h3 className="text-sm font-semibold mb-4">Live Agent Activity</h3>
          <div className="space-y-2 max-h-72 overflow-y-auto">
            {Array.from({ length: 10 }).map((_, i) => {
              const ok = Math.random() > 0.15;
              return (
                <div key={i} className="flex items-center gap-3 p-2.5 rounded-lg border border-border hover:bg-muted/40 transition-colors">
                  <span className={`size-2 rounded-full ${ok ? "bg-success animate-pulse-dot" : "bg-destructive"}`} />
                  <span className="text-[11px] font-mono text-muted-foreground tabular-nums w-20">{String(new Date().getHours()).padStart(2, "0")}:{String(Math.floor(Math.random() * 60)).padStart(2, "0")}:{String(Math.floor(Math.random() * 60)).padStart(2, "0")}</span>
                  <span className="text-xs font-medium flex-1 truncate">
                    {ok ? "Workflow executed" : "Workflow failed"} · run_id={Math.random().toString(36).slice(2, 8)}
                  </span>
                  <Badge variant="outline" className={`text-[10px] ${ok ? "border-success/30 text-success bg-success-soft" : "border-destructive/30 text-destructive bg-destructive-soft"}`}>
                    {ok ? `${Math.floor(800 + Math.random() * 1200)}ms` : "ERR_TIMEOUT"}
                  </Badge>
                </div>
              );
            })}
          </div>
        </Card>
      </div>
    </div>
  );
}
