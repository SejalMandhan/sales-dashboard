"use client";
import { useEffect, useState } from "react";
import ButtonGroup from "@/components/molecules/ButtonGroup";
import ThresholdFilter from "@/components/molecules/ThresholdFilter";
import SalesChart, { type ChartType } from "@/components/organisms/SalesChart";
import { YEARS, type Sale, type Year } from "@/lib/sales";

const TYPES: readonly ChartType[] = ["bar", "line", "pie"];

export default function SalesDashboard() {
  const [year, setYear] = useState<Year>(2024);
  const [type, setType] = useState<ChartType>("bar");
  const [min, setMin] = useState(0);
  const [result, setResult] = useState<{ year: Year; data: Sale[] } | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    setError(false);
    fetch(`/api/sales?year=${year}`, { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error("Request failed");
        return res.json();
      })
      .then((data: Sale[]) => setResult({ year, data }))
      .catch((e) => e.name !== "AbortError" && setError(true));
    return () => controller.abort();
  }, [year]);

  const loading = result?.year !== year;
  const data = loading ? [] : result.data.filter((d) => d.sales >= min);
  const total = data.reduce((sum, d) => sum + d.sales, 0);

  return (
    <section className="space-y-6">
      <div className="flex flex-wrap items-center gap-4">
        <ButtonGroup label="Year" options={YEARS} value={year} onChange={setYear} />
        <ButtonGroup label="Chart type" options={TYPES} value={type} onChange={setType} />
        <ThresholdFilter value={min} onChange={setMin} />
      </div>
      <div className="rounded-lg border border-slate-200 bg-white p-4">
        {error ? (
          <p>Could not load sales. Reload the page to try again.</p>
        ) : loading ? (
          <p>Loading sales…</p>
        ) : data.length === 0 ? (
          <p>No month reaches this amount. Enter a lower number.</p>
        ) : (
          <>
            <h2 className="mb-4 text-lg font-semibold">
              {year}: ${total.toLocaleString("en-US")} across {data.length} months
            </h2>
            <SalesChart type={type} data={data} />
          </>
        )}
      </div>
    </section>
  );
}
