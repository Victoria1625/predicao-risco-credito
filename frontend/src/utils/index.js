import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

// Format a number as percentage
export function formatPercent(value) {
  return (value * 100).toFixed(1) + "%";
}

// Get styles for risk bands
export function getRiskColor(band) {
  switch (band?.toUpperCase()) {
    case "ALTO":
      return "text-red-700 bg-red-50 border-red-200/80 shadow-[0_1px_2px_rgba(239,68,68,0.1)]";
    case "MÉDIO":
      return "text-amber-700 bg-amber-50 border-amber-200/80 shadow-[0_1px_2px_rgba(245,158,11,0.1)]";
    case "BAIXO":
      return "text-emerald-700 bg-emerald-50 border-emerald-200/80 shadow-[0_1px_2px_rgba(16,185,129,0.1)]";
    default:
      return "text-slate-700 bg-slate-50 border-slate-200/80 shadow-sm";
  }
}

export function getDecisionColor(decision) {
  switch (decision?.toUpperCase()) {
    case "NEGAR":
      return "text-red-800 bg-red-100 border-red-300 shadow-[0_1px_2px_rgba(239,68,68,0.15)]";
    case "REVISAR":
      return "text-amber-800 bg-amber-100 border-amber-300 shadow-[0_1px_2px_rgba(245,158,11,0.15)]";
    case "APROVAR":
      return "text-emerald-800 bg-emerald-100 border-emerald-300 shadow-[0_1px_2px_rgba(16,185,129,0.15)]";
    default:
      return "text-slate-800 bg-slate-100 border-slate-300 shadow-sm";
  }
}

export const defaultMockClient = {
  RevolvingUtilizationOfUnsecuredLines: 0.8,
  age: 45,
  NumberOfTime30_59DaysPastDueNotWorse: 1,
  DebtRatio: 0.35,
  MonthlyIncome: 5000,
  NumberOfOpenCreditLinesAndLoans: 5,
  NumberOfTimes90DaysLate: 0,
  NumberRealEstateLoansOrLines: 1,
  NumberOfTime60_89DaysPastDueNotWorse: 0,
  NumberOfDependents: 2,
};
