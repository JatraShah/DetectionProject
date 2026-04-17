import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface KpiCardProps {
  label: string;
  value: string;
  icon: LucideIcon;
  hint: string;
  variant?: "primary" | "warm" | "accent" | "neutral";
  delay?: number;
}

const variants = {
  primary: "from-primary/15 to-primary/5 text-primary border-primary/30",
  warm: "from-warning/15 to-warning/5 text-warning border-warning/30",
  accent: "from-accent/15 to-accent/5 text-accent border-accent/30",
  neutral: "from-muted to-muted/50 text-foreground border-border",
};

export const KpiCard = ({ label, value, icon: Icon, hint, variant = "primary", delay = 0 }: KpiCardProps) => (
  <div
    className={cn(
      "group relative overflow-hidden rounded-2xl border bg-gradient-to-br p-5 shadow-soft transition-smooth hover:-translate-y-1 hover:shadow-elevated animate-fade-up",
      variants[variant]
    )}
    style={{ animationDelay: `${delay}ms` }}
  >
    <div className="flex items-start justify-between">
      <div>
        <p className="text-xs font-medium uppercase tracking-wide text-foreground/70">{label}</p>
        <p className="font-display mt-1 text-2xl font-bold text-foreground">{value}</p>
        <p className="mt-1 text-xs text-muted-foreground">{hint}</p>
      </div>
      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-background/60 backdrop-blur transition-smooth group-hover:scale-110">
        <Icon className="h-5 w-5" />
      </div>
    </div>
  </div>
);
