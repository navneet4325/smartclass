"use client";

import {
  Area,
  AreaChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from "recharts";

type AreaConfig = {
  dataKey: string;
  name: string;
  color: string;
};

export function AttendanceAreaChart({
  data,
  areas
}: {
  data: Record<string, string | number>[];
  areas: AreaConfig[];
}) {
  return (
    <div className="h-72 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data}>
          <defs>
            {areas.map((area, index) => (
              <linearGradient key={area.dataKey} id={`area-gradient-${index}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={area.color} stopOpacity={0.4} />
                <stop offset="95%" stopColor={area.color} stopOpacity={0.04} />
              </linearGradient>
            ))}
          </defs>
          <CartesianGrid stroke="hsl(var(--border))" strokeDasharray="3 3" vertical={false} />
          <XAxis dataKey="name" tickLine={false} axisLine={false} tickMargin={10} />
          <YAxis tickLine={false} axisLine={false} tickMargin={10} />
          <Tooltip
            contentStyle={{
              borderRadius: 18,
              border: "1px solid hsl(var(--border))",
              background: "hsl(var(--card) / 0.95)"
            }}
          />
          <Legend />
          {areas.map((area, index) => (
            <Area
              key={area.dataKey}
              dataKey={area.dataKey}
              name={area.name}
              fill={`url(#area-gradient-${index})`}
              stroke={area.color}
              strokeWidth={2.5}
              type="monotone"
            />
          ))}
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

