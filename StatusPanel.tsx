import { Camera, Cpu, Database } from "lucide-react";
import { cn } from "@/lib/utils";

const items = [
  { label: "Camera", icon: Camera, status: "Active", ok: true },
  { label: "AI Detection", icon: Cpu, status: "Running", ok: true },
  { label: "Database", icon: Database, status: "Connected", ok: true },
];

export const StatusPanel = () => {
  return (
    <div className="rounded-2xl border border-border bg-gradient-card p-6 shadow-soft">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="font-display text-lg font-semibold">System Status</h3>
        <span className="text-xs text-muted-foreground">Live</span>
      </div>
      <div className="space-y-3">
        {items.map(({ label, icon: Icon, status, ok }) => (
          <div
            key={label}
            className="group flex items-center justify-between rounded-xl border border-border/60 bg-background/40 p-3 transition-smooth hover:border-primary/40 hover:bg-background"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <Icon className="h-4 w-4" />
              </div>
              <div>
                <p className="text-sm font-medium">{label}</p>
                <p className="text-xs text-muted-foreground">{status}</p>
              </div>
            </div>
            <div className="relative">
              <span
                className={cn(
                  "pulse-dot block h-2.5 w-2.5 rounded-full",
                  ok ? "bg-success" : "bg-destructive"
                )}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
