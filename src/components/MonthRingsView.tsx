"use client";

import { useHabitCalendar } from "@/src/hooks/useHabitCalendar";
import MonthRow from "./MonthRow";

const MONTH_NAMES = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

export default function MonthRingsView({
  year,
  month,
}: {
  year: number;
  month: number;
}) {
  const { data, isLoading, isError } = useHabitCalendar(year, month);
  const label = MONTH_NAMES[month - 1] ?? "";

  if (isLoading) {
    return (
      <div className="rounded-md border border-gray-700/60 px-4 py-6">
        <span className="text-sm text-gray-500">Loading {label} {year}...</span>
      </div>
    );
  }

  if (isError || !data) {
    return (
      <div className="rounded-md border border-gray-700/60 px-4 py-6">
        <span className="text-sm text-gray-500">—</span>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <h2 className="text-sm font-medium text-gray-400">
        {label} {year}
      </h2>
      <MonthRow label={label} days={data} />
    </div>
  );
}
