import { Fragment } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/page-header";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Users, Clock, TrendingUp, Plus } from "lucide-react";

export const Route = createFileRoute("/availability")({
  head: () => ({ meta: [{ title: "Availability Center — VisionFlow Ops AI" }, { name: "description", content: "Doctor availability, time slots, and resource utilization across the health system." }] }),
  component: Availability,
});

const providers = [
  { name: "Dr. M. Patel", spec: "Cardiology", util: 84 },
  { name: "Dr. L. Yamamoto", spec: "Neurology", util: 71 },
  { name: "Dr. A. Mensah", spec: "Oncology", util: 92 },
  { name: "Dr. R. Singh", spec: "Dermatology", util: 58 },
  { name: "Dr. J. Okafor", spec: "Pediatrics", util: 77 },
  { name: "Dr. K. Larsson", spec: "Orthopedics", util: 88 },
];

const hours = ["08", "09", "10", "11", "12", "13", "14", "15", "16", "17"];

function heat(v: number) {
  if (v > 0.8) return "bg-destructive";
  if (v > 0.6) return "bg-warning";
  if (v > 0.3) return "bg-accent-teal";
  if (v > 0.05) return "bg-primary-soft";
  return "bg-muted";
}

function Availability() {
  return (
    <div className="p-6 lg:p-8 max-w-[1600px] mx-auto">
      <PageHeader
        eyebrow="Capacity"
        title="Availability Center"
        description="Real-time provider availability, slot utilization, and capacity heatmaps across the network."
        actions={<Button size="sm" className="gap-1.5 bg-primary hover:bg-primary/90"><Plus className="size-3.5" /> Block Time</Button>}
      />

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-5">
        {[
          { l: "Active Providers", v: "84", i: Users, a: "bg-primary-soft text-primary" },
          { l: "Open Slots Today", v: "1,248", i: Clock, a: "bg-accent-teal-soft text-accent-teal" },
          { l: "Utilization", v: "76%", i: TrendingUp, a: "bg-success-soft text-success" },
          { l: "Overbooked", v: "12", i: TrendingUp, a: "bg-warning-soft text-warning" },
        ].map((k) => (
          <Card key={k.l} className="p-4 shadow-soft border-border/60 flex items-center gap-3">
            <div className={`size-10 rounded-lg flex items-center justify-center ${k.a}`}>
              <k.i className="size-4" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">{k.l}</p>
              <p className="text-lg font-semibold tabular-nums">{k.v}</p>
            </div>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        <Card className="xl:col-span-2 p-5 shadow-soft border-border/60">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-semibold">Availability Heatmap</h3>
              <p className="text-xs text-muted-foreground mt-0.5">Provider × hour — today</p>
            </div>
            <div className="flex items-center gap-2 text-[10px] text-muted-foreground">
              <span>Low</span>
              <div className="flex gap-0.5">
                {["bg-muted", "bg-primary-soft", "bg-accent-teal", "bg-warning", "bg-destructive"].map((c, i) => (
                  <span key={i} className={`size-3 rounded-sm ${c}`} />
                ))}
              </div>
              <span>High</span>
            </div>
          </div>
          <div className="overflow-x-auto">
            <div className="min-w-[600px]">
              <div className="grid gap-1" style={{ gridTemplateColumns: `140px repeat(${hours.length}, 1fr)` }}>
                <div />
                {hours.map((h) => <div key={h} className="text-[10px] text-muted-foreground text-center font-medium">{h}:00</div>)}
                {providers.map((p) => (
                  <Fragment key={p.name}>
                    <div className="text-xs py-1">
                      <p className="font-medium truncate">{p.name}</p>
                      <p className="text-[10px] text-muted-foreground">{p.spec}</p>
                    </div>
                    {hours.map((h) => {
                      const v = Math.random();
                      return <div key={p.name + h} className={`aspect-square rounded ${heat(v)} hover:ring-2 hover:ring-primary/40 transition-all cursor-pointer`} title={`${p.name} ${h}:00`} />;
                    })}
                  </Fragment>
                ))}
              </div>
            </div>
          </div>
        </Card>

        <Card className="p-5 shadow-soft border-border/60">
          <h3 className="text-sm font-semibold mb-4">Resource Utilization</h3>
          <div className="space-y-3">
            {providers.map((p) => (
              <div key={p.name}>
                <div className="flex items-center justify-between text-xs mb-1.5">
                  <div>
                    <span className="font-medium">{p.name}</span>
                    <span className="text-muted-foreground ml-1.5">· {p.spec}</span>
                  </div>
                  <Badge variant="outline" className={`text-[10px] ${p.util > 85 ? "border-destructive/30 text-destructive bg-destructive-soft" : p.util > 70 ? "border-warning/30 text-warning bg-warning-soft" : "border-success/30 text-success bg-success-soft"}`}>
                    {p.util}%
                  </Badge>
                </div>
                <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                  <div className="h-full gradient-primary rounded-full" style={{ width: `${p.util}%` }} />
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
