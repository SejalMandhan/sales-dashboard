"use client";
import {
  Bar, BarChart, CartesianGrid, Cell, Line, LineChart, Pie, PieChart,
  ResponsiveContainer, Tooltip, XAxis, YAxis,
} from "recharts";
import type { Sale } from "@/lib/sales";

export type ChartType = "bar" | "line" | "pie";

export default function SalesChart({ type, data }: { type: ChartType; data: Sale[] }) {
  return (
    <ResponsiveContainer width="100%" height={360}>
      {type === "bar" ? (
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="month" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="sales" fill="#0f766e" />
        </BarChart>
      ) : type === "line" ? (
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="month" />
          <YAxis />
          <Tooltip />
          <Line dataKey="sales" stroke="#0f766e" strokeWidth={2} />
        </LineChart>
      ) : (
        <PieChart>
          <Tooltip />
          <Pie data={data} dataKey="sales" nameKey="month" label={({ month }) => month}>
            {data.map((d, i) => (
              <Cell key={d.month} fill={`hsl(${i * 30} 55% 45%)`} />
            ))}
          </Pie>
        </PieChart>
      )}
    </ResponsiveContainer>
  );
}
