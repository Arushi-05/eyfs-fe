"use client";

import { useHabitCalendar } from "@/src/hooks/useHabitCalendar";
import MonthRow from "./MonthRow";

const MONTHS = [
  "Jan","Feb","Mar","Apr","May","Jun",
  "Jul","Aug","Sep","Oct","Nov","Dec"
];

function MonthRowWithData({
  year,
  monthIndex,
  label,
}: {
  year: number;
  monthIndex: number;
  label: string;
}) {
  const { data, isLoading, isError } = useHabitCalendar(year, monthIndex);

  if (isLoading) {
    return (
      <div className="flex items-center gap-4 rounded-md border border-gray-700/60 px-3 py-3">
        <span className="w-10 text-xs text-gray-400">{label}</span>
        <span className="text-xs text-gray-500">Loading...</span>
      </div>
    );
  }

  if (isError || !data) {
    return (
      <div className="flex items-center gap-4 rounded-md border border-gray-700/60 px-3 py-3">
        <span className="w-10 text-xs text-gray-400">{label}</span>
        <span className="text-xs text-gray-500">—</span>
      </div>
    );
  }

  return <MonthRow key={label} label={label} days={data} />;
}

export default function YearRingsView({ year }: { year: number }) {
  return (
    <div className="space-y-4">
      {MONTHS.map((label, i) => (
        <MonthRowWithData
          key={label}
          year={year}
          monthIndex={i + 1}
          label={label}
        />
      ))}
    </div>
  );
}
