import DayRings from "./DayRings";

function dayOfMonth(dateStr: string): number {
  if (!dateStr || typeof dateStr !== "string") return 0;
  const d = new Date(dateStr);
  return isNaN(d.getTime()) ? 0 : d.getDate();
}

export default function MonthRow({
  label,
  days,
}: {
  label: string;
  days: any[];
}) {
  return (
    <div className="flex items-start gap-4 rounded-md border border-gray-700/60 px-3 py-3">
      <span className="w-10 shrink-0 pt-8 text-xs text-gray-400">{label}</span>

      <div className="flex gap-2 flex-wrap">
        {days.map((day) => (
          <div
            key={day.date}
            className="flex flex-col items-center gap-1 rounded border border-gray-700/50 bg-gray-900/30 px-2 py-2"
          >
            <span className="text-xs text-gray-500 tabular-nums">
              {dayOfMonth(day.date) || "—"}
            </span>
            <DayRings
              habits={Array.isArray(day.habits) ? day.habits : []}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
