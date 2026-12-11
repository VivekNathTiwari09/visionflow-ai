import { createFileRoute } from "@tanstack/react-router";
import {
  Activity,
  CalendarCheck,
  CalendarPlus,
  CalendarX,
  ShieldCheck,
  Sparkles,
  Clock,
  Zap,
  ArrowUpRight,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Eye,
} from "lucide-react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { PageHeader } from "@/components/page-header";
import { KpiCard } from "@/components/kpi-card";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Operations Dashboard — VisionFlow Ops AI" },
      { name: "description", content: "Executive operations center for healthcare automation: KPIs, agent activity, and workflow performance." },
    ],
  }),
  component: DashboardPage,
});

const trendData = Array.from({ length: 14 }).map((_, i) => ({
  day: `D${i + 1}`,
  automated: 220 + Math.round(Math.sin(i / 1.6) * 60 + i * 14),
  manual: 90 + Math.round(Math.cos(i / 2) * 18),
}));

const agentPerf = [
  { name: "Vision", value: 98.4 },
  { name: "Intent", value: 96.1 },
  { name: "Routing", value: 99.2 },
  { name: "Appt API", value: 97.8 },
  { name: "Insurance", value: 94.6 },
  { name: "Notify", value: 99.7 },
];

const apptStats = [
  { week: "W1", created: 412, updated: 188, cancelled: 42 },
  { week: "W2", created: 467, updated: 211, cancelled: 38 },
  { week: "W3", created: 523, updated: 232, cancelled: 51 },
  { week: "W4", created: 588, updated: 270, cancelled: 47 },
];

const workflowDist = [
  { name: "Appointment Ops", value: 42, color: "var(--color-primary)" },
  { name: "Insurance Verify", value: 24, color: "var(--color-accent-teal)" },
  { name: "Patient Sync", value: 18, color: "var(--color-success)" },
  { name: "Notifications", value: 16, color: "var(--color-warning)" },
];

const activity = [
  { t: "00:12s", title: "Vision extraction completed", detail: "Cleveland Clinic intake form • 14 fields", status: "success", icon: Eye },
  { t: "00:31s", title: "Intent detected: Schedule Appointment", detail: "Confidence 0.97 • Routing to Appointment API", status: "info", icon: Sparkles },
  { t: "00:45s", title: "Appointment created", detail: "Dr. M. Patel • Cardiology • Mar 14, 09:30", status: "success", icon: CheckCircle2 },
  { t: "01:02s", title: "Insurance verification in progress", detail: "Aetna PPO • Policy ending 4421", status: "running", icon: Loader2 },
  { t: "01:18s", title: "Eligibility confirmed", detail: "Coverage active • Copay $30 • Deductible met", status: "success", icon: ShieldCheck },
  { t: "01:24s", title: "Notification dispatched", detail: "SMS + Email confirmation sent to patient", status: "success", icon: CheckCircle2 },
  { t: "01:41s", title: "Workflow degraded", detail: "Notification API p95 latency 1.8s", status: "warning", icon: AlertCircle },
];

const statusStyles: Record<string, string> = {
  success: "bg-success-soft text-success border-success/20",
  info: "bg-primary-soft text-primary border-primary/20",
  running: "bg-accent-teal-soft text-accent-teal border-accent-teal/20",
  warning: "bg-warning-soft text-warning border-warning/20",
};

const tooltipStyle = {
  backgroundColor: "var(--color-card)",
  border: "1px solid var(--color-border)",
  borderRadius: "8px",
  fontSize: "12px",
  boxShadow: "var(--shadow-elevated)",
};

