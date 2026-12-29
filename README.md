# Sales dashboard

Shows monthly sales for 2022, 2023 and 2024.

## Features
- Next.js 15 (App Router), TypeScript, Tailwind CSS, Recharts
- Bar, line and pie charts
- Year selector and minimum sales filter
- Data served by the app's own API route: `/api/sales?year=2024`

The data is **mock data** written for this project. It is not from Kaggle or a live source.

## Atomic design
- Atoms: `Button`
- Molecules: `ButtonGroup`, `ThresholdFilter`
- Organisms: `SalesChart`, `SalesDashboard`
- Template: `DashboardTemplate`
- Page: `app/dashboard/page.tsx`

## Setup
Needs Node.js 20 or newer.

    npm install
    npm run dev

Open http://localhost:3000

## Deploy
Import the GitHub repository in Vercel and click Deploy. No environment variables are needed.

Live link: https://vercel.com/sejal-mandhan/sales-dashboard
