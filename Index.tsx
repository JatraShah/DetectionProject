import { useEffect, useMemo, useState } from "react";
import { format } from "date-fns";
import {
  Activity, Box, Thermometer, Droplets, Trophy, Flame, Waves, Leaf,
  Download, Moon, Sun, Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { detections } from "@/data/detections";
import { KpiCard } from "@/components/dashboard/KpiCard";
import { StatusPanel } from "@/components/dashboard/StatusPanel";
import { DetectionsTable } from "@/components/dashboard/DetectionsTable";
import { ChartsSection } from "@/components/dashboard/ChartsSection";
import { InsightCard } from "@/components/dashboard/InsightCard";
import { toast } from "sonner";

const Index = () => {
  const [now, setNow] = useState(new Date());
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark);
  }, [isDark]);

  const stats = useMemo(() => {
    const total = detections.length;
    const avgTemp = detections.reduce((s, d) => s + d.temperature, 0) / total;
    const avgHum = detections.reduce((s, d) => s + d.humidity, 0) / total;

    const counts = new Map<string, number>();
    detections.forEach((d) => counts.set(d.object, (counts.get(d.object) ?? 0) + 1));
    const sorted = [...counts.entries()].sort((a, b) => b[1] - a[1]);
    const topObject = sorted[0];

    const hottest = detections.reduce((a, b) => (a.temperature > b.temperature ? a : b));
    const driest = detections.reduce((a, b) => (a.humidity < b.humidity ? a : b));

    return { total, avgTemp, avgHum, topObject, hottest, driest };
  }, []);

  const downloadCsv = () => {
    const header = "id,object,timestamp,temperature_c,humidity_pct";
    const rows = detections
      .map((d) => `${d.id},${d.object},${d.timestamp.toISOString()},${d.temperature},${d.humidity}`)
      .join("\n");
    const blob = new Blob([`${header}\n${rows}`], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `detections_${format(new Date(), "yyyyMMdd_HHmm")}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success("CSV exported successfully");
  };

  return (
    <main className="min-h-screen px-4 py-6 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-7xl space-y-6">

        {/* Header */}
        <header className="animate-fade-up rounded-3xl border border-border bg-gradient-card p-6 shadow-soft sm:p-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-start gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-primary shadow-glow">
                <Leaf className="h-7 w-7 text-primary-foreground" />
              </div>
              <div>
                <div className="mb-1 inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-medium text-primary">
                  <Sparkles className="h-3 w-3" />
                  AI Powered
                </div>
                <h1 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">
                  AI Environmental Monitoring Dashboard
                </h1>
                <p className="mt-1 text-sm text-muted-foreground sm:text-base">
                  Real-time Object Detection and Environmental Analysis
                </p>
              </div>
            </div>

            <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center lg:items-end lg:flex-col lg:gap-2">
              <div className="rounded-xl border border-border bg-background/50 px-4 py-2 text-right backdrop-blur">
                <p className="font-display text-lg font-semibold tabular-nums">
                  {format(now, "HH:mm:ss")}
                </p>
                <p className="text-xs text-muted-foreground">{format(now, "EEEE, MMMM d, yyyy")}</p>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" onClick={() => setIsDark((v) => !v)} className="gap-2">
                  {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
                  {isDark ? "Light" : "Dark"}
                </Button>
                <Button size="sm" onClick={downloadCsv} className="gap-2 bg-gradient-primary hover:opacity-90">
                  <Download className="h-4 w-4" />
                  Export CSV
                </Button>
              </div>
            </div>
          </div>
        </header>

        {/* KPI cards */}
        <section className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <KpiCard
            label="Total Objects Detected"
            value={String(stats.total)}
            icon={Box}
            hint="Across all sessions"
            variant="primary"
            delay={0}
          />
          <KpiCard
            label="Average Temperature"
            value={`${stats.avgTemp.toFixed(1)} °C`}
            icon={Thermometer}
            hint="Indoor environment"
            variant="warm"
            delay={80}
          />
          <KpiCard
            label="Average Humidity"
            value={`${stats.avgHum.toFixed(0)}%`}
            icon={Droplets}
            hint="Relative humidity"
            variant="accent"
            delay={160}
          />
          <KpiCard
            label="Top Detected Object"
            value={stats.topObject[0]}
            icon={Trophy}
            hint={`${stats.topObject[1]} detections`}
            variant="neutral"
            delay={240}
          />
        </section>

        {/* Charts */}
        <section>
          <ChartsSection data={detections} />
        </section>

        {/* Insights + Status */}
        <section className="grid gap-5 lg:grid-cols-3">
          <div className="space-y-4 lg:col-span-2">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-xl font-semibold">Key Insights</h2>
              <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                <Activity className="h-3.5 w-3.5 text-primary" />
                Auto-analyzed
              </span>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <InsightCard
                icon={Flame}
                label="Highest Temperature"
                value={`${stats.hottest.temperature.toFixed(1)} °C`}
                detail={`${stats.hottest.object} • ${format(stats.hottest.timestamp, "MMM d, HH:mm")}`}
                tone="warm"
                delay={0}
              />
              <InsightCard
                icon={Waves}
                label="Lowest Humidity"
                value={`${stats.driest.humidity}%`}
                detail={`${stats.driest.object} • ${format(stats.driest.timestamp, "MMM d, HH:mm")}`}
                tone="cool"
                delay={80}
              />
              <InsightCard
                icon={Trophy}
                label="Most Detected"
                value={stats.topObject[0]}
                detail={`Appeared ${stats.topObject[1]} times`}
                tone="primary"
                delay={160}
              />
              <InsightCard
                icon={Activity}
                label="Detections Today"
                value={String(
                  detections.filter(
                    (d) => d.timestamp.toDateString() === new Date().toDateString()
                  ).length
                )}
                detail="Last 24h activity"
                tone="primary"
                delay={240}
              />
            </div>
          </div>
          <StatusPanel />
        </section>

        {/* Table */}
        <section>
          <DetectionsTable data={detections} />
        </section>

        <footer className="pt-2 pb-6 text-center text-xs text-muted-foreground">
          Data source: <code className="rounded bg-muted px-1.5 py-0.5">objects.db</code> · table{" "}
          <code className="rounded bg-muted px-1.5 py-0.5">detections</code>
        </footer>
      </div>
    </main>
  );
};

export default Index;
