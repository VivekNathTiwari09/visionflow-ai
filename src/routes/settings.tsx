import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/page-header";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";

export const Route = createFileRoute("/settings")({
  head: () => ({ meta: [{ title: "Settings — VisionFlow Ops AI" }, { name: "description", content: "Organization, agent, security, and compliance settings." }] }),
  component: SettingsPage,
});

function SettingsPage() {
  return (
    <div className="p-6 lg:p-8 max-w-4xl mx-auto">
      <PageHeader eyebrow="Configuration" title="Settings" description="Organization, agent, and compliance preferences." />

      <div className="space-y-4">
        <Card className="p-6 shadow-soft border-border/60">
          <h3 className="text-sm font-semibold mb-1">Organization</h3>
          <p className="text-xs text-muted-foreground mb-5">Mercy Health System · Enterprise plan</p>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label className="text-xs">Display name</Label>
              <Input defaultValue="Mercy Health System" />
            </div>
            <div className="space-y-1.5">
              <Label className="text-xs">Workspace ID</Label>
              <Input defaultValue="ws_mercy_8842" disabled className="font-mono text-xs" />
            </div>
          </div>
        </Card>

        <Card className="p-6 shadow-soft border-border/60">
          <h3 className="text-sm font-semibold mb-5">Agent Behavior</h3>
          <div className="space-y-4">
            {[
              { l: "Auto-execute high-confidence workflows", d: "Threshold > 0.95 confidence", v: true },
              { l: "Require approval for cancellations", d: "Human-in-the-loop for destructive actions", v: true },
              { l: "Real-time activity notifications", d: "Push events to ops channel", v: false },
              { l: "PHI redaction in logs", d: "Mask sensitive fields in audit trail", v: true },
            ].map((s) => (
              <div key={s.l} className="flex items-start justify-between gap-4 pb-4 border-b border-border last:border-0 last:pb-0">
                <div>
                  <p className="text-sm font-medium">{s.l}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">{s.d}</p>
                </div>
                <Switch defaultChecked={s.v} />
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-6 shadow-soft border-border/60">
          <h3 className="text-sm font-semibold mb-1">Compliance</h3>
          <p className="text-xs text-muted-foreground mb-5">Active certifications and frameworks</p>
          <div className="flex flex-wrap gap-2">
            {["HIPAA", "SOC 2 Type II", "HITRUST", "GDPR", "ISO 27001"].map((c) => (
              <Badge key={c} variant="outline" className="border-success/30 text-success bg-success-soft">{c} ✓</Badge>
            ))}
          </div>
        </Card>

        <div className="flex justify-end gap-2">
          <Button variant="outline">Cancel</Button>
          <Button className="bg-primary hover:bg-primary/90">Save changes</Button>
        </div>
      </div>
    </div>
  );
}
