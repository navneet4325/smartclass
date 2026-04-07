"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from "recharts";

type BarConfig = {
  dataKey: string;
  name: string;
  color: string;
};

export function AttendanceBarChart({
  data,
  bars
}: {
  data: Record<string, string | number>[];
  bars: BarConfig[];
}) {
  return (
    <div className="h-72 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data}>
          <CartesianGrid stroke="hsl(var(--border))" strokeDasharray="3 3" vertical={false} />
          <XAxis dataKey="name" tickLine={false} axisLine={false} tickMargin={10} />
          <YAxis tickLine={false} axisLine={false} tickMargin={10} />
          <Tooltip
            cursor={{ fill: "hsl(var(--muted) / 0.35)" }}
            contentStyle={{
              borderRadius: 18,
              border: "1px solid hsl(var(--border))",
              background: "hsl(var(--card) / 0.95)"
            }}
          />
          <Legend />
          {bars.map((bar) => (
            <Bar key={bar.dataKey} dataKey={bar.dataKey} name={bar.name} fill={bar.color} radius={[10, 10, 0, 0]} />
          ))}
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