function DashboardPage() {
  return (
    <div className="p-6 lg:p-8 max-w-[1600px] mx-auto">
      <PageHeader
        eyebrow="Operations Center"
        title="Good morning, Dr. Reeves"
        description="Your AI agent processed 1,284 healthcare workflows in the last 24 hours across 7 connected systems."
        actions={
          <>
            <Button variant="outline" size="sm" className="gap-1.5">
              <Clock className="size-3.5" /> Last 24h
            </Button>
            <Button size="sm" className="gap-1.5 bg-primary hover:bg-primary/90">
              <Sparkles className="size-3.5" /> Launch Agent
            </Button>
          </>
        }
      />

      {/* KPI grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <KpiCard label="Requests Processed" value="12,847" delta={18.2} hint="Last 7d" icon={Activity} accent="primary" />
        <KpiCard label="Appointments Created" value="2,164" delta={12.4} hint="Today" icon={CalendarPlus} accent="teal" />
        <KpiCard label="Appointments Updated" value="891" delta={4.1} hint="Today" icon={CalendarCheck} accent="success" />
        <KpiCard label="Appointments Cancelled" value="173" delta={-7.8} hint="Today" icon={CalendarX} accent="destructive" />
        <KpiCard label="Insurance Verifications" value="1,492" delta={22.6} hint="Today" icon={ShieldCheck} accent="teal" />
        <KpiCard label="Automation Success Rate" value="98.6%" delta={0.4} hint="30d avg" icon={CheckCircle2} accent="success" />
        <KpiCard label="Time Saved" value="847 hrs" delta={31.0} hint="This month" icon={Clock} accent="warning" />
        <KpiCard label="Operational Efficiency" value="+42%" delta={6.1} hint="vs baseline" icon={Zap} accent="primary" />
      </div>

      {/* Charts row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mt-6">
        <Card className="lg:col-span-2 p-5 shadow-soft border-border/60">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h3 className="text-sm font-semibold">Automation Activity Trend</h3>
              <p className="text-xs text-muted-foreground mt-0.5">Automated vs manual interventions, last 14 days</p>
            </div>
            <Badge variant="outline" className="text-[10px] gap-1 border-success/30 text-success">
              <span className="size-1.5 rounded-full bg-success" /> Live
            </Badge>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={trendData} margin={{ left: -10, right: 4, top: 4 }}>
                <defs>
                  <linearGradient id="g1" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="var(--color-primary)" stopOpacity={0.35} />
                    <stop offset="100%" stopColor="var(--color-primary)" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="g2" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="var(--color-accent-teal)" stopOpacity={0.25} />
                    <stop offset="100%" stopColor="var(--color-accent-teal)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="var(--color-border)" strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="day" stroke="var(--color-muted-foreground)" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="var(--color-muted-foreground)" fontSize={11} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={tooltipStyle} />
                <Area type="monotone" dataKey="automated" stroke="var(--color-primary)" fill="url(#g1)" strokeWidth={2} />
                <Area type="monotone" dataKey="manual" stroke="var(--color-accent-teal)" fill="url(#g2)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="p-5 shadow-soft border-border/60">
          <div className="mb-4">
            <h3 className="text-sm font-semibold">Workflow Distribution</h3>
            <p className="text-xs text-muted-foreground mt-0.5">Active workflows by category</p>
          </div>
          <div className="h-44">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={workflowDist} dataKey="value" nameKey="name" innerRadius={48} outerRadius={72} paddingAngle={3} strokeWidth={0}>
                  {workflowDist.map((entry, i) => (<Cell key={i} fill={entry.color} />))}
                </Pie>
                <Tooltip contentStyle={tooltipStyle} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="space-y-2 mt-2">
            {workflowDist.map((w) => (
              <div key={w.name} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <span className="size-2 rounded-sm" style={{ background: w.color }} />
                  <span className="text-muted-foreground">{w.name}</span>
                </div>
                <span className="font-medium tabular-nums">{w.value}%</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Charts row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mt-4">
        <Card className="p-5 shadow-soft border-border/60">
          <div className="mb-4">
            <h3 className="text-sm font-semibold">Agent Performance</h3>
            <p className="text-xs text-muted-foreground mt-0.5">Success rate by stage</p>
          </div>
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={agentPerf} margin={{ left: -10, right: 4 }}>
                <CartesianGrid stroke="var(--color-border)" strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" stroke="var(--color-muted-foreground)" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="var(--color-muted-foreground)" fontSize={11} domain={[80, 100]} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={tooltipStyle} />
                <Bar dataKey="value" fill="var(--color-primary)" radius={[6, 6, 0, 0]} maxBarSize={32} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="p-5 shadow-soft border-border/60">
          <div className="mb-4">
            <h3 className="text-sm font-semibold">Appointment Statistics</h3>
            <p className="text-xs text-muted-foreground mt-0.5">Created · updated · cancelled</p>
          </div>
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={apptStats} margin={{ left: -10, right: 4 }}>
                <CartesianGrid stroke="var(--color-border)" strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="week" stroke="var(--color-muted-foreground)" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="var(--color-muted-foreground)" fontSize={11} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={tooltipStyle} />
                <Bar dataKey="created" stackId="a" fill="var(--color-primary)" radius={[0, 0, 0, 0]} />
                <Bar dataKey="updated" stackId="a" fill="var(--color-accent-teal)" />
                <Bar dataKey="cancelled" stackId="a" fill="var(--color-destructive)" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="p-5 shadow-soft border-border/60">
          <div className="mb-4 flex items-start justify-between">
            <div>
              <h3 className="text-sm font-semibold">System Health</h3>
              <p className="text-xs text-muted-foreground mt-0.5">All systems operational</p>
            </div>
            <Badge className="bg-success-soft text-success border-0 text-[10px]">99.98% uptime</Badge>
          </div>
          <div className="space-y-3">
            {[
              { name: "Vision Agent", v: 99.9, latency: "142ms" },
              { name: "Appointment API", v: 99.8, latency: "98ms" },
              { name: "Insurance API", v: 98.4, latency: "318ms" },
              { name: "Patient API", v: 99.6, latency: "76ms" },
              { name: "Notification API", v: 99.9, latency: "212ms" },
            ].map((s) => (
              <div key={s.name}>
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className="font-medium">{s.name}</span>
                  <span className="text-muted-foreground tabular-nums">{s.latency}</span>
                </div>
                <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                  <div className="h-full rounded-full gradient-primary" style={{ width: `${s.v}%` }} />
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Activity feed */}
      <Card className="mt-4 shadow-soft border-border/60">
        <div className="p-5 border-b border-border flex items-center justify-between">
          <div>
            <h3 className="text-sm font-semibold">AI Agent Activity Feed</h3>
            <p className="text-xs text-muted-foreground mt-0.5">Real-time execution timeline · streaming</p>
          </div>
          <Button variant="ghost" size="sm" className="text-xs gap-1">
            View all <ArrowUpRight className="size-3.5" />
          </Button>
        </div>
        <div className="divide-y divide-border">
          {activity.map((a, i) => (
            <div key={i} className="px-5 py-3.5 flex items-start gap-4 hover:bg-muted/40 transition-colors">
              <div className="text-[11px] text-muted-foreground tabular-nums w-14 pt-0.5 font-medium">{a.t}</div>
              <div className={`size-7 rounded-md border flex items-center justify-center shrink-0 ${statusStyles[a.status]}`}>
                <a.icon className={`size-3.5 ${a.status === "running" ? "animate-spin" : ""}`} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium leading-tight">{a.title}</p>
                <p className="text-xs text-muted-foreground mt-0.5">{a.detail}</p>
              </div>
              <Badge variant="outline" className={`text-[10px] capitalize ${statusStyles[a.status]}`}>
                {a.status}
              </Badge>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
