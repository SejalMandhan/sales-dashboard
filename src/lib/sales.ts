export type Year = 2022 | 2023 | 2024;
export type Sale = { month: string; sales: number };

export const YEARS: Year[] = [2022, 2023, 2024];
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

// Mock data, in US dollars
const VALUES: Record<Year, number[]> = {
  2022: [12400, 11800, 14900, 13600, 15200, 16100, 14800, 15900, 17300, 18200, 21500, 24800],
  2023: [15100, 14300, 17800, 16900, 18400, 19700, 18100, 19200, 20600, 22400, 26300, 30100],
  2024: [18700, 17900, 21400, 20800, 22900, 24100, 22600, 23800, 25900, 27500, 32400, 36800],
};

export const getSales = (year: Year): Sale[] =>
  VALUES[year].map((sales, i) => ({ month: MONTHS[i], sales }));
