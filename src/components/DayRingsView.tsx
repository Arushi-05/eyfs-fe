"use client";

import { useHabitCalendar } from "@/src/hooks/useHabitCalendar";
import DayRings from "./DayRings";

function formatDateLabel(year: number, month: number, day: number): string {
  const d = new Date(year, month - 1, day);
  return d.toLocaleDateString(undefined, {
    weekday: "short",
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

function dateString(year: number, month: number, day: number): string {
  const m = String(month).padStart(2, "0");
  const d = String(day).padStart(2, "0");
  return `${year}-${m}-${d}`;
}

export default function DayRingsView({
  year,
  month,
  day,
}: {
  year: number;
  month: number;
  day: number;
}) {
  const { data, isLoading, isError } = useHabitCalendar(year, month);
  const targetDate = dateString(year, month, day);
  const dayEntry = data?.find((d) => d.date === targetDate);
  const habits = Array.isArray(dayEntry?.habits) ? dayEntry.habits : [];

  if (isLoading) {
    return (
      <div className="rounded-md border border-gray-700/60 px-4 py-6">
        <span className="text-sm text-gray-500">Loading...</span>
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
    <div className="flex flex-col items-center gap-4 rounded-md border border-gray-700/60 bg-gray-900/30 px-6 py-6">
      <span className="text-sm text-gray-400">
        {formatDateLabel(year, month, day)}
      </span>
      <DayRings habits={habits} />
    </div>
  );
}
