import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = { title: "Sales dashboard", description: "Sales for 2022 to 2024" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-slate-50 text-slate-900">{children}</body>
    </html>
  );
}
