import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/page-header";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CalendarPlus, Users, ShieldCheck, Bell, Calendar, Building2, Receipt, Plus, Settings } from "lucide-react";

export const Route = createFileRoute("/integrations")({
  head: () => ({ meta: [{ title: "API Integrations — VisionFlow Ops AI" }, { name: "description", content: "Connected services, health, and request volume across the healthcare API surface." }] }),
  component: Integrations,
});

const apis = [
  { name: "Appointment API", icon: CalendarPlus, status: "healthy", latency: 98, health: 99, sync: "12s ago", volume: "12.4k", color: "primary" },
  { name: "Patient API", icon: Users, status: "healthy", latency: 76, health: 99, sync: "8s ago", volume: "8.2k", color: "teal" },
  { name: "Insurance API", icon: ShieldCheck, status: "degraded", latency: 318, health: 94, sync: "21s ago", volume: "4.1k", color: "warning" },
  { name: "Notification API", icon: Bell, status: "healthy", latency: 212, health: 99, sync: "5s ago", volume: "18.7k", color: "teal" },
  { name: "Calendar API", icon: Calendar, status: "healthy", latency: 142, health: 99, sync: "11s ago", volume: "6.8k", color: "primary" },
  { name: "CRM API", icon: Building2, status: "healthy", latency: 184, health: 98, sync: "14s ago", volume: "3.2k", color: "primary" },
  { name: "Billing API", icon: Receipt, status: "healthy", latency: 256, health: 97, sync: "18s ago", volume: "2.1k", color: "primary" },
];

const statusBadge: Record<string, string> = {
  healthy: "bg-success-soft text-success border-success/20",
  degraded: "bg-warning-soft text-warning border-warning/20",
  down: "bg-destructive-soft text-destructive border-destructive/20",
};

function Integrations() {
  return (
    <div className="p-6 lg:p-8 max-w-[1600px] mx-auto">
      <PageHeader
        eyebrow="Connections"
        title="API Integration Hub"
        description="Manage every external service the agent orchestrates. Health, latency, and volume in real time."
        actions={<Button size="sm" className="gap-1.5 bg-primary hover:bg-primary/90"><Plus className="size-3.5" /> Connect Service</Button>}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {apis.map((api) => (
          <Card key={api.name} className="p-5 shadow-soft border-border/60 hover:shadow-elevated transition-all group">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className={`size-11 rounded-xl flex items-center justify-center ${api.color === "primary" ? "bg-primary-soft text-primary" : api.color === "teal" ? "bg-accent-teal-soft text-accent-teal" : "bg-warning-soft text-warning"}`}>
                  <api.icon className="size-5" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold">{api.name}</h3>
                  <p className="text-[11px] text-muted-foreground">REST · v2 · OAuth 2.0</p>
                </div>
              </div>
              <Badge variant="outline" className={`capitalize text-[10px] gap-1 ${statusBadge[api.status]}`}>
                <span className={`size-1.5 rounded-full ${api.status === "healthy" ? "bg-success" : api.status === "degraded" ? "bg-warning" : "bg-destructive"} ${api.status === "healthy" ? "animate-pulse-dot" : ""}`} />
                {api.status}
              </Badge>
            </div>

            <div className="grid grid-cols-3 gap-2 mb-4">
              <div>
                <p className="text-[10px] uppercase tracking-wider text-muted-foreground">Latency</p>
                <p className="text-sm font-semibold tabular-nums mt-0.5">{api.latency}<span className="text-[10px] text-muted-foreground ml-0.5">ms</span></p>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-wider text-muted-foreground">Health</p>
                <p className="text-sm font-semibold tabular-nums mt-0.5">{api.health}<span className="text-[10px] text-muted-foreground ml-0.5">%</span></p>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-wider text-muted-foreground">Volume</p>
                <p className="text-sm font-semibold tabular-nums mt-0.5">{api.volume}</p>
              </div>
            </div>

            <div className="h-1 bg-muted rounded-full overflow-hidden mb-3">
              <div className={`h-full rounded-full ${api.health >= 98 ? "bg-success" : api.health >= 95 ? "bg-warning" : "bg-destructive"}`} style={{ width: `${api.health}%` }} />
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-border">
              <span className="text-[11px] text-muted-foreground">Last sync · {api.sync}</span>
              <Button variant="ghost" size="sm" className="h-7 px-2 text-xs gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                <Settings className="size-3" /> Configure
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
