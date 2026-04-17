import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface InsightCardProps {
  icon: LucideIcon;
  label: string;
  value: string;
  detail: string;
  tone: "warm" | "cool" | "primary";
  delay?: number;
}

const tones = {
  warm: "from-warning/15 to-warning/5 text-warning border-warning/30",
  cool: "from-accent/15 to-accent/5 text-accent border-accent/30",
  primary: "from-primary/15 to-primary/5 text-primary border-primary/30",
};

export const InsightCard = ({ icon: Icon, label, value, detail, tone, delay = 0 }: InsightCardProps) => (
  <div
    className={cn(
      "group relative overflow-hidden rounded-2xl border bg-gradient-to-br p-5 shadow-soft transition-smooth hover:-translate-y-1 hover:shadow-elevated animate-fade-up",
      tones[tone]
    )}
    style={{ animationDelay: `${delay}ms` }}
  >
    <div className="flex items-center gap-4">
      <div className={cn("flex h-12 w-12 items-center justify-center rounded-xl bg-background/60 backdrop-blur transition-smooth group-hover:scale-110")}>
        <Icon className="h-5 w-5" />
      </div>
      <div className="min-w-0">
        <p className="text-xs font-medium uppercase tracking-wide text-foreground/70">{label}</p>
        <p className="font-display text-2xl font-bold text-foreground">{value}</p>
        <p className="text-xs text-muted-foreground">{detail}</p>
      </div>
    </div>
  </div>
);
