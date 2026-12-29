import { NextResponse } from "next/server";
import { getSales, YEARS, type Year } from "@/lib/sales";

export function GET(request: Request) {
  const year = Number(new URL(request.url).searchParams.get("year")) as Year;
  if (!YEARS.includes(year)) {
    return NextResponse.json({ error: "Use year=2022, 2023 or 2024" }, { status: 400 });
  }
  return NextResponse.json(getSales(year));
}
