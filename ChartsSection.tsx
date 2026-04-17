import { useMemo, useState } from "react";
import {
  ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid,
  BarChart, Bar, PieChart, Pie, Cell, Legend,
} from "recharts";
import { format } from "date-fns";
import { Detection } from "@/data/detections";

const CHART_COLORS = [
  "hsl(var(--chart-1))",
  "hsl(var(--chart-2))",
  "hsl(var(--chart-3))",
  "hsl(var(--chart-4))",
  "hsl(var(--chart-5))",
];

const tooltipStyle = {
  backgroundColor: "hsl(var(--card))",
  border: "1px solid hsl(var(--border))",
  borderRadius: "12px",
  fontSize: "12px",
  boxShadow: "var(--shadow-elevated)",
};

const ChartCard = ({ title, subtitle, children }: { title: string; subtitle: string; children: React.ReactNode }) => (
  <div className="rounded-2xl border border-border bg-gradient-card p-6 shadow-soft transition-smooth hover:shadow-elevated">
    <div className="mb-4">
      <h3 className="font-display text-lg font-semibold">{title}</h3>
      <p className="text-xs text-muted-foreground">{subtitle}</p>
    </div>
    <div className="h-64 w-full">{children}</div>
  </div>
);

export const ChartsSection = ({ data }: { data: Detection[] }) => {
  const timeSeries = useMemo(() => {
    return [...data]
      .sort((a, b) => a.timestamp.getTime() - b.timestamp.getTime())
      .map((d) => ({
        time: format(d.timestamp, "MMM d HH:mm"),
        temperature: d.temperature,
        humidity: d.humidity,
      }));
  }, [data]);

  const frequency = useMemo(() => {
    const map = new Map<string, number>();
    data.forEach((d) => map.set(d.object, (map.get(d.object) ?? 0) + 1));
    return Array.from(map.entries())
      .map(([object, count]) => ({ object, count }))
      .sort((a, b) => b.count - a.count);
  }, [data]);

  return (
    <div className="grid gap-5 lg:grid-cols-2">
      <ChartCard title="Temperature Trend" subtitle="°C over time">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={timeSeries} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
            <XAxis dataKey="time" stroke="hsl(var(--muted-foreground))" fontSize={11} tick={{ fontSize: 10 }} />
            <YAxis stroke="hsl(var(--muted-foreground))" fontSize={11} />
            <Tooltip contentStyle={tooltipStyle} />
            <Line type="monotone" dataKey="temperature" stroke="hsl(var(--chart-4))" strokeWidth={2.5} dot={{ r: 3, fill: "hsl(var(--chart-4))" }} activeDot={{ r: 5 }} />
          </LineChart>
        </ResponsiveContainer>
      </ChartCard>

      <ChartCard title="Humidity Trend" subtitle="% over time">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={timeSeries} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
            <XAxis dataKey="time" stroke="hsl(var(--muted-foreground))" fontSize={11} tick={{ fontSize: 10 }} />
            <YAxis stroke="hsl(var(--muted-foreground))" fontSize={11} />
            <Tooltip contentStyle={tooltipStyle} />
            <Line type="monotone" dataKey="humidity" stroke="hsl(var(--chart-2))" strokeWidth={2.5} dot={{ r: 3, fill: "hsl(var(--chart-2))" }} activeDot={{ r: 5 }} />
          </LineChart>
        </ResponsiveContainer>
      </ChartCard>

      <ChartCard title="Object Frequency" subtitle="Detection count per class">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={frequency} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
            <XAxis dataKey="object" stroke="hsl(var(--muted-foreground))" fontSize={12} />
            <YAxis stroke="hsl(var(--muted-foreground))" fontSize={11} allowDecimals={false} />
            <Tooltip contentStyle={tooltipStyle} cursor={{ fill: "hsl(var(--muted))" }} />
            <Bar dataKey="count" radius={[8, 8, 0, 0]}>
              {frequency.map((_, i) => (
                <Cell key={i} fill={CHART_COLORS[i % CHART_COLORS.length]} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </ChartCard>

      <ChartCard title="Object Distribution" subtitle="Share of detected objects">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Tooltip contentStyle={tooltipStyle} />
            <Legend wrapperStyle={{ fontSize: "12px" }} iconType="circle" />
            <Pie
              data={frequency}
              dataKey="count"
              nameKey="object"
              cx="50%"
              cy="50%"
              innerRadius={45}
              outerRadius={80}
              paddingAngle={3}
            >
              {frequency.map((_, i) => (
                <Cell key={i} fill={CHART_COLORS[i % CHART_COLORS.length]} stroke="hsl(var(--card))" strokeWidth={2} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
      </ChartCard>
    </div>
  );
};
