import { useMemo, useState } from "react";
import { Search, Box, Clock, Thermometer, Droplets } from "lucide-react";
import { format } from "date-fns";
import { Input } from "@/components/ui/input";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import { Detection } from "@/data/detections";

interface Props { data: Detection[] }

export const DetectionsTable = ({ data }: Props) => {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<string>("all");

  const objectTypes = useMemo(
    () => Array.from(new Set(data.map((d) => d.object))).sort(),
    [data]
  );

  const filtered = useMemo(() => {
    return data
      .filter((d) => (filter === "all" ? true : d.object === filter))
      .filter((d) =>
        query.trim() === "" ? true : d.object.toLowerCase().includes(query.toLowerCase())
      )
      .sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime());
  }, [data, query, filter]);

  return (
    <div className="rounded-2xl border border-border bg-gradient-card p-6 shadow-soft">
      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="font-display text-lg font-semibold">Detection Records</h3>
          <p className="text-sm text-muted-foreground">{filtered.length} of {data.length} entries</p>
        </div>
        <div className="flex flex-col gap-2 sm:flex-row">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search object..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full pl-9 sm:w-56"
            />
          </div>
          <Select value={filter} onValueChange={setFilter}>
            <SelectTrigger className="w-full sm:w-44">
              <SelectValue placeholder="Filter by object" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All objects</SelectItem>
              {objectTypes.map((o) => (
                <SelectItem key={o} value={o} className="capitalize">{o}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border border-border">
        <div className="max-h-[420px] overflow-auto">
          <table className="w-full text-sm">
            <thead className="sticky top-0 bg-muted/80 backdrop-blur">
              <tr className="text-left text-xs uppercase tracking-wider text-muted-foreground">
                <th className="px-4 py-3 font-semibold"><div className="flex items-center gap-1.5"><Box className="h-3.5 w-3.5" />Object</div></th>
                <th className="px-4 py-3 font-semibold"><div className="flex items-center gap-1.5"><Clock className="h-3.5 w-3.5" />Time</div></th>
                <th className="px-4 py-3 font-semibold"><div className="flex items-center gap-1.5"><Thermometer className="h-3.5 w-3.5" />Temp</div></th>
                <th className="px-4 py-3 font-semibold"><div className="flex items-center gap-1.5"><Droplets className="h-3.5 w-3.5" />Humidity</div></th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((d, i) => (
                <tr
                  key={d.id}
                  className="border-t border-border/60 transition-smooth hover:bg-primary/5"
                  style={{ animationDelay: `${i * 20}ms` }}
                >
                  <td className="px-4 py-3">
                    <span className="inline-flex items-center rounded-full bg-primary/10 px-2.5 py-1 text-xs font-medium capitalize text-primary">
                      {d.object}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-muted-foreground">
                    {format(d.timestamp, "MMM d, HH:mm")}
                  </td>
                  <td className="px-4 py-3 font-medium">{d.temperature.toFixed(1)} °C</td>
                  <td className="px-4 py-3 font-medium">{d.humidity}%</td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={4} className="px-4 py-8 text-center text-sm text-muted-foreground">
                    No detections found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
